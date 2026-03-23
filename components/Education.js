'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

const education = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    year: '2023 — 2027',
    details: [
      'Minor: Machine Learning',
      'Open Minor: DevOps',
      'CGPA: 7.6 / 10',
      'Relevant coursework: DSA, OS, CN, DBMS, AI, ML, DevOps',
    ],
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'St. Xavier\'s Sr. Sec. School',
    location: 'Mau, Uttar Pradesh',
    year: '2019 — 2021',
    details: ['Science stream — PCM', 'Percentage: 93.2%'],
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'St. Xavier\'s Sr. Sec. School',
    location: 'Mau, Uttar Pradesh',
    year: '2019',
    details: ['Percentage: 94.8%'],
  },
]

export default function Education() {
  return (
    <section id="education" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">06</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            Education
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-px bg-[#1e1e1e]" />
          <div className="space-y-10 pl-8">
            {education.map((edu, i) => (
              <EduItem key={edu.degree} edu={edu} delay={i * 100} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function EduItem({ edu, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div ref={ref} className="animate-on-scroll relative">
      <div className="absolute -left-[2.15rem] top-1.5 w-2 h-2 rounded-full bg-[#1e1e1e] border border-[#3a3a3a]" />
      <p className="font-mono text-xs text-[#3a3a3a] tracking-wider mb-1">{edu.year}</p>
      <h3 className="text-[#f0f0f0] font-medium text-sm mb-0.5">{edu.degree}</h3>
      <p className="text-[#6b6b6b] text-xs mb-3">
        {edu.institution} · {edu.location}
      </p>
      <ul className="space-y-1">
        {edu.details.map((d) => (
          <li key={d} className="text-xs text-[#3a3a3a] font-mono flex items-center gap-2">
            <span className="text-[#e8ff47]/50">—</span> {d}
          </li>
        ))}
      </ul>
    </div>
  )
}
