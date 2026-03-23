'use client'
import { useEffect, useRef } from 'react'

export default function Hero() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (el) {
      el.style.opacity = '0'
      el.style.transform = 'translateY(16px)'
      setTimeout(() => {
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 100)
    }
  }, [])

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center max-w-5xl mx-auto px-6 pt-24 pb-16"
    >
      <div ref={containerRef}>
        <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-6">
          Available for internships &amp; collaborations
        </p>

        <h1
          className="text-5xl sm:text-7xl lg:text-8xl text-[#f0f0f0] leading-[1.05] mb-8"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Shivam Sharma
        </h1>

        <div className="flex flex-wrap gap-3 mb-10">
          {['B.Tech CSE', 'ML Minor', 'DevOps', 'MERN Stack'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-mono tracking-wider border border-[#1e1e1e] text-[#6b6b6b] rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <p className="text-lg text-[#6b6b6b] max-w-xl leading-relaxed mb-12 font-light">
          3rd year Computer Science student building intelligent systems and scalable web applications.
          Passionate about machine learning, cloud infrastructure, and clean code.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-[#e8ff47] text-[#0a0a0a] text-sm font-medium tracking-wide hover:bg-[#d4eb30] transition-colors duration-200 rounded-sm"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-[#2a2a2a] text-[#a8a8a8] text-sm font-medium tracking-wide hover:border-[#4a4a4a] hover:text-[#f0f0f0] transition-all duration-200 rounded-sm"
          >
            Get in Touch
          </a>
          <a
            href="/resume.pdf"
            download="ShivamSharma_Resume.pdf"
            className="px-6 py-3 border border-[#2a2a2a] text-[#a8a8a8] text-sm font-medium tracking-wide hover:border-[#e8ff47]/50 hover:text-[#e8ff47] transition-all duration-200 rounded-sm flex items-center gap-2"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v8M4 6l3 3 3-3M2 10v2a1 1 0 001 1h8a1 1 0 001-1v-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Resume
          </a>
  
        </div>
      </div>

      {/* Scroll hint */}
      <div className="mt-20 flex items-center gap-3">
        <div className="w-px h-12 bg-gradient-to-b from-[#1e1e1e] to-transparent" />
        <span className="font-mono text-xs text-[#3a3a3a] tracking-widest rotate-0">scroll</span>
      </div>
    </section>
  )
}
