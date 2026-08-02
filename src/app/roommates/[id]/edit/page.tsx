import { EditListingPage } from "@/components/listings/EditListingPage";

type PageProps = {
  params: Promise<{ id: string }>;
};

export const metadata = {
  title: "Edit roommate listing",
};

export default async function EditRoommatePage({ params }: PageProps) {
  const { id } = await params;
  return <EditListingPage category="roommate" id={id} />;
}
