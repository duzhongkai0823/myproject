import { useEffect, useState } from 'react'
import { name } from '../data/profile'
import type { Theme } from '../hooks/useTheme'
import ThemeToggle from './ThemeToggle'

type NavigationProps = {
  theme: Theme
  onToggle: () => void
}

const NAV_LINKS = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
]

function Navigation({ theme, onToggle }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 0)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 h-16 ${
        scrolled
          ? 'border-b border-slate-200/60 bg-white/70 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/70'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="主导航"
        className="flex h-full items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6"
      >
        <span className="text-base font-semibold whitespace-nowrap text-slate-900 sm:text-lg dark:text-slate-50">
          {name}
        </span>
        <div className="flex items-center gap-1 sm:gap-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-2 text-sm font-medium whitespace-nowrap text-slate-700 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:px-3 sm:text-base dark:text-slate-300 dark:hover:text-slate-50 dark:focus-visible:outline-sky-300"
            >
              {link.label}
            </a>
          ))}
          <ThemeToggle theme={theme} onToggle={onToggle} />
        </div>
      </nav>
    </header>
  )
}

export default Navigation
