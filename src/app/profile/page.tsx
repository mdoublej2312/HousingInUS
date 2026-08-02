import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { ListingCard } from "@/components/listings/ListingCard";
import { OwnerListingActions } from "@/components/listings/OwnerListingActions";
import { ProfileCategoryFilter } from "@/components/profile/ProfileCategoryFilter";
import {
  categoryFromParam,
  categoryToParam,
} from "@/lib/listings";
import type { ListingCategoryKey } from "@/lib/constants";

export const metadata = {
  title: "Profile",
};

type PageProps = {
  searchParams: Promise<{
    tab?: string;
    category?: string;
  }>;
};

export default async function ProfilePage({ searchParams }: PageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const params = await searchParams;
  const tab = params.tab === "likes" ? "likes" : "listings";
  const categoryKey = params.category as ListingCategoryKey | undefined;
  const dbCategory =
    categoryKey && ["roommate", "sublease", "relet"].includes(categoryKey)
      ? categoryFromParam(categoryKey)
      : null;

  const [listings, likes] = await Promise.all([
    prisma.listing.findMany({
      where: {
        authorId: user.id,
        ...(dbCategory && tab === "listings" ? { category: dbCategory } : {}),
      },
      include: {
        author: { select: { id: true, displayName: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.like.findMany({
      where: {
        userId: user.id,
        ...(dbCategory && tab === "likes"
          ? { listing: { category: dbCategory } }
          : {}),
      },
      include: {
        listing: {
          include: {
            author: { select: { id: true, displayName: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const likedListings = likes
    .map((like) => like.listing)
    .filter((listing) => listing.status === "ACTIVE");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-border bg-card p-6">
        <h1 className="text-3xl font-bold">{user.displayName}</h1>
        <p className="mt-1 text-muted">{user.email}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Real name</dt>
            <dd className="font-medium">{user.realName}</dd>
          </div>
          <div>
            <dt className="text-muted">Phone</dt>
            <dd className="font-medium">{user.phone}</dd>
          </div>
          <div>
            <dt className="text-muted">Date of birth</dt>
            <dd className="font-medium">
              {user.dateOfBirth.toLocaleDateString("en-US")}
            </dd>
          </div>
          <div>
            <dt className="text-muted">Member since</dt>
            <dd className="font-medium">
              {user.createdAt.toLocaleDateString("en-US")}
            </dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/messages"
            className="rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            View messages
          </Link>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        <Link
          href="/profile"
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab === "listings"
              ? "bg-primary text-white"
              : "border border-border bg-white hover:bg-slate-50"
          }`}
        >
          Your listings
        </Link>
        <Link
          href="/profile?tab=likes"
          className={`rounded-lg px-4 py-2 text-sm font-medium ${
            tab === "likes"
              ? "bg-primary text-white"
              : "border border-border bg-white hover:bg-slate-50"
          }`}
        >
          Liked posts
        </Link>
      </div>

      {tab === "listings" ? (
        <section className="mt-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Your listings</h2>
            <div className="flex gap-2 text-sm">
              <Link href="/roommates/new" className="text-primary hover:underline">
                + Roommate
              </Link>
              <Link href="/sublease/new" className="text-primary hover:underline">
                + Sublease
              </Link>
              <Link href="/relet/new" className="text-primary hover:underline">
                + Relet
              </Link>
            </div>
          </div>

          <ProfileCategoryFilter
            basePath="/profile"
            current={categoryKey ?? ""}
          />

          {listings.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-border bg-card p-8 text-center text-muted">
              No listings in this filter yet.
            </div>
          ) : (
            <div className="mt-6 grid gap-4">
              {listings.map((listing) => (
                <div key={listing.id} className="space-y-3">
                  <ListingCard
                    listing={listing}
                    showLike={false}
                    isLoggedIn
                  />
                  <OwnerListingActions
                    listingId={listing.id}
                    category={categoryToParam(listing.category)}
                    status={listing.status}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="mt-6">
          <h2 className="mb-4 text-2xl font-semibold">Liked posts</h2>
          <ProfileCategoryFilter
            basePath="/profile"
            current={categoryKey ?? ""}
            extraParams={{ tab: "likes" }}
          />

          {likedListings.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-border bg-card p-8 text-center text-muted">
              No liked posts in this filter yet. Tap the heart on a listing to save it
              here.
            </div>
          ) : (
            <div className="mt-6 grid gap-4">
              {likedListings.map((listing) => (
                <ListingCard
                  key={listing.id}
                  listing={listing}
                  liked
                  isLoggedIn
                />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
