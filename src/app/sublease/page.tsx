import { CategoryListingPage } from "@/components/listings/CategoryListingPage";

export const metadata = {
  title: "Sublease",
};

type PageProps = {
  searchParams: Promise<{
    intent?: string;
    state?: string;
    city?: string;
  }>;
};

export default function SubleasePage({ searchParams }: PageProps) {
  return <CategoryListingPage category="sublease" searchParams={searchParams} />;
}
