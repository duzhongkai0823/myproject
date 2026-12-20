import { bio, brandTag, photo } from '../data/about'

function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-svh scroll-mt-16 bg-white px-6 py-24 dark:bg-slate-900"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-50">
          关于我
        </h2>
        <div className="mt-12 flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-12">
          <img
            src={photo}
            alt="个人照片"
            loading="lazy"
            className="aspect-square w-56 shrink-0 rounded-2xl border border-slate-200 object-cover shadow-sm dark:border-slate-700 md:w-72"
          />
          <div className="w-full min-w-0 flex-1 space-y-4">
            {bio.map((paragraph, index) => (
              <p
                key={index}
                className="break-words text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <span className="inline-flex items-center rounded-full border border-slate-300 bg-slate-100 px-5 py-2 text-sm font-semibold tracking-wide text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
            {brandTag}
          </span>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
