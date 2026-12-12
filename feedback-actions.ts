'use server'

import { desc } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { db } from '@/lib/db'
import { feedback } from '@/lib/db/schema'

export type FeedbackEntry = {
  id: number
  name: string
  rating: number
  comment: string
  createdAt: string
}

export type FeedbackState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'rating' | 'comment', string>>
  values?: { name: string; rating: string; comment: string }
  entry?: FeedbackEntry
}

const toEntry = (row: typeof feedback.$inferSelect): FeedbackEntry => ({
  id: row.id,
  name: row.name,
  rating: row.rating,
  comment: row.comment,
  createdAt: row.createdAt.toISOString(),
})

export async function getFeedback(): Promise<FeedbackEntry[]> {
  const rows = await db.select().from(feedback).orderBy(desc(feedback.createdAt)).limit(50)
  return rows.map(toEntry)
}

export async function submitFeedback(_prev: FeedbackState, formData: FormData): Promise<FeedbackState> {
  const name = String(formData.get('name') ?? '').trim()
  const ratingRaw = String(formData.get('rating') ?? '')
  const comment = String(formData.get('comment') ?? '').trim()
  const values = { name, rating: ratingRaw, comment }

  const rating = Number(ratingRaw)
  const errors: FeedbackState['errors'] = {}
  if (name.length < 2 || name.length > 60) errors.name = 'Enter a name between 2 and 60 characters.'
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = 'Choose a rating from 1 to 5.'
  if (comment.length < 5 || comment.length > 500) errors.comment = 'Write between 5 and 500 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, values, message: 'Please fix the highlighted fields.' }
  }

  try {
    const [row] = await db.insert(feedback).values({ name, rating, comment }).returning()
    revalidatePath('/')
    return { status: 'success', entry: toEntry(row) }
  } catch (err) {
    console.error('Failed to save feedback', err)
    return { status: 'error', values, message: 'Could not save your feedback. Please try again.' }
  }
}
