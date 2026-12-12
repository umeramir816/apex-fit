'use client'

import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { BookingDialog } from './booking-dialog'

type BookingContextValue = {
  openBooking: (plan?: string) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider')
  return ctx
}

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [plan, setPlan] = useState('Not sure yet')
  const [sessionKey, setSessionKey] = useState(0)

  const openBooking = useCallback((selectedPlan?: string) => {
    setPlan(selectedPlan ?? 'Not sure yet')
    setSessionKey((k) => k + 1)
    dialogRef.current?.showModal()
  }, [])

  return (
    <BookingContext.Provider value={{ openBooking }}>
      {children}
      <BookingDialog ref={dialogRef} sessionKey={sessionKey} defaultPlan={plan} />
    </BookingContext.Provider>
  )
}

export function BookTrigger({
  plan,
  className,
  children,
}: {
  plan?: string
  className?: string
  children: React.ReactNode
}) {
  const { openBooking } = useBooking()
  return (
    <button type="button" onClick={() => openBooking(plan)} className={className}>
      {children}
    </button>
  )
}
