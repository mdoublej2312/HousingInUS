import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { categoryToParam } from "@/lib/listings";
import { categoryBasePath } from "@/lib/constants";

export const metadata = {
  title: "Messages",
};

export default async function MessagesPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const conversations = await prisma.conversation.findMany({
    where: {
      OR: [{ participantAId: user.id }, { participantBId: user.id }],
    },
    include: {
      listing: true,
      participantA: { select: { id: true, displayName: true } },
      participantB: { select: { id: true, displayName: true } },
      messages: {
        orderBy: { createdAt: "desc" },
        take: 1,
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Messages</h1>
      <p className="mt-2 text-sm text-muted">
        All contact happens here. Email and phone numbers are not shared.
      </p>

      <div className="mt-8 space-y-3">
        {conversations.length === 0 ? (
          <div className="rounded-xl border border-dashed border-border bg-card p-8 text-center text-muted">
            No conversations yet. Message a listing owner to get started.
          </div>
        ) : (
          conversations.map((conversation) => {
            const otherUser =
              conversation.participantAId === user.id
                ? conversation.participantB
                : conversation.participantA;
            const lastMessage = conversation.messages[0];

            return (
              <div
                key={conversation.id}
                className="rounded-xl border border-border bg-card p-4 hover:border-primary/40"
              >
                <div className="flex items-start justify-between gap-4">
                  <Link href={`/messages/${conversation.id}`} className="flex-1">
                    <p className="font-medium">{otherUser.displayName}</p>
                    <p className="text-sm text-muted">
                      Re: {conversation.listing.title}
                    </p>
                    {lastMessage && (
                      <p className="mt-2 line-clamp-1 text-sm text-foreground/80">
                        {lastMessage.body}
                      </p>
                    )}
                  </Link>
                  <Link
                    href={`${categoryBasePath(categoryToParam(conversation.listing.category))}/${conversation.listing.id}`}
                    className="text-xs text-primary hover:underline"
                  >
                    View listing
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
