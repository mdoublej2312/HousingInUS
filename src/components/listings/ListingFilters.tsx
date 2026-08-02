"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";
import { US_STATES } from "@/lib/constants";

export function ListingFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [stateCode, setStateCode] = useState(searchParams.get("state") ?? "");
  const [city, setCity] = useState(searchParams.get("city") ?? "");
  const [intent, setIntent] = useState(searchParams.get("intent") ?? "");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (intent) params.set("intent", intent);
    if (stateCode) params.set("state", stateCode);
    if (city) params.set("city", city);
    const query = params.toString();
    router.push(`${window.location.pathname}${query ? `?${query}` : ""}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-3 rounded-xl border border-border bg-card p-4 md:grid-cols-4"
    >
      <select
        value={intent}
        onChange={(event) => setIntent(event.target.value)}
        className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
      >
        <option value="">All intents</option>
        <option value="seek">Looking for</option>
        <option value="offer">Offering</option>
      </select>

      <select
        value={stateCode}
        onChange={(event) => setStateCode(event.target.value)}
        className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
      >
        <option value="">All states</option>
        {US_STATES.map((state) => (
          <option key={state.code} value={state.code}>
            {state.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={city}
        onChange={(event) => setCity(event.target.value)}
        placeholder="City"
        className="rounded-lg border border-border bg-white px-3 py-2 text-sm"
      />

      <button
        type="submit"
        className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark"
      >
        Apply filters
      </button>
    </form>
  );
}
