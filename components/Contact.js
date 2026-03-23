'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useState } from 'react'

const socials = [
  { label: 'GitHub', href: 'https://github.com/shivamsharma3435', handle: '@shivamsharma3435' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/shivam-sharma3435/', handle: 'shivam-sharma3435' },
  { label: 'Email', href: 'mailto:shivamiit007@gmail.com', handle: 'shivamiit007@gmail.com' },
  { label: 'Twitter', href: 'https://x.com/shivamsharma343', handle: '@shivamsharma343' },
]

export default function Contact() {
  const ref = useScrollReveal()
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('shivamiit007@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      <div ref={ref} className="animate-on-scroll">
        <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">07</p>
        <h2
          className="text-4xl sm:text-5xl text-[#f0f0f0] mb-6 max-w-lg leading-tight"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Let&apos;s build something great.
        </h2>
        <p className="text-[#6b6b6b] font-light text-base max-w-md leading-relaxed mb-12">
          Open to internships, freelance projects, research collaborations, and general conversations
          about ML, DevOps, or web development.
        </p>

        <div className="grid sm:grid-cols-2 gap-3 mb-12 max-w-lg">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-4 py-3 border border-[#1e1e1e] rounded-sm hover:border-[#2a2a2a] hover:bg-[#111111] transition-all duration-200 group"
            >
              <span className="text-xs font-mono tracking-wider text-[#3a3a3a] group-hover:text-[#e8ff47] transition-colors">
                {s.label}
              </span>
              <span className="text-xs text-[#6b6b6b] group-hover:text-[#a8a8a8] transition-colors">
                {s.handle}
              </span>
            </a>
          ))}
        </div>

        <button
          onClick={copyEmail}
          className="font-mono text-sm text-[#6b6b6b] hover:text-[#e8ff47] transition-colors flex items-center gap-2"
        >
          <span>{copied ? '✓ Copied!' : 'Copy email address'}</span>
        </button>
      </div>
    </section>
  )
}
