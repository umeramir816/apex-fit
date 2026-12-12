import { Trash2 } from 'lucide-react'
import { deleteWorkout } from '@/app/workout-actions'
import type { WorkoutRow } from '@/lib/db/schema'

function formatDay(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export function WorkoutList({ workouts }: { workouts: WorkoutRow[] }) {
  return (
    <section aria-labelledby="history-title" className="flex flex-col gap-4">
      <h2 id="history-title" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        History
      </h2>
      {workouts.length === 0 ? (
        <div className="flex flex-col gap-2 rounded-3xl border border-dashed border-border p-8 text-center">
          <p className="font-display text-2xl uppercase">No sessions yet</p>
          <p className="text-sm leading-relaxed text-muted-foreground">Log your first workout and your streak starts today.</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {workouts.map((w) => (
            <li key={w.id} className="flex items-start gap-4 rounded-3xl border border-border bg-card p-5">
              <div className="flex w-16 shrink-0 flex-col items-center rounded-2xl bg-secondary py-2">
                <span className="font-display text-3xl leading-none text-primary">{w.durationMin}</span>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">min</span>
              </div>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className="font-semibold">{w.type}</p>
                  <p className="text-sm text-muted-foreground">{formatDay(w.date)}</p>
                  {w.calories != null && <p className="text-sm text-muted-foreground">{w.calories} kcal</p>}
                </div>
                {w.notes && <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{w.notes}</p>}
              </div>
              <form action={deleteWorkout.bind(null, w.id)}>
                <button
                  type="submit"
                  className="flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-destructive"
                  aria-label={`Delete ${w.type} workout on ${formatDay(w.date)}`}
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
