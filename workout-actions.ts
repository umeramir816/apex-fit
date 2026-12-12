'use server'

import { and, desc, eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { workoutLog, type WorkoutRow } from '@/lib/db/schema'

const WORKOUT_TYPES = ['Strength', 'HIIT', 'Cardio', 'Mobility', 'Sport', 'Other'] as const

export type WorkoutState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'date' | 'type' | 'durationMin' | 'calories' | 'notes', string>>
  values?: Record<string, string>
}

async function requireUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

export async function getMyWorkouts(): Promise<WorkoutRow[]> {
  const userId = await requireUserId()
  return db
    .select()
    .from(workoutLog)
    .where(eq(workoutLog.userId, userId))
    .orderBy(desc(workoutLog.date), desc(workoutLog.createdAt))
    .limit(200)
}

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

export async function logWorkout(_prev: WorkoutState, formData: FormData): Promise<WorkoutState> {
  let userId: string
  try {
    userId = await requireUserId()
  } catch {
    return { status: 'error', message: 'Your session expired. Sign in again to save workouts.' }
  }

  const values = {
    date: String(formData.get('date') ?? ''),
    type: String(formData.get('type') ?? ''),
    durationMin: String(formData.get('durationMin') ?? '').trim(),
    calories: String(formData.get('calories') ?? '').trim(),
    notes: String(formData.get('notes') ?? '').trim(),
  }
  const errors: WorkoutState['errors'] = {}

  const parsedDate = DATE_RE.test(values.date) ? new Date(`${values.date}T00:00:00Z`) : null
  const tomorrow = Date.now() + 36 * 60 * 60 * 1000
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.getTime() > tomorrow || parsedDate.getUTCFullYear() < 2000) {
    errors.date = 'Pick a valid date that is not in the future.'
  }
  if (!(WORKOUT_TYPES as readonly string[]).includes(values.type)) errors.type = 'Choose a workout type.'

  const duration = Number(values.durationMin)
  if (!Number.isInteger(duration) || duration < 1 || duration > 600) {
    errors.durationMin = 'Enter minutes between 1 and 600.'
  }

  let calories: number | null = null
  if (values.calories) {
    const c = Number(values.calories)
    if (!Number.isInteger(c) || c < 0 || c > 10000) errors.calories = 'Enter calories between 0 and 10,000.'
    else calories = c
  }
  if (values.notes.length > 300) errors.notes = 'Keep notes under 300 characters.'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, values, message: 'Please fix the highlighted fields.' }
  }

  try {
    await db.insert(workoutLog).values({
      userId,
      date: values.date,
      type: values.type,
      durationMin: duration,
      calories,
      notes: values.notes || null,
    })
    revalidatePath('/progress')
    return { status: 'success', message: 'Workout saved.' }
  } catch (err) {
    console.error('Failed to save workout', err)
    return { status: 'error', values, message: 'Could not save your workout. Please try again.' }
  }
}

export async function deleteWorkout(id: number) {
  const userId = await requireUserId()
  if (!Number.isInteger(id)) return
  await db.delete(workoutLog).where(and(eq(workoutLog.id, id), eq(workoutLog.userId, userId)))
  revalidatePath('/progress')
}
