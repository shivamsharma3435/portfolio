'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

const skillGroups = [
  {
    category: 'Core CS',
    skills: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'DBMS', 'OOP'],
  },
  {
    category: 'Programming Languages',
    skills: ['C', 'C++', 'Java', 'Javascript', 'Python'],
  },
  {
    category: 'Machine Learning',
    skills: ['Python', 'NumPy / Pandas', 'Scikit-learn', 'TensorFlow / Keras', 'Deep Learning', 'NLP Basics'],
  },
  {
    category: 'Web (MERN)',
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Next.js'],
  },
  {
    category: 'DevOps',
    skills: ['Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD Pipelines', 'Linux', 'AWS'],
  },
  {
    category: 'Tools & Others',
    skills: ['Git & GitHub', 'VS Code', 'Postman', 'Jupyter Notebook', 'Figma Basics', 'Vercel'],
  },
]

export default function Skills() {
  const ref = useScrollReveal()

  return (
    <section id="skills" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
        <div ref={ref} className="animate-on-scroll">
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">02</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            Skills
          </h2>
          <p className="text-sm text-[#6b6b6b] mt-4 font-light leading-relaxed">
            Technologies and tools I work with regularly.
          </p>
        </div>

        <div className="space-y-8">
          {skillGroups.map(({ category, skills }, i) => (
            <SkillGroup key={category} category={category} skills={skills} delay={i * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillGroup({ category, skills, delay }) {
  const ref = useScrollReveal(delay)
  return (
    <div ref={ref} className="animate-on-scroll">
      <p className="font-mono text-xs tracking-widest uppercase text-[#3a3a3a] mb-3">{category}</p>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-xs text-[#a8a8a8] border border-[#1e1e1e] rounded-sm hover:border-[#e8ff47]/40 hover:text-[#e8ff47] transition-all duration-200 cursor-default"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}
