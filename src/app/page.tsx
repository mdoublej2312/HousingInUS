import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { LISTING_CATEGORIES } from "@/lib/constants";
import { ListingCard } from "@/components/listings/ListingCard";

export default async function HomePage() {
  const user = await getCurrentUser();
  const recentListings = await prisma.listing.findMany({
    where: { status: "ACTIVE" },
    include: {
      author: { select: { id: true, displayName: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 6,
  });

  const likedIds = new Set<string>();
  if (user && recentListings.length > 0) {
    const likes = await prisma.like.findMany({
      where: {
        userId: user.id,
        listingId: { in: recentListings.map((listing) => listing.id) },
      },
      select: { listingId: true },
    });
    likes.forEach((like) => likedIds.add(like.listingId));
  }

  return (
    <div>
      <section className="border-b border-border bg-gradient-to-b from-blue-50 to-background">
        <div className="mx-auto max-w-6xl px-4 py-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary">
            Nationwide housing marketplace
          </p>
          <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-5xl">
            Find roommates, subleases, and relets anywhere in the US
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Post for free, browse by state and city, and connect safely through
            on-site messages only.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/signup"
              className="rounded-lg bg-primary px-5 py-3 font-medium text-white hover:bg-primary-dark"
            >
              Get started free
            </Link>
            <Link
              href="/roommates"
              className="rounded-lg border border-border bg-white px-5 py-3 font-medium hover:bg-slate-50"
            >
              Browse listings
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-2xl font-semibold">Explore categories</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {Object.entries(LISTING_CATEGORIES).map(([key, category]) => (
            <Link
              key={key}
              href={category.href}
              className="rounded-xl border border-border bg-card p-6 shadow-sm transition hover:border-primary/40"
            >
              <h3 className="text-xl font-semibold">{category.label}</h3>
              <p className="mt-2 text-sm text-muted">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold">Recent listings</h2>
            <p className="mt-1 text-sm text-muted">
              Latest posts from across the United States
            </p>
          </div>
        </div>

        {recentListings.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-10 text-center text-muted">
            No listings yet. Be the first to post in your area.
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {recentListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                liked={likedIds.has(listing.id)}
                isLoggedIn={Boolean(user)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
