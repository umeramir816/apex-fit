'use client'

import { useActionState, useState } from 'react'
import { Loader2, Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { submitFeedback, type FeedbackEntry, type FeedbackState } from '@/app/feedback-actions'

const inputClass =
  'w-full rounded-xl border border-input bg-secondary px-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 aria-invalid:border-destructive'

const RATING_LABELS = ['Poor', 'Fair', 'Good', 'Great', 'Elite']

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn('flex gap-0.5', className)} role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          aria-hidden="true"
          className={cn('size-4', n <= value ? 'fill-primary text-primary' : 'text-border')}
        />
      ))}
    </span>
  )
}

function timeAgo(iso: string) {
  const s = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 1000))
  if (s < 60) return 'Just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m}m ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.round(h / 24)
  if (d < 30) return `${d}d ago`
  return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}

export function FeedbackBoard({
  initialEntries,
  loadError = false,
}: {
  initialEntries: FeedbackEntry[]
  loadError?: boolean
}) {
  const [entries, setEntries] = useState(initialEntries)
  const [formKey, setFormKey] = useState(0)

  const [state, formAction, pending] = useActionState(
    async (prev: FeedbackState, formData: FormData) => {
      const result = await submitFeedback(prev, formData)
      if (result.status === 'success' && result.entry) {
        const entry = result.entry
        setEntries((list) => [entry, ...list.filter((e) => e.id !== entry.id)])
        setFormKey((k) => k + 1)
      }
      return result
    },
    { status: 'idle' } as FeedbackState,
  )

  const average = entries.length ? entries.reduce((sum, e) => sum + e.rating, 0) / entries.length : 0

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <FeedbackForm key={formKey} state={state} formAction={formAction} pending={pending} />

      <div className="flex flex-col gap-4 lg:col-span-3">
        <div className="flex items-end justify-between gap-4 border-b border-border pb-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Latest reviews</p>
            <p className="text-sm text-muted-foreground">
              {entries.length} {entries.length === 1 ? 'review' : 'reviews'}
            </p>
          </div>
          {entries.length > 0 ? (
            <div className="flex items-center gap-3">
              <span className="font-display text-4xl leading-none">{average.toFixed(1)}</span>
              <Stars value={Math.round(average)} />
            </div>
          ) : null}
        </div>

        {loadError ? (
          <p className="rounded-2xl border border-border bg-card p-6 text-sm text-destructive" role="alert">
            {"We couldn't load reviews right now. Please refresh the page."}
          </p>
        ) : entries.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-border p-10 text-center">
            <p className="font-display text-2xl uppercase">No reviews yet</p>
            <p className="text-sm leading-relaxed text-muted-foreground">Be the first to share how training went.</p>
          </div>
        ) : (
          <ul className="flex max-h-[34rem] flex-col gap-3 overflow-y-auto pr-1" aria-live="polite">
            {entries.map((entry) => (
              <li key={entry.id} className="animate-rise rounded-2xl border border-border bg-card p-5">
                <article className="flex flex-col gap-3">
                  <header className="flex items-center gap-3">
                    <span
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/15 font-display text-lg uppercase text-primary"
                      aria-hidden="true"
                    >
                      {entry.name.charAt(0)}
                    </span>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <h3 className="truncate font-semibold">{entry.name}</h3>
                      <time dateTime={entry.createdAt} className="text-xs text-muted-foreground">
                        {timeAgo(entry.createdAt)}
                      </time>
                    </div>
                    <Stars value={entry.rating} />
                  </header>
                  <p className="whitespace-pre-line break-words leading-relaxed text-muted-foreground">
                    {entry.comment}
                  </p>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function FeedbackForm({
  state,
  formAction,
  pending,
}: {
  state: FeedbackState
  formAction: (formData: FormData) => void
  pending: boolean
}) {
  const v = state.status === 'error' ? state.values : undefined
  const [rating, setRating] = useState(v?.rating ? Number(v.rating) : 0)
  const [hover, setHover] = useState(0)
  const shown = hover || rating

  return (
    <form
      action={formAction}
      noValidate
      className="flex h-fit flex-col gap-5 rounded-3xl border border-border bg-card p-6 sm:p-8 lg:col-span-2"
    >
      <h3 className="font-display text-3xl uppercase leading-none">Leave a review</h3>

      <div className="flex flex-col gap-2">
        <label htmlFor="fb-name" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Name
        </label>
        <input
          id="fb-name"
          name="name"
          defaultValue={v?.name}
          autoComplete="name"
          maxLength={60}
          required
          placeholder="Alex M."
          className={cn(inputClass, 'h-12')}
          aria-invalid={!!state.errors?.name}
          aria-describedby={state.errors?.name ? 'fb-name-error' : undefined}
        />
        {state.errors?.name ? (
          <p id="fb-name-error" className="text-sm text-destructive">
            {state.errors.name}
          </p>
        ) : null}
      </div>

      <fieldset className="flex flex-col gap-2" aria-describedby={state.errors?.rating ? 'fb-rating-error' : undefined}>
        <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Rating</legend>
        <div className="flex items-center gap-3">
          <div className="flex gap-1" onMouseLeave={() => setHover(0)}>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n} className="cursor-pointer" onMouseEnter={() => setHover(n)}>
                <input
                  type="radio"
                  name="rating"
                  value={n}
                  checked={rating === n}
                  onChange={() => setRating(n)}
                  className="peer sr-only"
                />
                <span className="sr-only">
                  {n} {n === 1 ? 'star' : 'stars'}
                </span>
                <Star
                  aria-hidden="true"
                  className={cn(
                    'size-9 rounded-md transition-transform duration-150 peer-focus-visible:ring-2 peer-focus-visible:ring-primary',
                    n <= shown ? 'scale-110 fill-primary text-primary' : 'text-border hover:text-muted-foreground',
                  )}
                />
              </label>
            ))}
          </div>
          <span className="text-sm font-semibold text-primary" aria-hidden="true">
            {shown ? RATING_LABELS[shown - 1] : ''}
          </span>
        </div>
        {state.errors?.rating ? (
          <p id="fb-rating-error" className="text-sm text-destructive">
            {state.errors.rating}
          </p>
        ) : null}
      </fieldset>

      <div className="flex flex-col gap-2">
        <label htmlFor="fb-comment" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Comment
        </label>
        <textarea
          id="fb-comment"
          name="comment"
          defaultValue={v?.comment}
          rows={4}
          maxLength={500}
          required
          placeholder="How were the coaches, the programming, the vibe?"
          className={cn(inputClass, 'resize-none py-3 leading-relaxed')}
          aria-invalid={!!state.errors?.comment}
          aria-describedby={state.errors?.comment ? 'fb-comment-error' : undefined}
        />
        {state.errors?.comment ? (
          <p id="fb-comment-error" className="text-sm text-destructive">
            {state.errors.comment}
          </p>
        ) : null}
      </div>

      {state.status === 'error' && state.message ? (
        <p className="text-sm text-destructive" role="alert">
          {state.message}
        </p>
      ) : null}
      {state.status === 'success' ? (
        <p className="text-sm font-medium text-primary" role="status">
          Thanks! Your review is live.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="flex h-14 items-center justify-center gap-2 rounded-full bg-primary text-base font-bold uppercase tracking-wide text-primary-foreground transition-transform active:scale-[0.98] disabled:opacity-70"
      >
        {pending ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
        {pending ? 'Submitting…' : 'Submit'}
      </button>
    </form>
  )
}
