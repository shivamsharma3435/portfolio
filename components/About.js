'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function About() {
  const ref = useScrollReveal()

  return (
    <section id="about" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div ref={ref} className="animate-on-scroll grid md:grid-cols-[1fr_2fr] gap-12 items-start">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">01</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            About
          </h2>
        </div>

        <div className="space-y-5 text-[#6b6b6b] font-light leading-relaxed text-[15px]">
          <p>
            I&apos;m a motivated B.Tech student in Computer Science & Engineering, pursuing Machine Learning
            as my minor and DevOps as my open minor. I blend core engineering fundamentals with
            modern development practices to build things that actually work in production.
          </p>
          <p>
            My interest spans across the full spectrum — from training ML models and experimenting with
            neural architectures, to building REST APIs and deploying containerized applications on cloud
            platforms. I believe good software is both intelligent and reliable.
          </p>
          <p>
            When I&apos;m not coding, I&apos;m exploring research papers, contributing to open-source, or
            breaking things in Kubernetes clusters just to learn how to fix them.
          </p>

          <div className="pt-4 grid grid-cols-2 gap-6">
            {[
              { label: 'Degree', value: 'B.Tech CSE' },
              { label: 'Year', value: '3rd Year' },
              { label: 'Minor', value: 'Machine Learning' },
              { label: 'Open Minor', value: 'DevOps' },
            ].map(({ label, value }) => (
              <div key={label} className="border-l border-[#1e1e1e] pl-4">
                <p className="font-mono text-xs text-[#3a3a3a] tracking-wider uppercase mb-1">{label}</p>
                <p className="text-[#a8a8a8] text-sm font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
