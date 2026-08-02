"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { US_STATES, categoryBasePath } from "@/lib/constants";
import type { ListingCategoryKey } from "@/lib/constants";

type ListingFormProps = {
  category: ListingCategoryKey;
  defaultIntent?: "seek" | "offer";
  listingId?: string;
  initial?: {
    intent: "seek" | "offer";
    title: string;
    description: string;
    priceMonthly: number | null;
    availableFrom: string;
    availableTo: string;
    stateCode: string;
    city: string;
    zip: string;
    beds: number | null;
    baths: number | null;
    furnished: boolean;
  };
};

export function ListingForm({
  category,
  defaultIntent = "offer",
  listingId,
  initial,
}: ListingFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const payload = {
      category: category.toUpperCase(),
      intent: String(formData.get("intent")).toUpperCase(),
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      priceMonthly: formData.get("priceMonthly")
        ? Number(formData.get("priceMonthly"))
        : null,
      availableFrom: String(formData.get("availableFrom") || ""),
      availableTo: String(formData.get("availableTo") || ""),
      stateCode: String(formData.get("stateCode")),
      city: String(formData.get("city")),
      zip: String(formData.get("zip") || ""),
      beds: formData.get("beds") ? Number(formData.get("beds")) : null,
      baths: formData.get("baths") ? Number(formData.get("baths")) : null,
      furnished: formData.get("furnished") === "on",
    };

    const response = await fetch(
      listingId ? `/api/listings/${listingId}` : "/api/listings",
      {
        method: listingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      setError(
        data.error?.title?.[0] ??
          (listingId ? "Unable to update listing" : "Unable to publish listing"),
      );
      setLoading(false);
      return;
    }

    router.push(`${categoryBasePath(category)}/${data.listing.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="intent" className="mb-1 block text-sm font-medium">
            Listing type
          </label>
          <select
            id="intent"
            name="intent"
            defaultValue={initial?.intent ?? defaultIntent}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          >
            <option value="seek">Looking for</option>
            <option value="offer">Offering</option>
          </select>
        </div>

        <div>
          <label htmlFor="priceMonthly" className="mb-1 block text-sm font-medium">
            Monthly price (USD)
          </label>
          <input
            id="priceMonthly"
            name="priceMonthly"
            type="number"
            min="0"
            defaultValue={initial?.priceMonthly ?? undefined}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>
      </div>

      <div>
        <label htmlFor="title" className="mb-1 block text-sm font-medium">
          Title
        </label>
        <input
          id="title"
          name="title"
          required
          minLength={5}
          defaultValue={initial?.title}
          className="w-full rounded-lg border border-border bg-white px-3 py-2"
          placeholder="Short headline for your listing"
        />
      </div>

      <div>
        <label htmlFor="description" className="mb-1 block text-sm font-medium">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          required
          minLength={20}
          rows={6}
          defaultValue={initial?.description}
          className="w-full rounded-lg border border-border bg-white px-3 py-2"
          placeholder="Describe the place, timeline, and what you are looking for."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label htmlFor="stateCode" className="mb-1 block text-sm font-medium">
            State
          </label>
          <select
            id="stateCode"
            name="stateCode"
            required
            defaultValue={initial?.stateCode}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          >
            <option value="">Select state</option>
            {US_STATES.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="city" className="mb-1 block text-sm font-medium">
            City
          </label>
          <input
            id="city"
            name="city"
            required
            defaultValue={initial?.city}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="zip" className="mb-1 block text-sm font-medium">
            ZIP (optional)
          </label>
          <input
            id="zip"
            name="zip"
            defaultValue={initial?.zip}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <div>
          <label htmlFor="availableFrom" className="mb-1 block text-sm font-medium">
            Available from
          </label>
          <input
            id="availableFrom"
            name="availableFrom"
            type="date"
            defaultValue={initial?.availableFrom}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="availableTo" className="mb-1 block text-sm font-medium">
            Available to
          </label>
          <input
            id="availableTo"
            name="availableTo"
            type="date"
            defaultValue={initial?.availableTo}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="beds" className="mb-1 block text-sm font-medium">
            Beds
          </label>
          <input
            id="beds"
            name="beds"
            type="number"
            min="0"
            defaultValue={initial?.beds ?? undefined}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="baths" className="mb-1 block text-sm font-medium">
            Baths
          </label>
          <input
            id="baths"
            name="baths"
            type="number"
            min="0"
            step="0.5"
            defaultValue={initial?.baths ?? undefined}
            className="w-full rounded-lg border border-border bg-white px-3 py-2"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="furnished"
          defaultChecked={initial?.furnished}
          className="rounded border-border"
        />
        Furnished
      </label>

      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary-dark disabled:opacity-60"
      >
        {loading
          ? listingId
            ? "Saving..."
            : "Publishing..."
          : listingId
            ? "Save changes"
            : "Publish listing"}
      </button>
    </form>
  );
}
