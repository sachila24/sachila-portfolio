import SectionHeading from './SectionHeading'

const steps = [
  { title: 'Java & OOP', text: 'Where it all started. Lots of classes, lots of objects.' },
  { title: 'Backend & REST APIs', text: 'Academic projects where things finally talked to each other.' },
  { title: 'Android with Kotlin', text: 'Moved to mobile. Turns out phones are fun to build for.' },
  { title: 'Real-world systems', text: 'Android apps backed by the cloud, with real users and real bugs.' },
  { title: 'React, Next.js & sales sites', text: 'Learned that pixels matter just as much as APIs.' },
  { title: 'AWS & CI/CD', text: 'Learned deployment by deploying. And breaking. And fixing.' },
  { title: 'QA', text: 'Started testing things properly. Now I break stuff on purpose.' },
  {
    title: 'Now',
    text: 'Software engineer + QA at Courtney Lanka, data QA at Scalpel AI, and still working on my degree.',
    now: true,
  },
]

const bars = [3, 1, 2, 1, 3, 2, 1, 1, 3, 1, 2, 3, 1, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 2, 1, 3]

function StudentCard() {
  return (
    <div className="relative mx-auto w-full max-w-sm rotate-2 transition-transform hover:rotate-0">
      <span className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 rounded-full border-2 border-ink bg-bg" />
      <div className="overflow-hidden rounded-2xl border-2 border-ink bg-card shadow-hard-lg">
        <div className="flex items-center justify-between border-b-2 border-ink bg-orange px-5 py-3 text-night">
          <span className="text-xs font-bold tracking-[0.3em]">STUDENT</span>
          <span className="font-mono text-xs">IIT · Westminster</span>
        </div>
        <div className="flex gap-5 p-5">
          <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-lg border-2 border-ink bg-yellow font-hand text-4xl font-bold text-night">
            SD
          </div>
          <div className="min-w-0 text-sm">
            <p className="text-xs uppercase tracking-widest text-muted">Name</p>
            <p className="font-bold">Sachila Dissanayake</p>
            <p className="mt-2 text-xs uppercase tracking-widest text-muted">Course</p>
            <p className="font-bold">BSc Computer Science</p>
            <p className="text-muted">Informatics Institute of Technology, University of Westminster pathway</p>
          </div>
        </div>
        <div className="flex h-10 items-stretch gap-[3px] border-t-2 border-dashed border-ink/20 px-5 py-2">
          {bars.map((w, i) => (
            <span key={i} className="bg-ink" style={{ width: w * 2 }} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="wrap scroll-mt-28 py-20">
      <SectionHeading num="03" title="How I got here" note="(the short version)" />

      <div className="grid gap-16 lg:grid-cols-[1.2fr_1fr] lg:items-start">
        <ol className="relative space-y-6 border-l-2 border-dashed border-ink/40 pl-8">
          {steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span
                className={`absolute -left-[3.05rem] top-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink font-bold ${
                  s.now ? 'bg-orange text-night' : 'bg-card'
                }`}
              >
                {i + 1}
              </span>
              <h3 className="text-xl font-bold">
                {s.title}
                {s.now && <span className="ml-3 font-hand text-2xl font-bold text-orange">← you are here</span>}
              </h3>
              <p className="text-muted">{s.text}</p>
            </li>
          ))}
        </ol>

        <div className="lg:pt-6">
          <p className="mb-6 -rotate-2 text-center font-hand text-2xl text-muted">oh, and I&apos;m still studying ↓</p>
          <StudentCard />
        </div>
      </div>
    </section>
  )
}
