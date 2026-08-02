import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import {
  LISTING_CATEGORIES,
  categoryBasePath,
  type ListingCategoryKey,
} from "@/lib/constants";
import { categoryToParam, intentToParam } from "@/lib/listings";
import { parseRoommateMeta } from "@/lib/roommate";
import { ListingForm } from "@/components/listings/ListingForm";
import { RoommateForm } from "@/components/listings/RoommateForm";

function toDateInputValue(date: Date | null) {
  if (!date) return "";
  return date.toISOString().slice(0, 10);
}

type EditListingPageProps = {
  category: ListingCategoryKey;
  id: string;
};

export async function EditListingPage({ category, id }: EditListingPageProps) {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${categoryBasePath(category)}/${id}/edit`);

  const listing = await prisma.listing.findUnique({ where: { id } });
  if (
    !listing ||
    listing.authorId !== user.id ||
    categoryToParam(listing.category) !== category
  ) {
    notFound();
  }

  const meta = LISTING_CATEGORIES[category];
  const basePath = categoryBasePath(category);
  const roommateMeta =
    category === "roommate" ? parseRoommateMeta(listing.meta) : null;

  if (category === "roommate" && !roommateMeta) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/profile" className="text-sm text-primary hover:underline">
        ← Back to profile
      </Link>
      <h1 className="mt-4 text-3xl font-bold">
        Edit {category === "roommate" ? "roommate" : meta.label.toLowerCase()} listing
      </h1>
      <p className="mt-2 text-sm text-muted">
        Update your post and save changes.{" "}
        <Link href={`${basePath}/${listing.id}`} className="text-primary hover:underline">
          View listing
        </Link>
      </p>
      <div className="mt-8">
        {category === "roommate" && roommateMeta ? (
          <RoommateForm
            listingId={listing.id}
            initial={{
              title: listing.title,
              description: listing.description,
              stateCode: listing.stateCode,
              city: listing.city,
              zip: listing.zip ?? "",
              availableFrom: toDateInputValue(listing.availableFrom),
              roommate: roommateMeta,
            }}
          />
        ) : (
          <ListingForm
            category={category}
            listingId={listing.id}
            initial={{
              intent: intentToParam(listing.intent) as "seek" | "offer",
              title: listing.title,
              description: listing.description,
              priceMonthly: listing.priceMonthly,
              availableFrom: toDateInputValue(listing.availableFrom),
              availableTo: toDateInputValue(listing.availableTo),
              stateCode: listing.stateCode,
              city: listing.city,
              zip: listing.zip ?? "",
              beds: listing.beds,
              baths: listing.baths,
              furnished: listing.furnished,
            }}
          />
        )}
      </div>
    </div>
  );
}
