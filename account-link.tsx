'use client'

import Link from 'next/link'
import { UserRound } from 'lucide-react'
import { useSession } from '@/lib/auth-client'

export function AccountLink({ variant }: { variant: 'desktop' | 'mobile' }) {
  const { data } = useSession()
  const signedIn = !!data?.user
  const href = signedIn ? '/progress' : '/sign-in'
  const label = signedIn ? 'Progress' : 'Sign in'

  if (variant === 'mobile') {
    return (
      <Link
        href={href}
        className="flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors active:bg-secondary"
      >
        <UserRound className="size-5" aria-hidden="true" />
        {signedIn ? 'Me' : label}
      </Link>
    )
  }

  return (
    <Link href={href} className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground">
      {label}
    </Link>
  )
}
