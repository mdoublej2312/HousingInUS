import { NewListingPage } from "@/components/listings/NewListingPage";

export const metadata = {
  title: "Post a sublease listing",
};

type PageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default function NewSubleasePage({ searchParams }: PageProps) {
  return <NewListingPage category="sublease" searchParams={searchParams} />;
}
