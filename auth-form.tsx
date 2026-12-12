'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Zap } from 'lucide-react'
import { authClient } from '@/lib/auth-client'

const inputClass =
  'h-12 w-full rounded-2xl border border-border bg-secondary px-4 text-base text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30'
const labelClass = 'text-xs font-semibold uppercase tracking-widest text-muted-foreground'

export function AuthForm({ mode }: { mode: 'sign-in' | 'sign-up' }) {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const isSignUp = mode === 'sign-up'

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const email = String(data.get('email') ?? '').trim()
    const password = String(data.get('password') ?? '')
    const name = String(data.get('name') ?? '').trim()

    setError(null)
    setLoading(true)
    try {
      const { error } = isSignUp
        ? await authClient.signUp.email({ email, password, name })
        : await authClient.signIn.email({ email, password })

      if (error) {
        console.error('Auth failed', error)
        setError(
          error.message ||
            error.statusText ||
            (isSignUp ? 'Could not create your account.' : 'Email or password is incorrect.'),
        )
        return
      }
    } catch (err) {
      console.error('Auth request failed', err)
      setError(err instanceof Error ? err.message : 'Network error. Please try again.')
      return
    } finally {
      setLoading(false)
    }
    router.push('/progress')
    router.refresh()
  }

  return (
    <main className="flex min-h-svh items-center justify-center px-5 py-12">
      <div className="flex w-full max-w-sm flex-col gap-8">
        <Link href="/" className="flex items-center gap-2 self-center" aria-label="APEX FIT home">
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Zap className="size-4" strokeWidth={3} aria-hidden="true" />
          </span>
          <span className="font-display text-2xl uppercase tracking-wide">
            Apex<span className="text-primary">Fit</span>
          </span>
        </Link>

        <div className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 md:p-8">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-4xl uppercase leading-none tracking-tight">
              {isSignUp ? 'Join the crew' : 'Welcome back'}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {isSignUp ? 'Create your member account to track every session.' : 'Sign in to log today\u2019s workout.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {isSignUp && (
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className={labelClass}>
                  Name
                </label>
                <input id="name" name="name" required minLength={2} maxLength={60} autoComplete="name" className={inputClass} />
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className={labelClass}>
                Email
              </label>
              <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className={labelClass}>
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                minLength={8}
                autoComplete={isSignUp ? 'new-password' : 'current-password'}
                className={inputClass}
              />
              {isSignUp && <p className="text-xs text-muted-foreground">At least 8 characters.</p>}
            </div>

            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 h-14 rounded-full bg-primary font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
            >
              {loading ? 'Please wait…' : isSignUp ? 'Create account' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          {isSignUp ? 'Already a member? ' : 'New to APEX FIT? '}
          <Link href={isSignUp ? '/sign-in' : '/sign-up'} className="font-semibold text-primary hover:underline">
            {isSignUp ? 'Sign in' : 'Create an account'}
          </Link>
        </p>
      </div>
    </main>
  )
}
