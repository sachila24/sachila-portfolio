import { ArrowUpRight } from 'lucide-react'
import SectionHeading from './SectionHeading'

function Receipt() {
  const rows = [
    ['Loan no.', '#0042'],
    ['Outstanding', '25,000.00'],
    ['Interest (3%)', '750.00'],
    ['Principal', '5,000.00'],
  ]
  return (
    <div className="rotate-3 transition-transform duration-500 [filter:drop-shadow(6px_6px_0_#141414)] group-hover:-rotate-1">
      <div className="receipt w-60 bg-white px-5 pb-9 pt-5 font-mono text-[11px] text-night">
        <p className="text-center text-sm font-semibold tracking-widest">MAM TRADING</p>
        <p className="text-center">ලදුපත · RECEIPT</p>
        <p className="mt-1 text-center text-night/50">01/11/2026 · 10:42</p>
        <div className="my-3 border-t border-dashed border-night/40" />
        {rows.map(([k, v]) => (
          <div key={k} className="flex justify-between py-0.5">
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
        <div className="my-3 border-t border-dashed border-night/40" />
        <div className="flex justify-between text-xs font-semibold">
          <span>PAID</span>
          <span>Rs 5,750.00</span>
        </div>
        <div className="flex justify-between py-0.5">
          <span>New balance</span>
          <span>20,000.00</span>
        </div>
        <p className="mt-4 text-center">ස්තූතියි! Thank you</p>
      </div>
    </div>
  )
}

function LiveMap() {
  const route = 'M90 320 L90 215 Q90 200 105 200 L185 200 Q200 200 200 185 L200 115 Q200 100 215 100 L310 100'
  return (
    <div className="absolute inset-0">
      <svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid meet" overflow="visible" className="h-full w-full" aria-hidden>
        <rect x="-400" y="-400" width="1200" height="1200" fill="#9cc8ff" />
        <rect x="112" y="122" width="66" height="56" rx="10" fill="#9fdcb9" />
        <rect x="222" y="222" width="66" height="76" rx="10" fill="#9fdcb9" />
        <rect x="112" y="222" width="66" height="76" rx="10" fill="#b9d7ff" />
        <rect x="222" y="122" width="66" height="56" rx="10" fill="#b9d7ff" />
        <rect x="112" y="22" width="66" height="56" rx="10" fill="#b9d7ff" />
        <rect x="222" y="322" width="66" height="56" rx="10" fill="#b9d7ff" />
        <g stroke="#fff" strokeWidth="18" strokeLinecap="round">
          <path d="M-400 100 H800 M-400 200 H800 M-400 310 H800 M-20 -400 V800 M90 -400 V800 M200 -400 V800 M310 -400 V800 M420 -400 V800" />
        </g>
        <path id="route" d={route} fill="none" stroke="#f05a28" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" />
        <circle cx="90" cy="320" r="7" fill="#141414" />
        <g transform="translate(310 100)">
          <path d="M0 0 C -12 -14, -12 -30, 0 -30 C 12 -30, 12 -14, 0 0 Z" fill="#141414" />
          <circle cy="-20" r="4.5" fill="#ffd23f" />
        </g>
        <g>
          <circle r="12" fill="#f05a28" opacity="0.3">
            <animate attributeName="r" values="10;22;10" dur="2s" repeatCount="indefinite" />
          </circle>
          <circle r="9" fill="#f05a28" stroke="#141414" strokeWidth="3" />
          <animateMotion dur="9s" repeatCount="indefinite">
            <mpath href="#route" />
          </animateMotion>
        </g>
      </svg>
      <span className="absolute left-4 top-4 flex items-center gap-2 rounded-full border-2 border-night bg-white px-3 py-1 text-xs font-semibold text-night shadow-night">
        <span className="h-2 w-2 animate-pulse rounded-full bg-green-600" />
        Vehicle 07 · on the move
      </span>
      <span className="absolute bottom-4 right-4 rounded-full border-2 border-night bg-yellow px-3 py-1 text-xs font-semibold text-night shadow-night">
        ETA 12 min
      </span>
    </div>
  )
}

function BrowserFrame({ url, className, children }) {
  return (
    <div className={`absolute rounded-xl border-2 border-night bg-white text-night shadow-night transition-transform duration-500 ${className}`}>
      <div className="flex items-center gap-1.5 border-b-2 border-night px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full border border-night bg-orange" />
        <span className="h-2.5 w-2.5 rounded-full border border-night bg-yellow" />
        <span className="h-2.5 w-2.5 rounded-full border border-night bg-mint" />
        <span className="ml-2 truncate rounded-full bg-night/5 px-3 font-mono text-[10px]">{url}</span>
      </div>
      <div className="space-y-2 p-3">{children}</div>
    </div>
  )
}

function Websites() {
  return (
    <div className="absolute inset-0">
      <BrowserFrame url="btanium.com" className="left-[7%] top-[12%] w-[64%] -rotate-3 group-hover:-rotate-6">
        <div className="h-2.5 w-2/3 rounded bg-night" />
        <div className="h-2 w-1/2 rounded bg-night/25" />
        <div className="mt-2 h-16 rounded-md border-2 border-night bg-sky" />
        <div className="flex gap-2 pt-1">
          <div className="h-4 w-16 rounded-full bg-orange" />
          <div className="h-4 w-12 rounded-full border-2 border-night" />
        </div>
      </BrowserFrame>
      <BrowserFrame url="mtanium.com" className="bottom-[10%] right-[6%] w-[58%] rotate-3 group-hover:rotate-6">
        <div className="h-2.5 w-1/2 rounded bg-night" />
        <div className="grid grid-cols-3 gap-2 pt-1">
          <div className="h-12 rounded-md border-2 border-night bg-yellow" />
          <div className="h-12 rounded-md border-2 border-night bg-mint" />
          <div className="h-12 rounded-md border-2 border-night bg-sky" />
        </div>
        <div className="h-2 w-3/4 rounded bg-night/25" />
      </BrowserFrame>
    </div>
  )
}

const projects = [
  {
    title: 'MAM Trading',
    kind: 'Loan management system',
    blurb:
      'Software that digitizes how a lending business runs: customers, loans, repayments, interest and printable receipts, in Sinhala and English.',
    did: [
      'The money maths: interest-only loans with monthly reducing-balance interest',
      'Splitting every payment between principal and interest, then printing the receipt',
      'Audit logs and SQLite sync so the numbers never drift',
    ],
    tags: ['React', 'TypeScript', 'SQLite'],
    art: <Receipt />,
    artBg: 'bg-yellow',
  },
  {
    title: 'bTanium',
    kind: 'Live vehicle tracking',
    company: 'Courtney Lanka',
    blurb:
      'Drivers start a journey on an Android app, and the office watches every vehicle move in real time. Serverless on AWS.',
    did: [
      'Most of the Android driver app: journey flows, location permissions, state handling',
      'Wiring up the backend APIs and improving the admin dashboard',
      'AWS deployments, CI/CD, and fixing things in production (hello, Logcat)',
    ],
    tags: ['Kotlin', 'React', 'Node.js', 'AWS Lambda', 'DynamoDB', 'Cognito'],
    links: [{ label: 'Visit tracking.btanium.com', href: 'https://tracking.btanium.com/' }],
    art: <LiveMap />,
    artBg: 'bg-sky',
  },
  {
    title: 'bTanium & mTanium sites',
    kind: 'Product websites',
    company: 'Courtney Lanka',
    blurb:
      'Two sales websites. The job: explain what the product does in seconds, and look good on every screen.',
    did: [
      'UI/UX and frontend for both: layout, content sections, responsive fixes',
      'Lots of small visual polish (honestly, the fun part)',
      'Helping ship them on S3 and CloudFront',
    ],
    tags: ['Next.js', 'React', 'Tailwind CSS', 'S3', 'CloudFront'],
    links: [
      { label: 'btanium.com', href: 'https://btanium.com/' },
      { label: 'mtanium.com', href: 'https://mtanium.com' },
    ],
    art: <Websites />,
    artBg: 'bg-mint',
  },
]

export default function Projects() {
  return (
    <section id="work" className="wrap scroll-mt-28 py-20">
      <SectionHeading num="01" title="Stuff I've built" note="(the bits I'm allowed to show)" />

      <div className="space-y-12">
        {projects.map((p, i) => (
          <article
            key={p.title}
            className="group grid overflow-hidden rounded-3xl border-2 border-ink bg-card shadow-hard-lg md:grid-cols-2"
          >
            <div
              className={`relative flex min-h-[340px] items-center justify-center overflow-hidden border-b-2 border-ink md:border-b-0 ${p.artBg} ${
                i % 2 ? 'md:order-last md:border-l-2' : 'md:border-r-2'
              }`}
            >
              {p.art}
            </div>

            <div className="flex flex-col p-7 sm:p-10">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <p className="text-sm font-semibold uppercase tracking-widest text-muted">{p.kind}</p>
                {p.company && (
                  <span className="-rotate-2 rounded-full border-2 border-ink bg-yellow px-2.5 py-0.5 text-xs font-bold text-night">
                    @ {p.company}
                  </span>
                )}
              </div>
              <h3 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">{p.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{p.blurb}</p>

              <p className="mt-6 -rotate-1 font-hand text-2xl text-orange">my part →</p>
              <ul className="mt-2 space-y-2">
                {p.did.map((d) => (
                  <li key={d} className="flex gap-3 leading-snug">
                    <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-orange" />
                    {d}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border-2 border-ink/80 px-3 py-0.5 text-sm font-medium">
                    {t}
                  </span>
                ))}
              </div>

              {p.links && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn bg-yellow px-5 py-2 text-sm text-night"
                    >
                      {l.label}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
