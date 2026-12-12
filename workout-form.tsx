'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { logWorkout, type WorkoutState } from '@/app/workout-actions'
import { cn } from '@/lib/utils'

const TYPES = ['Strength', 'HIIT', 'Cardio', 'Mobility', 'Sport', 'Other']

const inputClass =
  'h-12 w-full rounded-2xl border bg-secondary px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'
const labelClass = 'text-xs font-semibold uppercase tracking-widest text-muted-foreground'

function localToday() {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

export function WorkoutForm() {
  const [state, action, pending] = useActionState<WorkoutState, FormData>(logWorkout, { status: 'idle' })
  const [formKey, setFormKey] = useState(0)
  const lastState = useRef(state)

  useEffect(() => {
    if (state !== lastState.current && state.status === 'success') setFormKey((k) => k + 1)
    lastState.current = state
  }, [state])

  const v = state.status === 'error' ? state.values : undefined
  const err = state.errors ?? {}

  return (
    <form
      key={formKey}
      action={action}
      className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-6 md:p-8"
      noValidate
    >
      <h2 className="font-display text-3xl uppercase leading-none tracking-tight">Log a workout</h2>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="w-date" className={labelClass}>
            Date
          </label>
          <input
            id="w-date"
            name="date"
            type="date"
            defaultValue={v?.date ?? localToday()}
            className={cn(inputClass, err.date ? 'border-destructive' : 'border-border')}
            aria-invalid={!!err.date}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="w-duration" className={labelClass}>
            Minutes
          </label>
          <input
            id="w-duration"
            name="durationMin"
            type="number"
            inputMode="numeric"
            min={1}
            max={600}
            placeholder="45"
            defaultValue={v?.durationMin}
            className={cn(inputClass, err.durationMin ? 'border-destructive' : 'border-border')}
            aria-invalid={!!err.durationMin}
          />
        </div>
      </div>
      {(err.date || err.durationMin) && (
        <p className="-mt-3 text-sm text-destructive">{err.date ?? err.durationMin}</p>
      )}

      <fieldset className="flex flex-col gap-2">
        <legend className={cn(labelClass, 'mb-2')}>Type</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={t}
                defaultChecked={v ? v.type === t : i === 0}
                className="peer sr-only"
              />
              <span className="flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-primary/50">
                {t}
              </span>
            </label>
          ))}
        </div>
        {err.type && <p className="text-sm text-destructive">{err.type}</p>}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="w-calories" className={labelClass}>
          Calories (optional)
        </label>
        <input
          id="w-calories"
          name="calories"
          type="number"
          inputMode="numeric"
          min={0}
          placeholder="320"
          defaultValue={v?.calories}
          className={cn(inputClass, err.calories ? 'border-destructive' : 'border-border')}
          aria-invalid={!!err.calories}
        />
        {err.calories && <p className="text-sm text-destructive">{err.calories}</p>}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="w-notes" className={labelClass}>
          Notes (optional)
        </label>
        <textarea
          id="w-notes"
          name="notes"
          rows={3}
          maxLength={300}
          placeholder="Squat 5x5 @ 100kg, felt strong"
          defaultValue={v?.notes}
          className={cn(
            'w-full resize-none rounded-2xl border bg-secondary px-4 py-3 text-base leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30',
            err.notes ? 'border-destructive' : 'border-border',
          )}
        />
        {err.notes && <p className="text-sm text-destructive">{err.notes}</p>}
      </div>

      <p
        aria-live="polite"
        className={cn('min-h-5 text-sm', state.status === 'success' ? 'text-primary' : 'text-destructive')}
      >
        {state.message}
      </p>

      <button
        type="submit"
        disabled={pending}
        className="h-14 rounded-full bg-primary font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
      >
        {pending ? 'Saving…' : 'Save workout'}
      </button>
    </form>
  )
}
