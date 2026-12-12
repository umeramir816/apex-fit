'use server'

export type BookingState = {
  status: 'idle' | 'success' | 'error'
  message?: string
  errors?: Partial<Record<'name' | 'email' | 'phone' | 'date' | 'goal', string>>
  firstName?: string
  values?: Record<'name' | 'email' | 'phone' | 'date' | 'goal' | 'plan', string>
}

const PLANS = ['Not sure yet', 'Core', 'Pro', 'Elite']
const GOALS = ['Lose fat', 'Build muscle', 'Get stronger', 'Improve endurance', 'General fitness']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function bookTrial(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const name = String(formData.get('name') ?? '').trim()
  const email = String(formData.get('email') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()
  const date = String(formData.get('date') ?? '').trim()
  const goal = String(formData.get('goal') ?? '')
  const plan = String(formData.get('plan') ?? '')

  const values = { name, email, phone, date, goal, plan }
  const errors: BookingState['errors'] = {}
  if (name.length < 2 || name.length > 80) errors.name = 'Enter your full name.'
  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = 'Enter a valid email address.'
  if (phone && !/^[+\d\s().-]{7,20}$/.test(phone)) errors.phone = 'Enter a valid phone number.'
  if (!GOALS.includes(goal)) errors.goal = 'Pick your main goal.'

  const parsed = new Date(`${date}T00:00:00`)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const maxDate = new Date(today)
  maxDate.setDate(maxDate.getDate() + 60)
  if (!date || Number.isNaN(parsed.getTime()) || parsed < today || parsed > maxDate) {
    errors.date = 'Choose a date within the next 60 days.'
  }

  if (!PLANS.includes(plan)) {
    return { status: 'error', message: 'Unknown membership selected.', values }
  }

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, message: 'Please fix the highlighted fields.', values }
  }

  return { status: 'success', firstName: name.split(' ')[0] }
}
