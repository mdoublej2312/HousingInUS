"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { US_STATES } from "@/lib/constants";
import {
  CLEANLINESS_OPTIONS,
  GENDER_OPTIONS,
  HOME_FEATURE_OPTIONS,
  HOUSING_SITUATIONS,
  LANGUAGE_OPTIONS,
  LEASE_TERM_OPTIONS,
  OCCUPATION_SUGGESTIONS,
  OVERNIGHT_GUESTS_OPTIONS,
  PARTY_OPTIONS,
  PETS_OPTIONS,
  SLEEP_HABITS_OPTIONS,
  SMOKE_VAPE_OPTIONS,
  UTILITY_OPTIONS,
  emptyLivingPreferences,
  type LivingPreferences,
  type RoommateMeta,
} from "@/lib/roommate";

function toggleValue(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function CheckboxGroup({
  label,
  options,
  values,
  onChange,
}: {
  label: string;
  options: readonly { value: string; label: string }[] | readonly string[];
  values: string[];
  onChange: (next: string[]) => void;
}) {
  const normalized = options.map((option) =>
    typeof option === "string" ? { value: option, label: option } : option,
  );

  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {normalized.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={values.includes(option.value)}
              onChange={() => onChange(toggleValue(values, option.value))}
              className="rounded border-border"
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  required,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1 block text-sm font-medium">{label}</label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
      >
        <option value="">Select</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function LivingPreferencesFields({
  id,
  title,
  description,
  describeLabel = "Describe yourself",
  describePlaceholder = "Share lifestyle, habits, and anything a roommate should know.",
  value,
  onChange,
}: {
  id: string;
  title: string;
  description: string;
  describeLabel?: string;
  describePlaceholder?: string;
  value: LivingPreferences;
  onChange: (next: LivingPreferences) => void;
}) {
  function update<K extends keyof LivingPreferences>(key: K, next: LivingPreferences[K]) {
    onChange({ ...value, [key]: next });
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-slate-50/70 p-5">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="mt-1 text-sm text-muted">{description}</p>
      </div>

      <CheckboxGroup
        label="Gender"
        options={GENDER_OPTIONS}
        values={value.gender}
        onChange={(gender) => update("gender", gender)}
      />

      <CheckboxGroup
        label="Languages"
        options={LANGUAGE_OPTIONS}
        values={value.languages}
        onChange={(languages) => update("languages", languages)}
      />

      <div>
        <label className="mb-1 block text-sm font-medium">{describeLabel}</label>
        <textarea
          value={value.describeYourself}
          onChange={(event) => update("describeYourself", event.target.value)}
          rows={4}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
          placeholder={describePlaceholder}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Occupation</label>
        <input
          list={`${id}-occupation-suggestions`}
          value={value.occupation}
          onChange={(event) => update("occupation", event.target.value)}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
          placeholder="Student, Developer, etc."
        />
        <datalist id={`${id}-occupation-suggestions`}>
          {OCCUPATION_SUGGESTIONS.map((item) => (
            <option key={item} value={item} />
          ))}
        </datalist>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SelectField
          label="Pets"
          value={value.pets}
          onChange={(pets) => update("pets", pets)}
          options={PETS_OPTIONS}
        />
        <SelectField
          label="Smoke / vape"
          value={value.smokeVape}
          onChange={(smokeVape) => update("smokeVape", smokeVape)}
          options={SMOKE_VAPE_OPTIONS}
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Dietary restrictions</label>
        <input
          value={value.dietaryRestrictions}
          onChange={(event) => update("dietaryRestrictions", event.target.value)}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
          placeholder="Vegetarian, gluten-free, none, etc."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <SelectField
          label="Party"
          value={value.party}
          onChange={(party) => update("party", party)}
          options={PARTY_OPTIONS}
        />
        <SelectField
          label="Sleep habits"
          value={value.sleepHabits}
          onChange={(sleepHabits) => update("sleepHabits", sleepHabits)}
          options={SLEEP_HABITS_OPTIONS}
        />
      </div>

      <SelectField
        label="Overnight guests"
        value={value.overnightGuests}
        onChange={(overnightGuests) => update("overnightGuests", overnightGuests)}
        options={OVERNIGHT_GUESTS_OPTIONS}
      />

      <div>
        <label className="mb-1 block text-sm font-medium">Overnight guests — comments</label>
        <textarea
          value={value.overnightGuestsComments}
          onChange={(event) => update("overnightGuestsComments", event.target.value)}
          rows={2}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
        />
      </div>

      <SelectField
        label="Cleanliness"
        value={value.cleanliness}
        onChange={(cleanliness) => update("cleanliness", cleanliness)}
        options={CLEANLINESS_OPTIONS}
      />

      <div>
        <label className="mb-1 block text-sm font-medium">Cleanliness — comments</label>
        <textarea
          value={value.cleanlinessComments}
          onChange={(event) => update("cleanlinessComments", event.target.value)}
          rows={2}
          className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
        />
      </div>
    </section>
  );
}

export function RoommateForm({
  listingId,
  initial,
}: {
  listingId?: string;
  initial?: {
    title: string;
    description: string;
    stateCode: string;
    city: string;
    zip: string;
    availableFrom: string;
    roommate: RoommateMeta;
  };
} = {}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [housingSituation, setHousingSituation] = useState(
    initial?.roommate.housingSituation ?? "",
  );
  const [aboutMe, setAboutMe] = useState<LivingPreferences>(
    initial?.roommate.aboutMe ?? emptyLivingPreferences(),
  );
  const [lookingFor, setLookingFor] = useState<LivingPreferences>(
    initial?.roommate.lookingFor ?? emptyLivingPreferences(),
  );
  const [leaseTerm, setLeaseTerm] = useState(initial?.roommate.leaseTerm ?? "");
  const [desiredFeatures, setDesiredFeatures] = useState<string[]>(
    initial?.roommate.desiredFeatures ?? [],
  );
  const [utilitiesIncluded, setUtilitiesIncluded] = useState<string[]>(
    initial?.roommate.utilitiesIncluded ?? [],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    const rentMinRaw = String(formData.get("rentRangeMin") || "");
    const rentMaxRaw = String(formData.get("rentRangeMax") || "");

    const payload = {
      category: "ROOMMATE",
      intent: "SEEK",
      title: String(formData.get("title")),
      description: String(formData.get("description")),
      availableFrom: String(formData.get("availableFrom") || ""),
      stateCode: String(formData.get("stateCode")),
      city: String(formData.get("city")),
      zip: String(formData.get("zip") || ""),
      roommate: {
        housingSituation,
        aboutMe,
        lookingFor,
        leaseTerm,
        rentRangeMin: rentMinRaw ? Number(rentMinRaw) : null,
        rentRangeMax: rentMaxRaw ? Number(rentMaxRaw) : null,
        desiredFeatures,
        utilitiesIncluded,
      },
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
      const message =
        typeof data.error === "string"
          ? data.error
          : data.error?.title?.[0] ??
            data.error?.housingSituation?.[0] ??
            data.error?.leaseTerm?.[0] ??
            (listingId ? "Unable to update roommate listing" : "Unable to publish roommate listing");
      setError(message);
      setLoading(false);
      return;
    }

    router.push(`/roommates/${data.listing.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-xl border border-border bg-card p-6">
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Basics</h2>

        <div>
          <label className="mb-1 block text-sm font-medium">Housing situation</label>
          <select
            value={housingSituation}
            onChange={(event) => setHousingSituation(event.target.value)}
            required
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
          >
            <option value="">Select</option>
            {HOUSING_SITUATIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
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
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            placeholder="Looking for a roommate in Austin"
          />
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium">
            Overview
          </label>
          <textarea
            id="description"
            name="description"
            required
            minLength={20}
            rows={4}
            defaultValue={initial?.description}
            className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            placeholder="Summarize your search and timeline."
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
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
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
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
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
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>
      </section>

      <LivingPreferencesFields
        id="about-me"
        title="About me"
        description="Who you are and how you live."
        value={aboutMe}
        onChange={setAboutMe}
      />

      <LivingPreferencesFields
        id="looking-for"
        title="Looking for in a roommate"
        description="What you hope your roommate is like."
        describeLabel="Describe your ideal roommate"
        describePlaceholder="Share preferences about lifestyle, habits, and compatibility."
        value={lookingFor}
        onChange={setLookingFor}
      />

      <section className="space-y-4 rounded-xl border border-border bg-slate-50/70 p-5">
        <div>
          <h3 className="text-lg font-semibold">Housing preferences</h3>
          <p className="mt-1 text-sm text-muted">
            Lease term, budget, move-in date, and desired home features.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <SelectField
            label="Desired lease term"
            value={leaseTerm}
            onChange={setLeaseTerm}
            options={LEASE_TERM_OPTIONS}
            required
          />
          <div>
            <label htmlFor="availableFrom" className="mb-1 block text-sm font-medium">
              Move-in date
            </label>
            <input
              id="availableFrom"
              name="availableFrom"
              type="date"
              defaultValue={initial?.availableFrom}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor="rentRangeMin" className="mb-1 block text-sm font-medium">
              Rent range min (USD)
            </label>
            <input
              id="rentRangeMin"
              name="rentRangeMin"
              type="number"
              min="0"
              defaultValue={initial?.roommate.rentRangeMin ?? undefined}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="rentRangeMax" className="mb-1 block text-sm font-medium">
              Rent range max (USD)
            </label>
            <input
              id="rentRangeMax"
              name="rentRangeMax"
              type="number"
              min="0"
              defaultValue={initial?.roommate.rentRangeMax ?? undefined}
              className="w-full rounded-lg border border-border bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <CheckboxGroup
          label="Desired home features"
          options={HOME_FEATURE_OPTIONS}
          values={desiredFeatures}
          onChange={setDesiredFeatures}
        />

        <CheckboxGroup
          label="Utilities included in rent"
          options={UTILITY_OPTIONS}
          values={utilitiesIncluded}
          onChange={setUtilitiesIncluded}
        />
      </section>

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
            : "Publish roommate listing"}
      </button>
    </form>
  );
}
