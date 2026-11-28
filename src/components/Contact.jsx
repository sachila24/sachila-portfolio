import { useState } from 'react'
import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react'

const EMAIL = 'sathmika7@gmail.com'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="wrap scroll-mt-28 py-20">
      <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-orange p-8 text-night shadow-hard-lg sm:p-16">
        <svg
          viewBox="0 0 100 100"
          className="absolute -right-10 -top-10 h-56 w-56 animate-spin-slow text-yellow sm:h-72 sm:w-72"
          aria-hidden
        >
          <path
            fill="currentColor"
            stroke="#141414"
            strokeWidth="2"
            d="M50 2 L58 36 L92 22 L66 48 L98 62 L62 64 L70 98 L50 70 L30 98 L38 64 L2 62 L34 48 L8 22 L42 36 Z"
          />
        </svg>

        <div className="relative">
          <p className="font-hand text-3xl font-bold">so…</p>
          <h2 className="mt-1 text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-tight">
            Got something
            <br />
            to build?
          </h2>
          <p className="mt-6 max-w-lg text-xl leading-relaxed">
            Hiring, freelance work, or just an idea you want to talk through. Email is the easiest way
            to reach me.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button type="button" onClick={copy} className="btn border-night bg-white text-lg text-night shadow-night hover:shadow-night">
              {copied ? <Check className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
              {copied ? 'Copied! Talk soon' : EMAIL}
            </button>
            <a href={`mailto:${EMAIL}`} className="btn border-night bg-night text-cream shadow-none hover:shadow-night">
              <Mail className="h-5 w-5" />
              Open mail app
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="font-hand text-2xl">or find me on</span>
            <a
              href="https://github.com/sachila24"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-night bg-yellow px-4 py-1.5 font-semibold transition-transform hover:-rotate-3"
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/sachila-dissanayake-s20040124/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-night bg-sky px-4 py-1.5 font-semibold transition-transform hover:rotate-3"
            >
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
