import { ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from './SectionHeading'

const jobs = [
  {
    role: 'Software Engineer + QA',
    company: 'Courtney Lanka',
    site: 'courtney.lk',
    when: 'July 2025 → now · Sri Lanka / Remote',
    note: 'started here as an intern, stuck around',
    color: 'bg-yellow',
    tilt: '-rotate-1',
    todo: [
      { text: 'Build and fix features in the Android app', done: true },
      { text: 'Hook frontends up to backend APIs', done: true },
      { text: 'Live in the AWS console (Lambda, DynamoDB, S3, Cognito…)', done: true },
      { text: 'Keep the GitHub Actions pipelines green', done: true },
      { text: 'Switch to the QA hat: test features before they ship and log what breaks', done: true },
      { text: 'Hunt bugs across local, staging and prod', done: true },
      { text: 'Inbox zero', done: false, note: '(someday)' },
    ],
  },
  {
    role: 'Data QA',
    company: 'Scalpel AI',
    site: 'scalpel.ai',
    when: 'Now · alongside everything else',
    color: 'bg-mint',
    tilt: 'rotate-1',
    todo: [
      { text: 'Review AI data for accuracy and quality', done: true },
      { text: 'Catch errors, inconsistencies and weird edge cases', done: true },
      { text: 'Stick to the quality guidelines, even on item #500', done: true },
      { text: 'Flag issues so the data keeps getting better', done: true },
      { text: 'Sleep', done: false, note: '(what’s that?)' },
    ],
  },
]

const toolbox = [
  { group: 'Frontend', color: 'bg-sky', items: ['React', 'Next.js', 'Vite', 'Tailwind', 'JavaScript', 'HTML & CSS'] },
  { group: 'Backend', color: 'bg-mint', items: ['Node.js', 'Express', 'Java', 'JAX-RS', 'REST APIs', 'Auth'] },
  { group: 'Mobile', color: 'bg-yellow', items: ['Android', 'Kotlin', 'Jetpack Compose', 'Location stuff'] },
  { group: 'Cloud', color: 'bg-orange', items: ['Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'S3', 'CloudFront', 'Route 53', 'GitHub Actions'] },
  { group: 'QA', color: 'bg-pink', items: ['Manual testing', 'Bug reports', 'Release checks', 'Data QA'] },
  { group: 'Tools', color: 'bg-white', items: ['VS Code', 'Cursor', 'Android Studio', 'Postman', 'Jira', 'CloudWatch'] },
]

const tilts = [-4, 3, -2, 5, -3, 2, -5, 4, -1]

export default function Experience() {
  return (
    <section id="job" className="wrap scroll-mt-28 py-20">
      <SectionHeading num="02" title="What I do all day" note="(two jobs + a degree, so… a lot)" />

      <div className="grid gap-12 md:grid-cols-2 md:gap-10">
        {jobs.map((job) => (
          <div
            key={job.company}
            className={`relative self-start border-2 border-ink p-8 text-night shadow-hard-lg transition-transform hover:rotate-0 sm:p-10 ${job.color} ${job.tilt}`}
          >
            <span className="absolute -top-4 left-1/2 h-8 w-28 -translate-x-1/2 rotate-2 border border-night/10 bg-white/60" />
            <a
              href={`https://${job.site}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex flex-wrap items-center gap-x-2 gap-y-1"
            >
              <span className="rounded-full border-2 border-night bg-white px-3 py-0.5 text-sm font-bold transition-colors group-hover:bg-night group-hover:text-white">
                @ {job.company}
              </span>
              <span className="inline-flex items-center gap-0.5 font-mono text-xs font-semibold underline decoration-night/30 underline-offset-4 group-hover:decoration-night">
                {job.site}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
            <p className="mt-3 font-hand text-4xl font-bold leading-none">{job.role}</p>
            <p className="mt-2 text-sm font-semibold">{job.when}</p>
            {job.note && <p className="mt-1 -rotate-1 font-hand text-2xl text-night/70">({job.note})</p>}

            <ul className="mt-7 space-y-3.5">
              {job.todo.map((t) => (
                <li key={t.text} className="flex gap-3 leading-snug">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-night bg-white">
                    {t.done && <Check className="h-3.5 w-3.5" strokeWidth={3.5} />}
                  </span>
                  <span>
                    {t.text}
                    {t.note && <span className="ml-2 font-hand text-xl text-night/60">{t.note}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <div>
          <div className="flex flex-wrap items-baseline gap-x-4">
            <h3 className="text-3xl font-extrabold tracking-tight">My toolbox</h3>
            <p className="font-hand text-2xl text-muted">hover them, they&apos;re stickers</p>
          </div>

          <div className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {toolbox.map((g, gi) => (
              <div key={g.group}>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-muted">{g.group}</p>
                <div className="flex flex-wrap gap-2.5">
                  {g.items.map((item, i) => (
                    <span
                      key={item}
                      className={`sticker ${g.color}`}
                      style={{ transform: `rotate(${tilts[(i + gi * 2) % tilts.length]}deg)` }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
