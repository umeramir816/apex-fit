import { Suspense } from 'react'
import { connection } from 'next/server'
import { getFeedback } from '@/app/feedback-actions'
import { FeedbackBoard } from './feedback-board'

async function FeedbackData() {
  await connection()
  try {
    const entries = await getFeedback()
    return <FeedbackBoard initialEntries={entries} />
  } catch (err) {
    console.error('Failed to load feedback', err)
    return <FeedbackBoard initialEntries={[]} loadError />
  }
}

export function FeedbackSection() {
  return (
    <section id="feedback" className="scroll-mt-20 border-t border-border px-5 py-16 md:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <div className="flex flex-col gap-3 md:items-center md:text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">User feedback</p>
          <h2 className="font-display text-5xl uppercase leading-none tracking-tight text-balance md:text-6xl">
            Straight from the floor
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Trained with us? Rate your experience and tell the next member what to expect.
          </p>
        </div>
        <Suspense
          fallback={<div className="h-96 animate-pulse rounded-3xl border border-border bg-card" aria-hidden="true" />}
        >
          <FeedbackData />
        </Suspense>
      </div>
    </section>
  )
}
