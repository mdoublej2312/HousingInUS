import Link from "next/link";
import { Suspense } from "react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import {
  LISTING_CATEGORIES,
  categoryBasePath,
  type ListingCategoryKey,
} from "@/lib/constants";
import { categoryFromParam, parseIntent } from "@/lib/listings";
import { ListingCard } from "@/components/listings/ListingCard";
import { ListingFilters } from "@/components/listings/ListingFilters";

type CategoryPageProps = {
  category: ListingCategoryKey;
  searchParams: Promise<{
    intent?: string;
    state?: string;
    city?: string;
  }>;
};

export async function CategoryListingPage({
  category,
  searchParams,
}: CategoryPageProps) {
  const user = await getCurrentUser();
  const params = await searchParams;
  const dbCategory = categoryFromParam(category);
  if (!dbCategory) return null;

  const intent = params.intent ? parseIntent(params.intent) : undefined;

  const listings = await prisma.listing.findMany({
    where: {
      status: "ACTIVE",
      category: dbCategory,
      ...(intent ? { intent } : {}),
      ...(params.state ? { stateCode: params.state.toUpperCase() } : {}),
      ...(params.city ? { city: { contains: params.city } } : {}),
    },
    include: {
      author: { select: { id: true, displayName: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 50,
  });

  const likedIds = new Set<string>();
  if (user && listings.length > 0) {
    const likes = await prisma.like.findMany({
      where: {
        userId: user.id,
        listingId: { in: listings.map((listing) => listing.id) },
      },
      select: { listingId: true },
    });
    likes.forEach((like) => likedIds.add(like.listingId));
  }

  const meta = LISTING_CATEGORIES[category];
  const basePath = categoryBasePath(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{meta.label}</h1>
          <p className="mt-2 max-w-2xl text-muted">{meta.description}</p>
        </div>
        <Link
          href={`${basePath}/new`}
          className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
        >
          Post a listing
        </Link>
      </div>

      <div className="mt-6">
        <Suspense fallback={<div className="h-20 rounded-xl bg-slate-100" />}>
          <ListingFilters />
        </Suspense>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {listings.length === 0 ? (
          <div className="md:col-span-2 rounded-xl border border-dashed border-border bg-card p-10 text-center text-muted">
            No listings match your filters yet.
          </div>
        ) : (
          listings.map((listing) => (
            <ListingCard
              key={listing.id}
              listing={listing}
              liked={likedIds.has(listing.id)}
              isLoggedIn={Boolean(user)}
            />
          ))
        )}
      </div>
    </div>
  );
}
