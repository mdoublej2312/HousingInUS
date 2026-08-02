import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { categoryToParam } from "@/lib/listings";
import { categoryBasePath } from "@/lib/constants";
import { MessageComposer } from "@/components/messages/MessageComposer";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata() {
  return { title: "Conversation" };
}

export default async function ConversationPage({ params }: PageProps) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;

  const conversation = await prisma.conversation.findUnique({
    where: { id },
    include: {
      listing: true,
      participantA: { select: { id: true, displayName: true } },
      participantB: { select: { id: true, displayName: true } },
      messages: {
        orderBy: { createdAt: "asc" },
        include: {
          sender: { select: { id: true, displayName: true } },
        },
      },
    },
  });

  if (
    !conversation ||
    (conversation.participantAId !== user.id &&
      conversation.participantBId !== user.id)
  ) {
    notFound();
  }

  const otherUser =
    conversation.participantAId === user.id
      ? conversation.participantB
      : conversation.participantA;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/messages" className="text-sm text-primary hover:underline">
        ← Back to messages
      </Link>

      <div className="mt-4 rounded-xl border border-border bg-card p-6">
        <h1 className="text-2xl font-bold">{otherUser.displayName}</h1>
        <p className="mt-1 text-sm text-muted">
          About{" "}
          <Link
            href={`${categoryBasePath(categoryToParam(conversation.listing.category))}/${conversation.listing.id}`}
            className="text-primary hover:underline"
          >
            {conversation.listing.title}
          </Link>
        </p>
      </div>

      <div className="mt-6 space-y-3">
        {conversation.messages.map((message) => {
          const isMine = message.senderId === user.id;
          return (
            <div
              key={message.id}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 text-sm ${
                  isMine
                    ? "bg-primary text-white"
                    : "border border-border bg-white text-foreground"
                }`}
              >
                <p className="mb-1 text-xs opacity-80">{message.sender.displayName}</p>
                <p>{message.body}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-xl border border-border bg-card p-4">
        <MessageComposer
          conversationId={conversation.id}
          redirectToConversation={false}
        />
      </div>
    </div>
  );
}
