import Image from 'next/image'
import { ArrowRight, Star } from 'lucide-react'
import { BookTrigger } from './booking-provider'

const DISCIPLINES = ['Strength', 'Hypertrophy', 'Conditioning', 'Mobility', 'Nutrition', 'Recovery', 'HIIT', 'Powerlifting']

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-12 pt-8 md:grid-cols-2 md:pb-20 md:pt-16">
        <div className="flex flex-col gap-6">
          <p
            className="animate-rise inline-flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary"
            style={{ animationDelay: '0ms' }}
          >
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            Personal training, reprogrammed
          </p>
          <h1
            className="animate-rise font-display text-6xl uppercase leading-[0.9] tracking-tight text-balance sm:text-7xl lg:text-8xl"
            style={{ animationDelay: '100ms' }}
          >
            Stop training.
            <br />
            <span className="text-primary">Start peaking.</span>
          </h1>
          <p
            className="animate-rise max-w-md text-lg leading-relaxed text-muted-foreground text-pretty"
            style={{ animationDelay: '200ms' }}
          >
            One-on-one coaching, data-driven programs and nutrition that fits your life. Built by elite coaches. Measured
            every single week.
          </p>
          <div className="animate-rise flex flex-col gap-3 sm:flex-row" style={{ animationDelay: '300ms' }}>
            <BookTrigger className="group flex h-14 items-center justify-center gap-2 rounded-full bg-primary px-8 font-bold uppercase tracking-wide text-primary-foreground transition-transform hover:scale-[1.03] active:scale-95">
              Book a free trial
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </BookTrigger>
            <a
              href="#calculator"
              className="flex h-14 items-center justify-center rounded-full border border-border px-8 font-semibold transition-colors hover:border-foreground"
            >
              Check your BMI
            </a>
          </div>
          <div className="animate-rise flex items-center gap-3 pt-2" style={{ animationDelay: '400ms' }}>
            <div className="flex text-primary" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">4.9/5</span> from 2,300+ members
            </p>
          </div>
        </div>

        <div className="animate-rise relative" style={{ animationDelay: '200ms' }}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/images/hero-athlete.png"
              alt="Athlete lifting a kettlebell in a dark gym lit with lime rim light"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
          </div>
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-border bg-card/80 p-4 backdrop-blur-xl">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">{"Today's session"}</p>
              <p className="font-display text-2xl uppercase">Lower body power</p>
            </div>
            <div className="flex flex-col items-end">
              <p className="font-display text-3xl text-primary">48</p>
              <p className="text-xs text-muted-foreground">min</p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-y border-border bg-primary py-3 text-primary-foreground" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10">
          {[...DISCIPLINES, ...DISCIPLINES].map((d, i) => (
            <span key={i} className="font-display text-2xl uppercase tracking-wide">
              {d} <span className="pl-10">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
