"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export function MessageComposer({
  listingId,
  conversationId,
  redirectToConversation = true,
}: {
  listingId?: string;
  conversationId?: string;
  redirectToConversation?: boolean;
}) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const endpoint = listingId
      ? `/api/listings/${listingId}`
      : `/api/conversations/${conversationId}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ body }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.error?.body?.[0] ?? data.error ?? "Unable to send message");
      setLoading(false);
      return;
    }

    setBody("");
    if (redirectToConversation && data.conversationId) {
      router.push(`/messages/${data.conversationId}`);
    } else {
      router.refresh();
    }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        required
        rows={4}
        placeholder="Write your message. Contact stays on-site only."
        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
