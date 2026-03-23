'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

const projects = [
  {
    number: '01',
    title: 'Sales and Downtime Prediction',
    description:
      'ML-based web predictive analytics platform to forecast product sales and machine downtine. Fetched two different datasets from Kaggle, one for sales prediction and another for downtime prediction. Used XGBoost-based regression algorithms to build ML models.',
    tags: ['Python', 'Pandas', 'Scikit-learn', 'XGBoost', 'NextJS', 'Fast API', 'Kaggle'],
    link: '#',
    github: 'https://github.com/shivamsharma3435/sales_and_downtime_prediction',
  },
  {
    number: '02',
    title: 'Habit Tracker',
    description:
      'A responsive daily and weekly habit tracking platform where we can perform CRUD operations on varios habits, using React and tailwind for frontend, NodeJS and ExpressJS for backend and MongoDB for database. Integrated whole application with Docker by building containers of frontend, backend and database part.',
    tags: ['React', 'Tailwind CSS', 'NodeJS', 'ExpressJS', 'MongoDB', 'GitHub Actions', 'Docker'],
    link: '#',
    github: 'https://github.com/shivamsharma3435/mern-devops',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div className="flex items-end justify-between mb-14">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">03</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            Projects
          </h2>
        </div>
        <a
          href="https://github.com/shivamsharma3435"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs tracking-wider text-[#6b6b6b] hover:text-[#e8ff47] transition-colors hidden md:block"
        >
          GitHub →
        </a>
      </div>

      <div className="space-y-px">
        {projects.map((project, i) => (
          <ProjectRow key={project.number} project={project} delay={i * 80} />
        ))}
      </div>
    </section>
  )
}

function ProjectRow({ project, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div
      ref={ref}
      className="animate-on-scroll group border border-[#1e1e1e] hover:border-[#2a2a2a] hover:bg-[#111111] transition-all duration-300 p-6 rounded-sm"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-xs text-[#3a3a3a]">{project.number}</span>
            <h3 className="text-[#f0f0f0] font-medium text-base group-hover:text-[#e8ff47] transition-colors">
              {project.title}
            </h3>
          </div>
          <p className="text-sm text-[#6b6b6b] font-light leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="font-mono text-xs text-[#3a3a3a] bg-[#111111] group-hover:bg-[#0a0a0a] px-2 py-0.5 rounded-sm border border-[#1e1e1e]">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-2 items-end shrink-0">
          <a
            href={project.github}
            className="font-mono text-xs text-[#3a3a3a] hover:text-[#a8a8a8] transition-colors"
          >
            Source
          </a>
          {/* <a
            href={project.link}
            className="font-mono text-xs text-[#3a3a3a] hover:text-[#e8ff47] transition-colors"
          >
            Live ↗
          </a> */}
        </div>
      </div>
    </div>
  )
}
