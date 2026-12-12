import { BodyCalculator } from '@/components/apex/body-calculator'
import { BookingProvider, BookTrigger } from '@/components/apex/booking-provider'
import { FeedbackSection } from '@/components/apex/feedback-section'
import { Hero } from '@/components/apex/hero'
import { Pricing } from '@/components/apex/pricing'
import { SiteHeader } from '@/components/apex/site-header'

export default function Page() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main className="pb-28 md:pb-0">
        <Hero />
        <BodyCalculator />
        <Pricing />
        <FeedbackSection />
        <section className="px-5 pb-16">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 rounded-3xl border border-border bg-card p-8 md:flex-row md:items-center md:justify-between md:p-12">
            <h2 className="font-display text-4xl uppercase leading-none tracking-tight text-balance md:text-5xl">
              Your first session is <span className="text-primary">on us.</span>
            </h2>
            <BookTrigger className="h-14 shrink-0 rounded-full bg-primary px-8 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-105 active:scale-95">
              Book a free trial
            </BookTrigger>
          </div>
        </section>
      </main>
      <footer className="border-t border-border px-5 py-8 pb-32 md:pb-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p className="font-display text-lg uppercase tracking-wide text-foreground">
            Apex<span className="text-primary">Fit</span>
          </p>
          <p>{'© 2026 APEX FIT. Results vary. Consult a physician before starting any program.'}</p>
        </div>
      </footer>
    </BookingProvider>
  )
}
