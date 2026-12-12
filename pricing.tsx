import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { BookTrigger } from './booking-provider'

const PLANS = [
  {
    name: 'Core',
    price: 49,
    tagline: 'Train on your own, with a plan.',
    features: ['Full gym access, 6am–11pm', 'Personalized app program', 'Monthly body scan', 'Group classes (4/mo)'],
  },
  {
    name: 'Pro',
    price: 129,
    tagline: 'A coach in your corner every week.',
    featured: true,
    features: [
      '24/7 gym access',
      '2 personal training sessions / mo',
      'Unlimited group classes',
      'Custom nutrition plan',
      'Weekly check-ins in-app',
    ],
  },
  {
    name: 'Elite',
    price: 249,
    tagline: 'Full-service performance coaching.',
    features: [
      'Everything in Pro',
      '8 personal training sessions / mo',
      'Recovery suite: sauna & cold plunge',
      'Quarterly bloodwork review',
      'Direct coach messaging',
    ],
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-border px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 md:items-center md:text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Membership</p>
          <h2 className="font-display text-5xl uppercase leading-none tracking-tight text-balance md:text-6xl">
            Pick your intensity
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Monthly plans. No joining fee, no lock-in contracts. Every plan starts with a free trial session.
          </p>
        </div>

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                'relative flex w-[85%] shrink-0 snap-center flex-col gap-6 rounded-3xl border p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-8 md:w-auto',
                plan.featured
                  ? 'border-primary bg-card shadow-[0_0_60px_-20px] shadow-primary/50'
                  : 'border-border bg-card',
              )}
            >
              {plan.featured ? (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-foreground">
                  Most popular
                </span>
              ) : null}
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-3xl uppercase tracking-wide">{plan.name}</h3>
                <p className="text-sm text-muted-foreground">{plan.tagline}</p>
              </div>
              <p className="flex items-baseline gap-1">
                <span className="font-display text-6xl leading-none">${plan.price}</span>
                <span className="text-sm text-muted-foreground">/ month</span>
              </p>
              <ul className="flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <BookTrigger
                plan={plan.name}
                className={cn(
                  'h-12 rounded-full font-bold uppercase tracking-wide transition-transform active:scale-95',
                  plan.featured
                    ? 'bg-primary text-primary-foreground hover:scale-[1.02]'
                    : 'border border-border bg-secondary text-foreground hover:border-primary',
                )}
              >
                Start free trial
              </BookTrigger>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
