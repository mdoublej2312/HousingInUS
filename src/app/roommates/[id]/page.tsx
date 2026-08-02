import { ListingDetailPage } from "@/components/listings/ListingDetailPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata() {
  return { title: "Roommate listing" };
}

export default async function RoommateDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ListingDetailPage category="roommate" id={id} />;
}
