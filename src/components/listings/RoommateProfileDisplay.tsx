import {
  formatFeatureList,
  formatHousingSituation,
  formatLeaseTerm,
  formatLivingPreferences,
  formatRentRange,
  formatUtilityList,
  type LivingPreferences,
  type RoommateMeta,
} from "@/lib/roommate";

function PreferenceGrid({
  title,
  prefs,
  describeLabel = "Describe yourself",
}: {
  title: string;
  prefs: LivingPreferences;
  describeLabel?: string;
}) {
  const formatted = formatLivingPreferences(prefs);

  const rows: { label: string; value: string }[] = [
    { label: "Gender", value: formatted.gender },
    { label: "Languages", value: formatted.languages },
    { label: "Occupation", value: formatted.occupation },
    { label: "Pets", value: formatted.pets },
    { label: "Smoke / vape", value: formatted.smokeVape },
    { label: "Dietary restrictions", value: formatted.dietaryRestrictions },
    { label: "Party", value: formatted.party },
    { label: "Sleep habits", value: formatted.sleepHabits },
    { label: "Overnight guests", value: formatted.overnightGuests },
    { label: "Overnight guests — comments", value: formatted.overnightGuestsComments },
    { label: "Cleanliness", value: formatted.cleanliness },
    { label: "Cleanliness — comments", value: formatted.cleanlinessComments },
  ];

  return (
    <section className="rounded-xl border border-border bg-card p-6">
      <h2 className="text-xl font-semibold">{title}</h2>
      <dl className="mt-4 grid gap-4 sm:grid-cols-2">
        {rows.map((row) => (
          <div key={row.label}>
            <dt className="text-sm text-muted">{row.label}</dt>
            <dd className="mt-1 whitespace-pre-wrap text-sm font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 border-t border-border pt-4">
        <p className="text-sm text-muted">{describeLabel}</p>
        <p className="mt-1 whitespace-pre-wrap text-sm leading-6">
          {formatted.describeYourself}
        </p>
      </div>
    </section>
  );
}

export function RoommateProfileDisplay({
  meta,
  moveInDate,
}: {
  meta: RoommateMeta;
  moveInDate: Date | null;
}) {
  return (
    <div className="mt-8 space-y-6">
      <section className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-xl font-semibold">Housing details</h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-sm text-muted">Housing situation</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatHousingSituation(meta.housingSituation)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Desired lease term</dt>
            <dd className="mt-1 text-sm font-medium">{formatLeaseTerm(meta.leaseTerm)}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Rent range</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatRentRange(meta.rentRangeMin, meta.rentRangeMax)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted">Move-in date</dt>
            <dd className="mt-1 text-sm font-medium">
              {moveInDate ? moveInDate.toLocaleDateString("en-US") : "Flexible"}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-muted">Desired home features</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatFeatureList(meta.desiredFeatures)}
            </dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-sm text-muted">Utilities included in rent</dt>
            <dd className="mt-1 text-sm font-medium">
              {formatUtilityList(meta.utilitiesIncluded)}
            </dd>
          </div>
        </dl>
      </section>

      <PreferenceGrid title="About me" prefs={meta.aboutMe} />
      <PreferenceGrid
        title="Looking for in a roommate"
        prefs={meta.lookingFor}
        describeLabel="Describe ideal roommate"
      />
    </div>
  );
}
