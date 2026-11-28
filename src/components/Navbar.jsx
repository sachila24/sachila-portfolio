import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'

const links = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))

  const toggle = () => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {}
    setDark(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-ink transition-transform hover:rotate-12"
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  )
}

export default function Navbar() {
  return (
    <header className="wrap sticky top-4 z-50 mt-4">
      <nav className="flex items-center justify-between rounded-full border-2 border-ink bg-card py-1.5 pl-5 pr-2 shadow-hard">
        <a href="#top" className="font-hand text-3xl font-bold leading-none">
          sachila<span className="text-orange">.</span>
        </a>
        <div className="flex items-center gap-0.5 sm:gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-2.5 py-1.5 text-sm font-semibold transition-colors hover:bg-yellow hover:text-night sm:px-4 sm:text-base"
            >
              {l.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
