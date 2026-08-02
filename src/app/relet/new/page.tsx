import { NewListingPage } from "@/components/listings/NewListingPage";

export const metadata = {
  title: "Post a relet listing",
};

type PageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default function NewReletPage({ searchParams }: PageProps) {
  return <NewListingPage category="relet" searchParams={searchParams} />;
}
