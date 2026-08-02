import { EditListingPage } from "@/components/listings/EditListingPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Edit sublease listing",
};

export default async function EditSubleasePage({ params }: PageProps) {
  const { id } = await params;
  return <EditListingPage category="sublease" id={id} />;
}
