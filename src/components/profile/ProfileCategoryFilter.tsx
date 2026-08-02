import Link from "next/link";
import type { ListingCategoryKey } from "@/lib/constants";

const FILTERS: { value: "" | ListingCategoryKey; label: string }[] = [
  { value: "", label: "All" },
  { value: "roommate", label: "Roommates" },
  { value: "sublease", label: "Sublease" },
  { value: "relet", label: "Relet" },
];

export function ProfileCategoryFilter({
  basePath,
  current,
  extraParams,
}: {
  basePath: string;
  current?: string;
  extraParams?: Record<string, string>;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTERS.map((filter) => {
        const params = new URLSearchParams(extraParams);
        if (filter.value) params.set("category", filter.value);
        else params.delete("category");
        const href = `${basePath}${params.toString() ? `?${params}` : ""}`;
        const active = (current ?? "") === filter.value;

        return (
          <Link
            key={filter.label}
            href={href}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
              active
                ? "bg-primary text-white"
                : "border border-border bg-white text-foreground hover:bg-slate-50"
            }`}
          >
            {filter.label}
          </Link>
        );
      })}
    </div>
  );
}
