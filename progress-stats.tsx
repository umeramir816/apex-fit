import type { WorkoutRow } from '@/lib/db/schema'

function isoDay(d: Date) {
  return d.toISOString().slice(0, 10)
}

function computeStats(workouts: WorkoutRow[]) {
  const days = new Set(workouts.map((w) => w.date))
  const today = new Date()
  const cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()))
  if (!days.has(isoDay(cursor))) cursor.setUTCDate(cursor.getUTCDate() - 1)
  let streak = 0
  while (days.has(isoDay(cursor))) {
    streak++
    cursor.setUTCDate(cursor.getUTCDate() - 1)
  }

  const weekAgo = new Date(today)
  weekAgo.setUTCDate(weekAgo.getUTCDate() - 6)
  const weekStart = isoDay(weekAgo)
  const thisWeek = workouts.filter((w) => w.date >= weekStart)

  return {
    streak,
    weekSessions: thisWeek.length,
    weekMinutes: thisWeek.reduce((sum, w) => sum + w.durationMin, 0),
    total: workouts.length,
  }
}

export function ProgressStats({ workouts }: { workouts: WorkoutRow[] }) {
  const s = computeStats(workouts)
  const items = [
    { label: 'Day streak', value: s.streak },
    { label: 'Sessions, 7 days', value: s.weekSessions },
    { label: 'Minutes, 7 days', value: s.weekMinutes },
    { label: 'All-time sessions', value: s.total },
  ]

  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={
            i === 0
              ? 'flex flex-col gap-1 rounded-3xl bg-primary p-5 text-primary-foreground'
              : 'flex flex-col gap-1 rounded-3xl border border-border bg-card p-5'
          }
        >
          <dt className={i === 0 ? 'text-xs font-semibold uppercase tracking-widest' : 'text-xs font-semibold uppercase tracking-widest text-muted-foreground'}>
            {item.label}
          </dt>
          <dd className="font-display text-5xl leading-none">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
