"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function LikeButton({
  listingId,
  initialLiked = false,
  size = "md",
}: {
  listingId: string;
  initialLiked?: boolean;
  size?: "sm" | "md";
}) {
  const router = useRouter();
  const [liked, setLiked] = useState(initialLiked);
  const [loading, setLoading] = useState(false);

  async function toggleLike(event: React.MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
    setLoading(true);

    const response = await fetch(`/api/listings/${listingId}/like`, {
      method: "POST",
    });

    if (response.status === 401) {
      router.push("/login");
      setLoading(false);
      return;
    }

    const data = await response.json();
    if (response.ok) {
      setLiked(Boolean(data.liked));
      router.refresh();
    }
    setLoading(false);
  }

  const classes =
    size === "sm"
      ? "h-9 w-9 text-base"
      : "h-10 w-10 text-lg";

  return (
    <button
      type="button"
      onClick={toggleLike}
      disabled={loading}
      aria-label={liked ? "Unlike listing" : "Like listing"}
      className={`${classes} inline-flex items-center justify-center rounded-full border border-border bg-white shadow-sm transition hover:bg-rose-50 disabled:opacity-60 ${
        liked ? "text-rose-500" : "text-muted"
      }`}
    >
      {liked ? "♥" : "♡"}
    </button>
  );
}

export function LoginLikeLink({ size = "md" }: { size?: "sm" | "md" }) {
  const classes =
    size === "sm"
      ? "h-9 w-9 text-base"
      : "h-10 w-10 text-lg";

  return (
    <Link
      href="/login"
      aria-label="Log in to like"
      className={`${classes} inline-flex items-center justify-center rounded-full border border-border bg-white text-muted shadow-sm transition hover:bg-rose-50`}
      onClick={(event) => event.stopPropagation()}
    >
      ♡
    </Link>
  );
}
