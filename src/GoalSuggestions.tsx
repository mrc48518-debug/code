import type { Goal, ProfileData } from "./Profile";
import { gymExercises, homeExercises } from "./exerciseCatalog";

type Suggestion = {
  firstStep: string;
  checkIn: string;
  exercises?: string[];
};

function suggest(profile: ProfileData): Record<Goal, Suggestion> {
  const outdoors = profile.workoutLocation === "Outdoors";
  const gym =
    ["Gym", "A mix of locations"].includes(profile.workoutLocation) &&
    profile.equipment.includes("Gym equipment");
  const experienced = profile.experience === "Experienced";

  let strengthExercises = outdoors ? ["Bodyweight squat"] : ["Bodyweight squat", "Wall push-up"];
  if (gym) {
    strengthExercises = ["Leg press", "Chest press machine", "Seated cable row"];
  } else if (!outdoors && profile.equipment.includes("Dumbbells")) {
    strengthExercises = ["Goblet squat", "One-arm dumbbell row"];
  } else if (!outdoors && profile.equipment.includes("Resistance bands")) {
    strengthExercises = ["Bodyweight squat", "Band pull-apart"];
  }

  const cardio = gym
    ? ["Treadmill walking", "Upright bike"]
    : profile.workoutLocation === "Home"
      ? ["March in place", "Step jacks"]
      : [];

  const enduranceStart = gym
    ? "Try an easy treadmill walk or bike ride."
    : cardio.length
      ? "Set aside a short indoor session. Try marching in place or step jacks."
      : "Pick a familiar route and take a short walk at a pace you can comfortably repeat.";

  return {
    "Build strength": {
      firstStep: experienced
        ? "Pick two familiar movements you can repeat each week. Start with a load you can control."
        : "Choose one or two of these movements. Practice them slowly in a range that feels comfortable.",
      checkIn:
        "Write down what you did and how it felt. Repeat it before changing the reps or resistance.",
      exercises: strengthExercises,
    },
    "Improve endurance": {
      firstStep: enduranceStart,
      checkIn: experienced
        ? "Record the time and effort on a familiar route or machine. Compare how the same session feels over time."
        : "Note how long you moved. Build from a duration that felt manageable.",
      exercises: cardio,
    },
    "Increase mobility": {
      firstStep: outdoors
        ? "Add a few comfortable ankle circles or shoulder rolls before or after a walk."
        : "Choose a short mobility session after an activity you already do. Try a wall slide or standing calf stretch.",
      checkIn:
        "Pick one everyday movement you’d like to feel easier, such as reaching overhead. Check in on how it feels next week.",
      exercises: outdoors ? [] : ["Wall slide", "Standing calf stretch"],
    },
    "Stay consistent": {
      firstStep:
        "Choose when and where you’ll move. Pair it with something you already do, like finishing lunch.",
      checkIn:
        "Decide on a shorter version for a busy day. Mark each session you complete and move any missed session to the next available day.",
    },
    "Manage weight": {
      firstStep:
        "Choose one movement habit you can repeat this week, such as a walk after lunch or a short indoor movement break.",
      checkIn:
        "Track how often you followed through. Adjust the time or activity if it doesn’t fit your routine.",
      exercises: cardio.slice(0, 1),
    },
    "Move more": {
      firstStep:
        profile.workoutLocation === "Home"
          ? "Try a short movement break between two things you already do at home. Marching in place is one option."
          : "Look for one daily opportunity to move, such as going outside after a meal or taking part of a regular trip on foot.",
      checkIn: "Notice which time of day was easiest and use it again next week.",
      exercises: profile.workoutLocation === "Home" ? ["March in place"] : [],
    },
  };
}

export default function GoalSuggestions({
  profile,
  exerciseUrl,
}: {
  profile: ProfileData;
  exerciseUrl: string;
}) {
  const plans = suggest(profile);
  const suggestions: (Suggestion & { title: string })[] = profile.goals.map((goal) => ({
    title: goal,
    ...plans[goal],
  }));
  if (profile.customGoal.trim()) {
    suggestions.push({
      title: profile.customGoal.trim(),
      firstStep:
        "Pick one action you can take this week. Write it as “I’ll do [activity] on [day] at [place].”",
      checkIn:
        "Choose one way to track it, such as sessions completed, minutes practiced, or a milestone you can check off.",
    });
  }

  return (
    <section aria-labelledby="suggestions-title" className="mt-6 border-t border-aqua/15 pt-5">
      <h3 id="suggestions-title" className="font-display text-3xl">
        Suggestions for your goals
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-mist">
        {profile.daysPerWeek
          ? `Choose a first step that fits into ${profile.daysPerWeek === 1 ? "your one available day" : `the ${profile.daysPerWeek} days you have available`} this week.`
          : "Pick a day this week for one small step you can repeat."}
        {suggestions.length > 1 && " Start with whichever goal matters most this week."}
      </p>
      <div className="mt-4 grid gap-2.5">
        {suggestions.map(({ title, firstStep, checkIn, exercises }, index) => (
          <details
            key={index}
            open={index === 0}
            className="rounded-xl border border-aqua/15 bg-night/40"
          >
            <summary className="cursor-pointer break-words px-4 py-3 text-sm font-bold text-ice">
              {title}
            </summary>
            <div className="grid gap-3 px-4 pb-4 text-sm leading-relaxed text-mist">
              <p>
                <strong className="text-ice">Try this week.</strong> {firstStep}
              </p>
              <p>
                <strong className="text-ice">Track progress.</strong> {checkIn}
              </p>
              {!!exercises?.length && (
                <ul aria-label="Suggested exercises" className="flex flex-wrap gap-2">
                  {exercises.map((name) => {
                    const entry = [...homeExercises, ...gymExercises].find(
                      (exercise) => exercise.name === name,
                    );
                    if (!entry) return null;
                    const params = new URLSearchParams({ q: entry.name, setting: entry.setting });
                    return (
                      <li key={name}>
                        <a
                          href={`${exerciseUrl}?${params}`}
                          className="inline-flex min-h-9 items-center rounded-full border border-aqua/25 px-3 font-semibold text-aqua hover:border-aqua"
                        >
                          {name}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
