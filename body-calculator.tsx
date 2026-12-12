'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

type Units = 'metric' | 'imperial'
type Sex = 'male' | 'female'

const ACTIVITY = [
  { value: 1.2, label: 'Sedentary', hint: 'Desk job, little exercise' },
  { value: 1.375, label: 'Light', hint: '1–3 workouts / week' },
  { value: 1.55, label: 'Moderate', hint: '3–5 workouts / week' },
  { value: 1.725, label: 'Very active', hint: '6–7 workouts / week' },
]

const BMI_BANDS = [
  { max: 18.5, label: 'Underweight', tone: 'text-muted-foreground' },
  { max: 25, label: 'Healthy', tone: 'text-primary' },
  { max: 30, label: 'Overweight', tone: 'text-destructive/80' },
  { max: Infinity, label: 'Obese', tone: 'text-destructive' },
]

function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
}: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: string }[]
  label: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-full bg-secondary p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={cn(
            'flex-1 rounded-full px-4 py-2 text-sm font-semibold transition-all',
            value === o.value ? 'bg-primary text-primary-foreground shadow' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function NumberField({
  id,
  label,
  unit,
  value,
  onChange,
  min,
  max,
}: {
  id: string
  label: string
  unit: string
  value: string
  onChange: (v: string) => void
  min: number
  max: number
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <div className="flex h-14 items-center rounded-2xl border border-input bg-secondary px-4 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30">
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent font-display text-2xl tracking-wide text-foreground focus:outline-none"
        />
        <span className="text-sm font-semibold text-muted-foreground">{unit}</span>
      </div>
    </div>
  )
}

export function BodyCalculator() {
  const [units, setUnits] = useState<Units>('metric')
  const [sex, setSex] = useState<Sex>('male')
  const [age, setAge] = useState('28')
  const [weight, setWeight] = useState('78')
  const [height, setHeight] = useState('178')
  const [feet, setFeet] = useState('5')
  const [inches, setInches] = useState('10')
  const [activity, setActivity] = useState(1.55)

  const switchUnits = (next: Units) => {
    if (next === units) return
    const w = parseFloat(weight)
    if (next === 'imperial') {
      if (w) setWeight(String(Math.round(w * 2.20462)))
      const cm = parseFloat(height)
      if (cm) {
        const totalIn = cm / 2.54
        setFeet(String(Math.floor(totalIn / 12)))
        setInches(String(Math.round(totalIn % 12)))
      }
    } else {
      if (w) setWeight(String(Math.round(w / 2.20462)))
      const totalIn = (parseFloat(feet) || 0) * 12 + (parseFloat(inches) || 0)
      if (totalIn) setHeight(String(Math.round(totalIn * 2.54)))
    }
    setUnits(next)
  }

  const kg = units === 'metric' ? parseFloat(weight) : parseFloat(weight) / 2.20462
  const cm =
    units === 'metric' ? parseFloat(height) : ((parseFloat(feet) || 0) * 12 + (parseFloat(inches) || 0)) * 2.54
  const years = parseFloat(age)

  const valid = kg > 20 && kg < 350 && cm > 100 && cm < 250 && years >= 14 && years <= 100

  const bmi = valid ? kg / (cm / 100) ** 2 : null
  const band = bmi ? BMI_BANDS.find((b) => bmi < b.max)! : null
  const bmr = valid ? 10 * kg + 6.25 * cm - 5 * years + (sex === 'male' ? 5 : -161) : null
  const tdee = bmr ? Math.round(bmr * activity) : null
  const gaugePct = bmi ? Math.min(100, Math.max(0, ((bmi - 15) / (40 - 15)) * 100)) : 0

  const targets = tdee
    ? [
        { label: 'Lose fat', kcal: tdee - 500, note: '≈ 0.5 kg / week' },
        { label: 'Maintain', kcal: tdee, note: 'Hold current weight' },
        { label: 'Build muscle', kcal: tdee + 300, note: 'Lean surplus' },
      ]
    : []

  return (
    <section id="calculator" className="scroll-mt-20 px-5 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Know your numbers</p>
          <h2 className="font-display text-5xl uppercase leading-none tracking-tight text-balance md:text-6xl">
            BMI &amp; calorie calculator
          </h2>
          <p className="max-w-lg leading-relaxed text-muted-foreground">
            Results update instantly as you type. Uses the Mifflin-St Jeor equation, the standard our coaches start from.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-5">
          <div className="flex flex-col gap-5 rounded-3xl border border-border bg-card p-5 sm:p-7 lg:col-span-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Segmented
                label="Units"
                value={units}
                onChange={switchUnits}
                options={[
                  { value: 'metric', label: 'Metric' },
                  { value: 'imperial', label: 'Imperial' },
                ]}
              />
              <Segmented
                label="Sex"
                value={sex}
                onChange={setSex}
                options={[
                  { value: 'male', label: 'Male' },
                  { value: 'female', label: 'Female' },
                ]}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <NumberField
                id="weight"
                label="Weight"
                unit={units === 'metric' ? 'kg' : 'lb'}
                value={weight}
                onChange={setWeight}
                min={20}
                max={700}
              />
              <NumberField id="age" label="Age" unit="yrs" value={age} onChange={setAge} min={14} max={100} />
              {units === 'metric' ? (
                <div className="col-span-2">
                  <NumberField
                    id="height"
                    label="Height"
                    unit="cm"
                    value={height}
                    onChange={setHeight}
                    min={100}
                    max={250}
                  />
                </div>
              ) : (
                <>
                  <NumberField id="feet" label="Height" unit="ft" value={feet} onChange={setFeet} min={3} max={8} />
                  <NumberField
                    id="inches"
                    label="&nbsp;"
                    unit="in"
                    value={inches}
                    onChange={setInches}
                    min={0}
                    max={11}
                  />
                </>
              )}
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Activity level
              </legend>
              <div className="grid grid-cols-2 gap-2">
                {ACTIVITY.map((a) => (
                  <button
                    key={a.value}
                    type="button"
                    aria-pressed={activity === a.value}
                    onClick={() => setActivity(a.value)}
                    className={cn(
                      'flex flex-col items-start gap-0.5 rounded-2xl border p-3 text-left transition-all',
                      activity === a.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border bg-secondary hover:border-muted-foreground',
                    )}
                  >
                    <span className={cn('text-sm font-bold', activity === a.value && 'text-primary')}>{a.label}</span>
                    <span className="text-xs text-muted-foreground">{a.hint}</span>
                  </button>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2" aria-live="polite">
            <div className="flex flex-col gap-4 rounded-3xl border border-border bg-card p-5 sm:p-7">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Your BMI</p>
                  <p className="font-display text-7xl leading-none text-foreground">{bmi ? bmi.toFixed(1) : '--'}</p>
                </div>
                <p className={cn('pb-2 text-lg font-bold', band?.tone ?? 'text-muted-foreground')}>
                  {band?.label ?? 'Enter details'}
                </p>
              </div>
              <div className="relative pt-3">
                <div className="flex h-2 gap-1 overflow-hidden rounded-full">
                  <div className="h-full w-[14%] bg-muted-foreground/50" />
                  <div className="h-full w-[26%] bg-primary" />
                  <div className="h-full w-[20%] bg-destructive/50" />
                  <div className="h-full flex-1 bg-destructive" />
                </div>
                <div
                  className="absolute top-0 size-5 -translate-x-1/2 rounded-full border-4 border-card bg-foreground shadow-lg transition-[left] duration-500 ease-out"
                  style={{ left: `${gaugePct}%`, opacity: bmi ? 1 : 0 }}
                  aria-hidden="true"
                />
                <div className="mt-2 flex justify-between text-[11px] text-muted-foreground">
                  <span>15</span>
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                  <span>40</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-3xl bg-primary p-5 text-primary-foreground sm:p-7">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest opacity-70">Daily burn (TDEE)</p>
                  <p className="font-display text-6xl leading-none">{tdee ? tdee.toLocaleString() : '--'}</p>
                </div>
                <p className="pb-1 text-sm font-semibold opacity-70">
                  BMR {bmr ? Math.round(bmr).toLocaleString() : '--'}
                </p>
              </div>
              <ul className="flex flex-col divide-y divide-primary-foreground/15">
                {targets.map((t) => (
                  <li key={t.label} className="flex items-center justify-between py-2.5">
                    <div>
                      <p className="font-bold">{t.label}</p>
                      <p className="text-xs opacity-70">{t.note}</p>
                    </div>
                    <p className="font-display text-2xl">
                      {t.kcal.toLocaleString()} <span className="font-sans text-xs font-bold">kcal</span>
                    </p>
                  </li>
                ))}
                {!tdee ? <li className="py-2 text-sm opacity-80">Fill in weight, height and age to see targets.</li> : null}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
