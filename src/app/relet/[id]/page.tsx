import { ListingDetailPage } from "@/components/listings/ListingDetailPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata() {
  return { title: "Relet listing" };
}

export default async function ReletDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ListingDetailPage category="relet" id={id} />;
}
