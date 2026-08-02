import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import {
  LISTING_CATEGORIES,
  categoryBasePath,
  type ListingCategoryKey,
} from "@/lib/constants";
import { ListingForm } from "@/components/listings/ListingForm";
import { RoommateForm } from "@/components/listings/RoommateForm";

type NewListingPageProps = {
  category: ListingCategoryKey;
  searchParams: Promise<{ type?: string }>;
};

export async function NewListingPage({
  category,
  searchParams,
}: NewListingPageProps) {
  const basePath = categoryBasePath(category);
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${basePath}/new`);

  const params = await searchParams;
  const defaultIntent = params.type === "seek" ? "seek" : "offer";
  const meta = LISTING_CATEGORIES[category];

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href={basePath} className="text-sm text-primary hover:underline">
        ← Back to {meta.label}
      </Link>
      <h1 className="mt-4 text-3xl font-bold">
        {category === "roommate"
          ? "Post a roommate listing"
          : `Post a ${meta.label.slice(0, -1)} listing`}
      </h1>
      <p className="mt-2 text-sm text-muted">
        Free to post. Interested users will contact you through on-site messages.
      </p>
      <div className="mt-8">
        {category === "roommate" ? (
          <RoommateForm />
        ) : (
          <ListingForm category={category} defaultIntent={defaultIntent} />
        )}
      </div>
    </div>
  );
}
