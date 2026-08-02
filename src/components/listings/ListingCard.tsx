import Link from "next/link";
import { Listing } from "@prisma/client";
import {
  categoryBasePath,
  formatCategory,
  formatIntent,
  formatPrice,
} from "@/lib/constants";
import { categoryToParam } from "@/lib/listings";
import {
  formatHousingSituation,
  formatRentRange,
  parseRoommateMeta,
} from "@/lib/roommate";
import { LikeButton, LoginLikeLink } from "@/components/listings/LikeButton";

type ListingWithAuthor = Listing & {
  author: { id: string; displayName: string };
};

export function ListingCard({
  listing,
  liked = false,
  showLike = true,
  isLoggedIn = false,
}: {
  listing: ListingWithAuthor;
  liked?: boolean;
  showLike?: boolean;
  isLoggedIn?: boolean;
}) {
  const categoryParam = categoryToParam(listing.category);
  const basePath = categoryBasePath(categoryParam);
  const roommateMeta =
    listing.category === "ROOMMATE" ? parseRoommateMeta(listing.meta) : null;

  return (
    <div className="relative rounded-xl border border-border bg-card p-5 shadow-sm transition hover:border-primary/40 hover:shadow-md">
      {showLike && (
        <div className="absolute right-4 top-4 z-10">
          {isLoggedIn ? (
            <LikeButton listingId={listing.id} initialLiked={liked} size="sm" />
          ) : (
            <LoginLikeLink size="sm" />
          )}
        </div>
      )}

      <Link href={`${basePath}/${listing.id}`} className="block pr-12">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-primary">
          <span>{formatCategory(categoryParam)}</span>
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
              <span className="normal-case tracking-normal">
                {formatHousingSituation(roommateMeta.housingSituation)}
              </span>
            </>
          )}
        </div>
        <h3 className="text-lg font-semibold">{listing.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{listing.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
          <span className="font-medium">
            {roommateMeta
              ? formatRentRange(roommateMeta.rentRangeMin, roommateMeta.rentRangeMax)
              : formatPrice(listing.priceMonthly)}
          </span>
          <span className="text-muted">
            {listing.city}, {listing.stateCode}
          </span>
          <span className="text-muted">by {listing.author.displayName}</span>
        </div>
      </Link>
    </div>
  );
}
