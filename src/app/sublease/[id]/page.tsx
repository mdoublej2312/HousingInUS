import { ListingDetailPage } from "@/components/listings/ListingDetailPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata() {
  return { title: "Sublease listing" };
}

export default async function SubleaseDetailPage({ params }: PageProps) {
  const { id } = await params;
  return <ListingDetailPage category="sublease" id={id} />;
}
