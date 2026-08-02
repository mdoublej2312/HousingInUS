import { EditListingPage } from "@/components/listings/EditListingPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Edit relet listing",
};

export default async function EditReletPage({ params }: PageProps) {
  const { id } = await params;
  return <EditListingPage category="relet" id={id} />;
}
