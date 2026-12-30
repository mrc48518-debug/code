import { useState } from 'react'
import { gymExercises, homeExercises } from './exerciseCatalog'
import type { Exercise } from './exerciseCatalog'

const strengthLog = 'https://www.strengthlog.com/most-popular-exercises/'
const gymStreak = 'https://www.gymstreak.com/research/how-lifters-train'
const ace = 'https://www.acefitness.org/resources/everyone/exercise-library/'

const filters = ['All', 'Home', 'Gym'] as const
const pageSize = 12
const sortOptions = [
  { value: 'recommended', label: 'Featured first' },
  { value: 'difficulty', label: 'Easiest first' },
  { value: 'value', label: 'Highest training value' },
  { value: 'accessibility', label: 'Most accessible first' },
] as const
type Sort = (typeof sortOptions)[number]['value']

const card = 'rounded-[22px] border border-aqua/15 bg-surface/60'
const sourceLink = 'font-semibold text-aqua underline underline-offset-4 hover:text-ice'

export default function Exercises() {
  const [setting, setSetting] = useState<(typeof filters)[number]>(() => {
    const initial = new URLSearchParams(location.search).get('setting')
    return initial === 'Home' || initial === 'Gym' ? initial : 'All'
  })
  const [search, setSearch] = useState(() => new URLSearchParams(location.search).get('q')?.slice(0, 120) ?? '')
  const [sort, setSort] = useState<Sort>('recommended')
  const [visibleCounts, setVisibleCounts] = useState({ Home: pageSize, Gym: pageSize })
  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const total = homeExercises.length + gymExercises.length

  function getResults(exercises: Exercise[]) {
    const results = exercises.filter(({ name, focus, equipment }) => {
      const text = `${name} ${focus} ${equipment}`.toLowerCase()
      return terms.every((term) => text.includes(term))
    })
    switch (sort) {
      case 'difficulty':
        return results.sort((a, b) => a.difficulty - b.difficulty)
      case 'value':
        return results.sort((a, b) => b.value - a.value)
      case 'accessibility':
        return results.sort((a, b) => b.accessibility - a.accessibility)
      default:
        return results
    }
  }

  const homeResults = setting === 'Gym' ? [] : getResults(homeExercises)
  const gymResults = setting === 'Home' ? [] : getResults(gymExercises)
  const resultCount = homeResults.length + gymResults.length

  function resetVisibleCounts() {
    setVisibleCounts({ Home: pageSize, Gym: pageSize })
  }

  function loadMore(location: 'Home' | 'Gym') {
    setVisibleCounts((counts) => ({ ...counts, [location]: counts[location] + pageSize }))
  }

  return (
    <main className="mx-auto max-w-[1440px] px-5 pt-4 pb-14 sm:px-9 lg:px-12">
      <div className="grid gap-8 rounded-[26px] border border-aqua/20 bg-[radial-gradient(ellipse_at_top_right,#163e56,#0b192e_58%,#070f1d)] p-6 sm:p-10 md:grid-cols-[1.25fr_1fr] md:items-center lg:px-14 lg:py-12">
        <div>
          <h1 className="font-display text-6xl leading-[.9] tracking-tight sm:text-7xl lg:text-[90px]">
            Find your next <em className="text-aqua">exercise.</em>
          </h1>
          <p className="mt-5 max-w-md leading-relaxed text-mist">
            Compare {total} home and gym exercises by difficulty, training value, accessibility, and trade-offs.
          </p>
        </div>
        <aside className={`${card} bg-night/50 p-5 sm:p-6`} aria-label="Most logged gym exercises">
          <h2 className="text-sm font-bold text-ice">Most logged gym exercises</h2>
          <ol className="mt-4 grid gap-3">
            {gymExercises.slice(0, 3).map(({ name, popularity }) => popularity && (
              <li key={name}>
                <div className="flex items-center justify-between gap-4 text-sm">
                  <span className="text-mist">{name}</span>
                  <span className="font-mono text-aqua">{popularity.share.toFixed(1)}%</span>
                </div>
                <div aria-hidden="true" className="mt-1.5 h-1 overflow-hidden rounded-full bg-aqua/10">
                  <div className="h-full rounded-full bg-cyan" style={{ width: `${popularity.share * 10}%` }} />
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-mist">Share of logged sets · <a href={strengthLog} className={sourceLink}>StrengthLog, 2025</a></p>
        </aside>
      </div>

      <div className="mt-9 flex flex-wrap items-end justify-between gap-4">
        <div role="group" aria-label="Filter by workout location" className="inline-flex gap-1 rounded-full border border-aqua/15 bg-night/50 p-1">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={setting === filter}
              onClick={() => {
                if (filter !== setting) {
                  setSetting(filter)
                  resetVisibleCounts()
                }
              }}
              className="min-h-11 rounded-full px-5 text-sm font-bold text-mist transition hover:text-ice aria-pressed:bg-cyan aria-pressed:text-night"
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="flex w-full flex-wrap gap-4 sm:w-auto">
          <label className="grid w-full gap-1.5 text-sm font-semibold text-mist sm:w-auto">
            Search exercises
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                resetVisibleCounts()
              }}
              placeholder="Name, muscle group or equipment"
              className="min-h-11 w-full rounded-xl border border-aqua/25 bg-night/55 px-4 text-ice placeholder:text-mist/75 sm:w-76"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold text-mist">
            Sort each category
            <select
              value={sort}
              onChange={(event) => {
                setSort(event.target.value as Sort)
                resetVisibleCounts()
              }}
              className="min-h-11 rounded-xl border border-aqua/25 bg-night px-3 text-ice"
            >
              {sortOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </label>
        </div>
      </div>

      <details className={`${card} mt-5 px-4 text-sm text-mist`}>
        <summary className="cursor-pointer py-3 font-semibold text-ice">How Steady rates exercises</summary>
        <dl className="grid gap-4 pb-4 leading-relaxed sm:grid-cols-3">
          <div><dt className="font-bold text-ice">Difficulty</dt><dd>1 is simple to learn and perform. 5 requires advanced technique, coordination, or strength. Load and pace can change the challenge.</dd></div>
          <div><dt className="font-bold text-ice">Training value</dt><dd>1 is useful for a narrow purpose. 5 serves a common training goal well and offers room to progress. The score depends on what you want to train.</dd></div>
          <div><dt className="font-bold text-ice">Accessibility</dt><dd>1 has substantial equipment, space, or movement barriers. 5 has few setup barriers and is easier to adapt. Individual access varies.</dd></div>
        </dl>
        <p className="border-t border-aqua/10 py-3">These are Steady’s editorial scores for comparing exercises. They do not measure health outcomes or personal suitability.</p>
      </details>

      <p role="status" className="mt-4 text-sm text-mist">{resultCount} of {total} exercises</p>
      {resultCount === 0 && <p className={`${card} mt-5 p-6 text-mist`}>No matches. Try another search or choose All.</p>}

      {homeResults.length > 0 && (
        <ExerciseGroup
          setting="Home"
          exercises={homeResults}
          visibleCount={visibleCounts.Home}
          onLoadMore={() => loadMore('Home')}
        />
      )}
      {gymResults.length > 0 && (
        <ExerciseGroup
          setting="Gym"
          exercises={gymResults}
          visibleCount={visibleCounts.Gym}
          onLoadMore={() => loadMore('Gym')}
        />
      )}

      <section aria-labelledby="exercise-sources" className="mt-11 border-t border-aqua/15 pt-6">
        <h2 id="exercise-sources" className="text-sm font-bold">Sources</h2>
        <p className="mt-2 text-sm leading-relaxed text-mist">StrengthLog supplies the six gym popularity ranks. GymStreak highlights jumping jacks and knee push-ups in its home workout logs. The ACE library is a reference for exercise categories and equipment.</p>
        <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <li><a className={sourceLink} href={strengthLog}>StrengthLog gym exercise rankings</a></li>
          <li><a className={sourceLink} href={gymStreak}>GymStreak workout log study</a></li>
          <li><a className={sourceLink} href={ace}>ACE exercise library</a></li>
        </ul>
      </section>
    </main>
  )
}

function ExerciseGroup({ setting, exercises, visibleCount, onLoadMore }: {
  setting: Exercise['setting']
  exercises: Exercise[]
  visibleCount: number
  onLoadMore: () => void
}) {
  const headingId = `${setting.toLowerCase()}-exercises`
  const displayed = exercises.slice(0, visibleCount)
  const remaining = exercises.length - displayed.length

  return (
    <section aria-labelledby={headingId} className="mt-8">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id={headingId} className="font-display text-4xl">{setting} exercises</h2>
        <p className="text-sm text-mist">Showing {displayed.length} of {exercises.length}</p>
      </div>
      <ul className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {displayed.map((exercise) => <ExerciseCard key={exercise.name} exercise={exercise} />)}
      </ul>
      {remaining > 0 && (
        <button
          type="button"
          onClick={onLoadMore}
          className="mt-4 min-h-11 rounded-full border border-aqua/30 px-5 text-sm font-bold text-aqua hover:bg-surface"
        >
          Show {Math.min(remaining, pageSize)} more {setting.toLowerCase()} exercises
        </button>
      )}
    </section>
  )
}

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const { name, focus, equipment, difficulty, value, accessibility, pro, con, popularity } = exercise
  const homeHighlight = name === 'Jumping jacks' || name === 'Knee push-up'

  return (
    <li className={`${card} flex flex-col p-5 sm:p-6`}>
      <p className="text-xs font-semibold text-aqua">{focus}</p>
      <h3 className="mt-2 font-display text-3xl leading-none">{name}</h3>
      <p className="mt-2 text-sm text-mist">{equipment}</p>
      <dl className="mt-4 grid grid-cols-3 divide-x divide-aqua/10 rounded-xl border border-aqua/10 bg-night/40">
        {[
          { label: 'Difficulty', score: difficulty },
          { label: 'Training value', score: value },
          { label: 'Accessibility', score: accessibility },
        ].map(({ label, score }) => (
          <div key={label} className="flex min-w-0 flex-col justify-between gap-1.5 px-2 py-2.5 text-center">
            <dt className="text-xs leading-tight text-mist">{label}</dt>
            <dd className="font-mono text-sm font-semibold text-aqua">{score}<span className="text-mist">/5</span></dd>
          </div>
        ))}
      </dl>
      <dl className="mt-4 grid grow content-start gap-2 text-sm leading-relaxed text-mist">
        <div><dt className="inline font-bold text-ice">Pro</dt><dd className="ml-2 inline">{pro}</dd></div>
        <div><dt className="inline font-bold text-ice">Con</dt><dd className="ml-2 inline">{con}</dd></div>
      </dl>
      {popularity && <p className="mt-4 border-t border-aqua/10 pt-3 text-xs text-mist">#{popularity.rank} in StrengthLog · {popularity.share.toFixed(1)}% of logged sets</p>}
      {homeHighlight && <p className="mt-4 border-t border-aqua/10 pt-3 text-xs text-mist">Frequently logged in GymStreak</p>}
    </li>
  )
}
