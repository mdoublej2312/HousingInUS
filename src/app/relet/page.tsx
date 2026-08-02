import { CategoryListingPage } from "@/components/listings/CategoryListingPage";

export const metadata = {
  title: "Relet",
};

type PageProps = {
  searchParams: Promise<{
    intent?: string;
    state?: string;
    city?: string;
  }>;
};

export default function ReletPage({ searchParams }: PageProps) {
  return <CategoryListingPage category="relet" searchParams={searchParams} />;
}
