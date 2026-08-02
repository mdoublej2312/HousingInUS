import { NewListingPage } from "@/components/listings/NewListingPage";

export const metadata = {
  title: "Post a roommate listing",
};

type PageProps = {
  searchParams: Promise<{ type?: string }>;
};

export default function NewRoommatePage({ searchParams }: PageProps) {
  return <NewListingPage category="roommate" searchParams={searchParams} />;
}
