"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categoryBasePath, type ListingCategoryKey } from "@/lib/constants";

export function OwnerListingActions({
  listingId,
  category,
  status,
}: {
  listingId: string;
  category: ListingCategoryKey;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const basePath = categoryBasePath(category);
  const isHidden = status === "HIDDEN";

  async function updateStatus(action: "hide" | "unhide") {
    setLoading(true);
    const response = await fetch(`/api/listings/${listingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    setLoading(false);
    if (response.ok) router.refresh();
  }

  async function deleteListing() {
    const confirmed = window.confirm(
      "Delete this listing permanently? This cannot be undone.",
    );
    if (!confirmed) return;

    setLoading(true);
    const response = await fetch(`/api/listings/${listingId}`, {
      method: "DELETE",
    });
    setLoading(false);
    if (response.ok) router.refresh();
  }

  return (
    <div className="flex flex-wrap gap-2 text-sm">
      <Link
        href={`${basePath}/${listingId}`}
        className="rounded-lg border border-border px-3 py-1.5 hover:bg-slate-50"
      >
        View
      </Link>
      <Link
        href={`${basePath}/${listingId}/edit`}
        className="rounded-lg border border-border px-3 py-1.5 hover:bg-slate-50"
      >
        Edit
      </Link>
      <button
        type="button"
        disabled={loading}
        onClick={() => updateStatus(isHidden ? "unhide" : "hide")}
        className="rounded-lg border border-border px-3 py-1.5 hover:bg-slate-50 disabled:opacity-60"
      >
        {isHidden ? "Unhide" : "Hide"}
      </button>
      <button
        type="button"
        disabled={loading}
        onClick={deleteListing}
        className="rounded-lg border border-rose-200 px-3 py-1.5 text-rose-600 hover:bg-rose-50 disabled:opacity-60"
      >
        Delete
      </button>
    </div>
  );
}
