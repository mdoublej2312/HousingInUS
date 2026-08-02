import { CategoryListingPage } from "@/components/listings/CategoryListingPage";

export const metadata = {
  title: "Roommates",
};

type PageProps = {
  searchParams: Promise<{
    intent?: string;
    state?: string;
    city?: string;
  }>;
};

export default function RoommatesPage({ searchParams }: PageProps) {
  return <CategoryListingPage category="roommate" searchParams={searchParams} />;
}
