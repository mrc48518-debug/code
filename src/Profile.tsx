import { useState } from "react";
import type { FormEvent } from "react";

const goals = [
  "Build strength",
  "Improve endurance",
  "Increase mobility",
  "Stay consistent",
  "Manage weight",
  "Move more",
] as const;
export type Goal = (typeof goals)[number];
const genders = ["Woman", "Man", "Nonbinary", "Another identity", "Prefer not to say"];
const experiences = ["Just starting", "Some experience", "Experienced"];
const locations = ["Home", "Gym", "Outdoors", "A mix of locations"];
const equipmentOptions = [
  "Bodyweight only",
  "Dumbbells",
  "Resistance bands",
  "Gym equipment",
  "Other",
];

export type ProfileData = {
  displayName: string;
  age: number;
  gender: string;
  units: "metric" | "imperial";
  heightCm: number | null;
  weightKg: number | null;
  goals: Goal[];
  customGoal: string;
  experience: string;
  workoutLocation: string;
  equipment: string[];
  daysPerWeek: number | null;
};

const field =
  "mt-2 min-h-11 w-full min-w-0 rounded-xl border border-aqua/25 bg-night/70 px-3 text-ice";
const poundsPerKg = 2.20462262185;
const round = (n: number) => Math.round(n * 100) / 100;

function ChoiceGroup({
  label,
  name,
  options,
  selected,
}: {
  label: string;
  name: string;
  options: readonly string[];
  selected?: string[];
}) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold">{label}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <label
            key={option}
            className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-aqua/25 px-3 text-sm text-mist has-checked:border-aqua/60 has-checked:text-ice"
          >
            <input
              type="checkbox"
              name={name}
              value={option}
              defaultChecked={selected?.includes(option)}
              className="size-4 accent-cyan"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Profile({
  initial,
  onSave,
  primary,
}: {
  initial: ProfileData | null;
  onSave: (profile: ProfileData) => Promise<void>;
  primary: string;
}) {
  const [units, setUnits] = useState<ProfileData["units"]>(initial?.units ?? "metric");
  const [heightCm, setHeightCm] = useState(initial?.heightCm ?? null);
  const [weightKg, setWeightKg] = useState(initial?.weightKg ?? null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const totalInches = heightCm == null ? null : round(heightCm / 2.54);
  const feet = totalInches == null ? 0 : Math.floor(totalInches / 12);
  const inches = totalInches == null ? 0 : round(totalInches % 12);

  function measurements(fields: FormData) {
    const read = (name: string) => {
      const value = String(fields.get(name) ?? "");
      return value === "" ? null : Number(value);
    };
    if (units === "metric") return { heightCm: read("height"), weightKg: read("weight") };
    const ft = read("feet");
    const inch = read("inches");
    const lb = read("weight");
    return {
      heightCm: ft == null && inch == null ? null : round(((ft ?? 0) * 12 + (inch ?? 0)) * 2.54),
      weightKg: lb == null ? null : round(lb / poundsPerKg),
    };
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const get = (name: string) => String(fields.get(name) ?? "").trim();
    const selected = goals.filter((goal) => fields.getAll("goals").includes(goal));
    const customGoal = get("customGoal");
    const body = measurements(fields);
    if (!selected.length && !customGoal) {
      setError("Choose at least one goal or enter your own.");
      return;
    }
    if (
      (body.heightCm !== null && (body.heightCm < 30 || body.heightCm > 300)) ||
      (body.weightKg !== null && (body.weightKg < 2 || body.weightKg > 700))
    ) {
      setError("Check your height and weight, or leave them blank.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      await onSave({
        displayName: get("displayName"),
        age: Number(get("age")),
        gender: get("gender"),
        units,
        ...body,
        goals: selected,
        customGoal,
        experience: get("experience"),
        workoutLocation: get("workoutLocation"),
        equipment: fields.getAll("equipment").map(String),
        daysPerWeek: get("daysPerWeek") ? Number(get("daysPerWeek")) : null,
      });
    } catch {
      setError("Couldn’t save your profile. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <h2 id="dialog-title" className="mt-4 pr-8 font-display text-4xl sm:text-5xl">
        {initial ? "Edit profile" : "Set up your profile"}
      </h2>
      {!initial && (
        <p className="mt-2 text-sm text-mist">
          Set up your profile to start using the weekly tracker.
        </p>
      )}
      <form onSubmit={submit} className="mt-6">
        <fieldset disabled={busy} className="grid gap-5">
          <label className="text-sm font-semibold">
            Display name <span className="font-normal text-mist">(optional)</span>
            <input
              name="displayName"
              autoComplete="nickname"
              maxLength={60}
              defaultValue={initial?.displayName}
              className={field}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm font-semibold">
              Age in years
              <input
                name="age"
                type="number"
                inputMode="numeric"
                min={1}
                max={120}
                required
                defaultValue={initial?.age}
                className={field}
              />
            </label>
            <label className="text-sm font-semibold">
              Gender
              <select name="gender" required defaultValue={initial?.gender ?? ""} className={field}>
                <option value="">Select an option</option>
                {genders.map((gender) => (
                  <option key={gender}>{gender}</option>
                ))}
              </select>
            </label>
          </div>
          <fieldset>
            <legend className="text-sm font-semibold">
              Measurements <span className="font-normal text-mist">(optional)</span>
            </legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {(["metric", "imperial"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={units === option}
                  className="min-h-10 rounded-full border border-aqua/25 px-3 text-sm text-mist aria-pressed:border-aqua/60 aria-pressed:text-aqua"
                  onClick={(event) => {
                    const form = event.currentTarget.form;
                    if (!form || units === option) return;
                    const values = measurements(new FormData(form));
                    setHeightCm(values.heightCm);
                    setWeightKg(values.weightKg);
                    setUnits(option);
                  }}
                >
                  {option === "metric" ? "Metric (cm, kg)" : "Imperial (ft, in, lb)"}
                </button>
              ))}
            </div>
            <div key={units} className="mt-3 grid gap-3 sm:grid-cols-2">
              {units === "metric" ? (
                <label className="text-sm">
                  Height (cm)
                  <input
                    name="height"
                    type="number"
                    min={0}
                    step="any"
                    defaultValue={heightCm ?? ""}
                    className={field}
                  />
                </label>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <label className="text-sm">
                    Height (ft)
                    <input
                      name="feet"
                      type="number"
                      min={0}
                      defaultValue={totalInches === null ? "" : feet}
                      className={field}
                    />
                  </label>
                  <label className="text-sm">
                    Height (in)
                    <input
                      name="inches"
                      type="number"
                      min={0}
                      max={11.99}
                      step="any"
                      defaultValue={totalInches === null ? "" : inches}
                      className={field}
                    />
                  </label>
                </div>
              )}
              <label className="text-sm">
                Weight ({units === "metric" ? "kg" : "lb"})
                <input
                  name="weight"
                  type="number"
                  min={0}
                  step="any"
                  defaultValue={
                    weightKg === null
                      ? ""
                      : units === "metric"
                        ? weightKg
                        : round(weightKg * poundsPerKg)
                  }
                  className={field}
                />
              </label>
            </div>
          </fieldset>
          <ChoiceGroup label="Your goals" name="goals" options={goals} selected={initial?.goals} />
          <label className="text-sm font-semibold">
            Custom goal
            <input
              name="customGoal"
              maxLength={160}
              defaultValue={initial?.customGoal}
              placeholder="Add a goal of your own"
              className={field}
            />
          </label>
          <fieldset className="grid gap-4 rounded-xl border border-aqua/15 p-4">
            <legend className="px-1 text-sm font-semibold">
              Workout preferences <span className="font-normal text-mist">(optional)</span>
            </legend>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm">
                Experience
                <select
                  name="experience"
                  defaultValue={initial?.experience ?? ""}
                  className={field}
                >
                  <option value="">Select an option</option>
                  {experiences.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="text-sm">
                Preferred location
                <select
                  name="workoutLocation"
                  defaultValue={initial?.workoutLocation ?? ""}
                  className={field}
                >
                  <option value="">Select an option</option>
                  {locations.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
            </div>
            <ChoiceGroup
              label="Available equipment"
              name="equipment"
              options={equipmentOptions}
              selected={initial?.equipment}
            />
            <label className="text-sm">
              Days available per week
              <select
                name="daysPerWeek"
                defaultValue={initial?.daysPerWeek ?? ""}
                className={field}
              >
                <option value="">Select an option</option>
                {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                  <option key={day}>{day}</option>
                ))}
              </select>
            </label>
          </fieldset>
          {error && (
            <p role="alert" className="text-sm text-rose-300">
              {error}
            </p>
          )}
          <button className={primary + " disabled:opacity-60"}>
            {busy ? "Saving…" : initial ? "Save changes" : "Save profile"}
          </button>
        </fieldset>
      </form>
    </>
  );
}
