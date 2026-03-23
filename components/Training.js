'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

const trainings = [
  {
    title: 'Full Stack Development',
    provider: 'CipherSchools',
    duration: 'June 2025 — July 2025',
    description:
      'Gained hands-on experience with MERN stack tech. Designed and developed complete web application, NoSQL database designed using MongoDB, interactive UI using react components and tailwind CSS, server-side scripting with NodeJS and ExpressJS.',
    cert: 'https://drive.google.com/file/d/10apMnsEpSDrx5ZFpdb3yruBjfdM_h_JQ/view?usp=sharing',
  },
  
]

export default function Training() {
  return (
    <section id="training" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">04</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            Training
          </h2>
          <p className="text-sm text-[#6b6b6b] mt-4 font-light leading-relaxed">
            Courses, internships, and certifications beyond the classroom.
          </p>
        </div>

        <div className="space-y-6">
          {trainings.map((item, i) => (
            <TrainingCard key={item.title} item={item} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TrainingCard({ item, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div
      ref={ref}
      className="animate-on-scroll border border-[#1e1e1e] p-5 rounded-sm hover:bg-[#111111] transition-colors duration-200"
    >
      <div className="flex items-start justify-between gap-4 mb-2">
        <div>
          <h3 className="text-[#f0f0f0] text-sm font-medium">{item.title}</h3>
          <p className="font-mono text-xs text-[#e8ff47]/70 mt-0.5">{item.provider}</p>
        </div>
        <a
          href={item.cert}
          className="font-mono text-xs text-[#3a3a3a] hover:text-[#e8ff47] transition-colors shrink-0"
        >
          Cert ↗
        </a>
      </div>
      <p className="font-mono text-xs text-[#3a3a3a] mb-3">{item.duration}</p>
      <p className="text-sm text-[#6b6b6b] font-light leading-relaxed">{item.description}</p>
    </div>
  )
}
