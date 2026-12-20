import { name, role, tagline } from '../data/profile'
import type { Theme } from '../hooks/useTheme'
import ParticleBackground from './ParticleBackground'

type HeroProps = {
  theme: Theme
}

function Hero({ theme }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-svh scroll-mt-16 items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[image:var(--hero-gradient)]"
        aria-hidden="true"
      />
      <ParticleBackground theme={theme} />
      <div
        className="absolute inset-0 bg-[image:var(--hero-mask)]"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full min-w-0 max-w-2xl px-6 text-center">
        <h1 className="text-balance break-words text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-50">
          {name}
        </h1>
        <p className="mt-4 break-words text-xl font-medium text-slate-700 sm:text-2xl dark:text-slate-300">
          {role}
        </p>
        <p className="mt-3 break-words text-base text-slate-700 sm:text-lg dark:text-slate-300">
          {tagline}
        </p>
        <a
          href="#projects"
          className="mt-8 inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 sm:text-base dark:bg-slate-50 dark:text-slate-900 dark:hover:bg-slate-200 dark:focus-visible:outline-sky-300"
        >
          查看项目
        </a>
      </div>
    </section>
  )
}

export default Hero
