import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

function ProjectsSection() {
  return (
    <section
      id="projects"
      className="min-h-svh scroll-mt-16 bg-slate-50 px-6 py-24 dark:bg-slate-950"
    >
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-center text-3xl font-bold text-slate-900 dark:text-slate-50">
          项目
        </h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="min-w-0">
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProjectsSection
