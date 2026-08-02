import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import {
  categoryBasePath,
  formatCategory,
  formatIntent,
  formatPrice,
  type ListingCategoryKey,
} from "@/lib/constants";
import { categoryToParam } from "@/lib/listings";
import {
  formatHousingSituation,
  formatLeaseTerm,
  formatRentRange,
  parseRoommateMeta,
} from "@/lib/roommate";
import { MessageComposer } from "@/components/messages/MessageComposer";
import { RoommateProfileDisplay } from "@/components/listings/RoommateProfileDisplay";
import { LikeButton, LoginLikeLink } from "@/components/listings/LikeButton";

type ListingDetailPageProps = {
  category: ListingCategoryKey;
  id: string;
};

export async function ListingDetailPage({ category, id }: ListingDetailPageProps) {
  const user = await getCurrentUser();
  const basePath = categoryBasePath(category);

  const listing = await prisma.listing.findUnique({
    where: { id },
    include: {
      author: { select: { id: true, displayName: true, createdAt: true } },
    },
  });

  if (!listing || categoryToParam(listing.category) !== category) {
    notFound();
  }

  const isOwner = user?.id === listing.authorId;
  if (listing.status !== "ACTIVE" && !isOwner) {
    notFound();
  }

  const liked = user
    ? Boolean(
        await prisma.like.findUnique({
          where: {
            userId_listingId: {
              userId: user.id,
              listingId: listing.id,
            },
          },
        }),
      )
    : false;

  const roommateMeta =
    category === "roommate" ? parseRoommateMeta(listing.meta) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="flex items-center justify-between gap-4">
        <Link href={basePath} className="text-sm text-primary hover:underline">
          ← Back to {formatCategory(category)}
        </Link>
        {user ? (
          <LikeButton listingId={listing.id} initialLiked={liked} />
        ) : (
          <LoginLikeLink />
        )}
      </div>

      <article className="mt-4 rounded-xl border border-border bg-card p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-primary">
          <span>{formatCategory(category)}</span>
          <span className="text-muted">•</span>
          <span>{formatIntent(listing.intent)}</span>
          {listing.status === "HIDDEN" && (
            <>
              <span className="text-muted">•</span>
              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-amber-700 normal-case tracking-normal">
                Hidden
              </span>
            </>
          )}
          {roommateMeta && (
            <>
              <span className="text-muted">•</span>
              <span>{formatHousingSituation(roommateMeta.housingSituation)}</span>
            </>
          )}
        </div>

        <h1 className="mt-3 text-3xl font-bold">{listing.title}</h1>
        <p className="mt-2 text-muted">
          {listing.city}, {listing.stateCode}
          {listing.zip ? ` ${listing.zip}` : ""}
        </p>

        {roommateMeta ? (
          <div className="mt-6 grid gap-4 border-y border-border py-6 text-sm md:grid-cols-3">
            <div>
              <p className="text-muted">Rent range</p>
              <p className="font-medium">
                {formatRentRange(roommateMeta.rentRangeMin, roommateMeta.rentRangeMax)}
              </p>
            </div>
            <div>
              <p className="text-muted">Move-in date</p>
              <p className="font-medium">
                {listing.availableFrom
                  ? listing.availableFrom.toLocaleDateString("en-US")
                  : "Flexible"}
              </p>
            </div>
            <div>
              <p className="text-muted">Lease term</p>
              <p className="font-medium">{formatLeaseTerm(roommateMeta.leaseTerm)}</p>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 border-y border-border py-6 text-sm md:grid-cols-4">
            <div>
              <p className="text-muted">Monthly price</p>
              <p className="font-medium">{formatPrice(listing.priceMonthly)}</p>
            </div>
            <div>
              <p className="text-muted">Available</p>
              <p className="font-medium">
                {listing.availableFrom
                  ? listing.availableFrom.toLocaleDateString("en-US")
                  : "Flexible"}{" "}
                –{" "}
                {listing.availableTo
                  ? listing.availableTo.toLocaleDateString("en-US")
                  : "Flexible"}
              </p>
            </div>
            <div>
              <p className="text-muted">Bed / Bath</p>
              <p className="font-medium">
                {listing.beds ?? "—"} bd / {listing.baths ?? "—"} ba
              </p>
            </div>
            <div>
              <p className="text-muted">Furnished</p>
              <p className="font-medium">{listing.furnished ? "Yes" : "No"}</p>
            </div>
          </div>
        )}

        <div className="mt-6 whitespace-pre-wrap leading-7">{listing.description}</div>

        <p className="mt-8 text-sm text-muted">
          Posted by {listing.author.displayName}
        </p>

        {isOwner && (
          <div className="mt-4">
            <Link
              href={`${basePath}/${listing.id}/edit`}
              className="text-sm font-medium text-primary hover:underline"
            >
              Edit listing
            </Link>
          </div>
        )}
      </article>

      {roommateMeta && (
        <RoommateProfileDisplay
          meta={roommateMeta}
          moveInDate={listing.availableFrom}
        />
      )}

      <section className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">Contact via message</h2>
        <p className="mt-1 text-sm text-muted">
          Email and phone numbers are not shown. All communication stays on-site.
        </p>

        {!user ? (
          <p className="mt-4 text-sm">
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>{" "}
            or{" "}
            <Link href="/signup" className="text-primary hover:underline">
              sign up
            </Link>{" "}
            to message this listing.
          </p>
        ) : isOwner ? (
          <p className="mt-4 text-sm text-muted">
            This is your listing. Check your{" "}
            <Link href="/messages" className="text-primary hover:underline">
              messages
            </Link>{" "}
            for replies.
          </p>
        ) : (
          <div className="mt-4">
            <MessageComposer listingId={listing.id} />
          </div>
        )}
      </section>
    </div>
  );
}
