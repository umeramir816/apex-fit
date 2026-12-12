import { Calculator, CreditCard, Home, Zap } from 'lucide-react'
import { AccountLink } from './account-link'
import { BookTrigger } from './booking-provider'

const NAV = [
  { href: '#top', label: 'Home', icon: Home },
  { href: '#calculator', label: 'Calculator', icon: Calculator },
  { href: '#pricing', label: 'Plans', icon: CreditCard },
]

export function SiteHeader() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <a href="#top" className="flex items-center gap-2" aria-label="APEX FIT home">
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Zap className="size-4" strokeWidth={3} aria-hidden="true" />
            </span>
            <span className="font-display text-2xl uppercase tracking-wide">
              Apex<span className="text-primary">Fit</span>
            </span>
          </a>
          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
            <AccountLink variant="desktop" />
          </nav>
          <BookTrigger className="h-10 rounded-full bg-primary px-5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105 active:scale-95">
            Free trial
          </BookTrigger>
        </div>
      </header>

      <nav
        aria-label="Mobile"
        className="fixed inset-x-3 bottom-3 z-40 flex items-center justify-between rounded-2xl border border-border bg-card/90 px-2 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl md:hidden"
      >
        {NAV.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="flex flex-1 flex-col items-center gap-1 rounded-xl py-1.5 text-[11px] font-semibold text-muted-foreground transition-colors active:bg-secondary"
          >
            <item.icon className="size-5" aria-hidden="true" />
            {item.label}
          </a>
        ))}
        <AccountLink variant="mobile" />
        <BookTrigger className="flex flex-1 flex-col items-center gap-1 rounded-xl bg-primary py-1.5 text-[11px] font-bold text-primary-foreground active:scale-95">
          <Zap className="size-5" aria-hidden="true" />
          Book
        </BookTrigger>
      </nav>
    </>
  )
}
