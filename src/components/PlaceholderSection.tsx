type PlaceholderSectionProps = {
  id: string
  title: string
  description: string
}

function PlaceholderSection({ id, title, description }: PlaceholderSectionProps) {
  return (
    <section
      id={id}
      className="flex min-h-svh scroll-mt-16 flex-col items-center justify-center bg-slate-50 px-6 text-center dark:bg-slate-950"
    >
      <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-50">{title}</h2>
      <p className="mt-4 text-slate-700 dark:text-slate-300">{description}</p>
    </section>
  )
}

export default PlaceholderSection
