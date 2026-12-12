'use client'

import { useActionState } from 'react'
import { CheckCircle2, Loader2, X } from 'lucide-react'
import { bookTrial, type BookingState } from '@/app/actions'

const GOALS = ['Lose fat', 'Build muscle', 'Get stronger', 'Improve endurance', 'General fitness']
const PLANS = ['Not sure yet', 'Core', 'Pro', 'Elite']

const initialState: BookingState = { status: 'idle' }

function todayISO(offsetDays = 0) {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

function Field({
  label,
  error,
  children,
  id,
}: {
  label: string
  error?: string
  id: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const inputClass =
  'h-12 w-full rounded-xl border border-input bg-secondary px-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-invalid:border-destructive'

const close = (e: React.MouseEvent<HTMLElement>) => {
  e.currentTarget.closest('dialog')?.close()
}

export function BookingDialog({
  ref,
  defaultPlan,
  sessionKey,
}: {
  ref: React.Ref<HTMLDialogElement>
  defaultPlan: string
  sessionKey: number
}) {
  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-title"
      className="booking-dialog m-0 mt-auto w-full max-w-none rounded-t-3xl border border-border bg-card p-0 text-card-foreground sm:m-auto sm:max-w-lg sm:rounded-3xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close()
      }}
    >
      <BookingContent key={sessionKey} defaultPlan={defaultPlan} />
    </dialog>
  )
}

function BookingContent({ defaultPlan }: { defaultPlan: string }) {
  const [state, formAction, pending] = useActionState(bookTrial, initialState)
  const v = state.values

  return (
      <div className="max-h-[90dvh] overflow-y-auto px-6 pb-8 pt-4 sm:p-8">
        <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-border sm:hidden" aria-hidden="true" />
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Free 60-min session</p>
            <h2 id="booking-title" className="font-display text-4xl uppercase leading-none tracking-tight">
              Book your free trial
            </h2>
          </div>
          <button
            type="button"
            onClick={close}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            aria-label="Close booking form"
          >
            <X className="size-5" />
          </button>
        </div>

        {state.status === 'success' ? (
          <div className="flex flex-col items-center gap-4 py-10 text-center animate-rise" role="status">
            <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <CheckCircle2 className="size-8" />
            </div>
            <h3 className="font-display text-3xl uppercase">{"You're in"}, {state.firstName}.</h3>
            <p className="max-w-xs leading-relaxed text-muted-foreground">
              A coach will reach out within 24 hours to confirm your session time. Bring water and a towel.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-2 h-12 rounded-full bg-primary px-8 font-bold text-primary-foreground transition-transform active:scale-95"
            >
              Done
            </button>
          </div>
        ) : (
          <form key={JSON.stringify(v ?? {})} action={formAction} className="mt-6 flex flex-col gap-5" noValidate>
            <Field id="name" label="Full name" error={state.errors?.name}>
              <input
                id="name"
                name="name"
                defaultValue={v?.name}
                autoComplete="name"
                required
                maxLength={80}
                placeholder="Jordan Reyes"
                className={inputClass}
                aria-invalid={!!state.errors?.name}
                aria-describedby={state.errors?.name ? 'name-error' : undefined}
              />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="email" label="Email" error={state.errors?.email}>
                <input
                  id="email"
                  name="email"
                  defaultValue={v?.email}
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={120}
                  placeholder="you@email.com"
                  className={inputClass}
                  aria-invalid={!!state.errors?.email}
                  aria-describedby={state.errors?.email ? 'email-error' : undefined}
                />
              </Field>
              <Field id="phone" label="Phone (optional)" error={state.errors?.phone}>
                <input
                  id="phone"
                  name="phone"
                  defaultValue={v?.phone}
                  type="tel"
                  autoComplete="tel"
                  maxLength={20}
                  placeholder="+1 555 010 2030"
                  className={inputClass}
                  aria-invalid={!!state.errors?.phone}
                  aria-describedby={state.errors?.phone ? 'phone-error' : undefined}
                />
              </Field>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="date" label="Preferred date" error={state.errors?.date}>
                <input
                  id="date"
                  name="date"
                  defaultValue={v?.date}
                  type="date"
                  required
                  min={todayISO()}
                  max={todayISO(60)}
                  className={`${inputClass} [color-scheme:dark]`}
                  aria-invalid={!!state.errors?.date}
                  aria-describedby={state.errors?.date ? 'date-error' : undefined}
                />
              </Field>
              <Field id="plan" label="Interested in">
                <select id="plan" name="plan" defaultValue={v?.plan ?? defaultPlan} className={inputClass}>
                  {PLANS.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Main goal
              </legend>
              <div className="flex flex-wrap gap-2">
                {GOALS.map((g, i) => (
                  <label key={g} className="cursor-pointer">
                    <input
                      type="radio"
                      name="goal"
                      value={g}
                      defaultChecked={v?.goal ? v.goal === g : i === 0}
                      className="peer sr-only"
                    />
                    <span className="inline-flex h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-muted-foreground transition-colors peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                      {g}
                    </span>
                  </label>
                ))}
              </div>
              {state.errors?.goal ? <p className="text-sm text-destructive">{state.errors.goal}</p> : null}
            </fieldset>

            {state.status === 'error' && state.message ? (
              <p className="text-sm text-destructive" role="alert">
                {state.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="mt-2 flex h-14 items-center justify-center gap-2 rounded-full bg-primary text-base font-bold uppercase tracking-wide text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-70"
            >
              {pending ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
              {pending ? 'Booking…' : 'Claim my free session'}
            </button>
            <p className="text-center text-xs text-muted-foreground">No card required. Cancel anytime.</p>
          </form>
        )}
      </div>
  )
}
