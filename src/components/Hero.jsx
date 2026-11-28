import { useEffect, useState } from 'react'
import { ArrowDown, Download } from 'lucide-react'

function colomboNow() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    hour: 'numeric',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const hour = Number(parts.find((p) => p.type === 'hour').value)
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Colombo',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date())
  return { hour, time }
}

function statusFor(hour) {
  if (hour < 6) return 'probably asleep. or debugging.'
  if (hour < 9) return 'waking up, checking the build'
  if (hour < 18) return 'probably shipping something'
  return 'probably still at the laptop'
}

function LocalClock() {
  const [now, setNow] = useState(colomboNow)

  useEffect(() => {
    const id = setInterval(() => setNow(colomboNow()), 15000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative w-64 rotate-2 rounded-2xl border-2 border-ink bg-card p-5 shadow-hard-lg transition-transform hover:rotate-0">
      <p className="text-xs font-semibold uppercase tracking-widest text-muted">My local time</p>
      <p className="mt-1 text-5xl font-extrabold tabular-nums tracking-tight">{now.time}</p>
      <p className="mt-1 text-sm font-medium">Colombo, Sri Lanka</p>
      <p className="mt-3 border-t-2 border-dashed border-ink/20 pt-3 font-hand text-2xl leading-tight text-orange">
        {statusFor(now.hour)}
      </p>
    </div>
  )
}

function Scribble({ children }) {
  return (
    <span className="relative inline-block">
      {children}
      <svg
        className="absolute -bottom-1 left-0 h-4 w-full text-orange sm:-bottom-2"
        viewBox="0 0 200 16"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden
      >
        <path
          d="M3 11 C 50 3, 120 2, 197 8"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          pathLength="1"
          className="draw"
        />
      </svg>
    </span>
  )
}

export default function Hero() {
  return (
    <section className="wrap pb-16 pt-16 sm:pt-24">
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint px-4 py-1.5 text-sm font-semibold text-night shadow-hard-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-green-600" />
          Open to new projects
        </span>
        <span className="-rotate-2 font-hand text-2xl text-muted">software engineer from Sri Lanka</span>
      </div>

      <h1 className="isolate mt-8 text-[clamp(2.6rem,8.5vw,6.75rem)] font-extrabold leading-[0.95] tracking-tight">
        Hey, I&apos;m Sachila<span className="text-orange">.</span>
        <br />
        I build <Scribble>apps</Scribble>, backends
        <br className="hidden sm:block" /> &amp; the{' '}
        <span className="relative whitespace-nowrap">
          <span className="absolute -inset-x-2 bottom-[0.06em] top-[0.42em] -z-10 -rotate-1 rounded-sm bg-yellow" />
          <span className="dark:text-night">cloud bits</span>
        </span>{' '}
        in between.
      </h1>

      <div className="mt-14 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
        <div>
          <p className="max-w-xl text-xl leading-relaxed">
            Software engineer + QA at <strong>Courtney Lanka</strong>, data QA at{' '}
            <strong>Scalpel AI</strong>, and a Computer Science student on top of that. Yes, all at
            once. I like building things that hold up in production, not just on my laptop.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#work" className="btn bg-orange text-night">
              See my work
              <ArrowDown className="h-4 w-4" />
            </a>
            <a href="/cv.pdf" download="Sachila_Dissanayake_CV.pdf" className="btn bg-card">
              <Download className="h-4 w-4" />
              Grab my CV
            </a>
          </div>
        </div>

        <div className="relative justify-self-start lg:justify-self-end">
          <p className="absolute -left-44 -top-10 hidden w-40 -rotate-6 text-right font-hand text-xl leading-tight text-muted lg:block">
            yes, this is my real time right now
            <svg viewBox="0 0 60 40" className="ml-auto mt-1 h-8 w-12" fill="none" aria-hidden>
              <path
                d="M4 6 C 20 6, 40 12, 50 30 M50 30 L40 27 M50 30 L52 19"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </p>
          <LocalClock />
        </div>
      </div>
    </section>
  )
}
