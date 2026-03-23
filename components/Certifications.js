'use client'
import { useScrollReveal } from '../hooks/useScrollReveal'

const certifications = [
  {
    title: '100 Days of Code: The Complete Python Pro Bootcamp',
    issuer: 'Udemy',
    date: 'Sept 2025',
    credentialId: 'UC-d319bfeb-327c-497f-a3cd-a4ac7e6e96e6',
    link: 'https://drive.google.com/file/d/1jDSyxWPF8tIuCKFOZO2NbohyzLI9yYsb/view?usp=sharing',
    tags: ['ML', 'Python'],
  },
  {
    title: 'Full-Stack Development',
    issuer: 'CipherSchools',
    date: 'July 2025',
    credentialId: 'CSW2025-12809',
    link: 'https://drive.google.com/file/d/10apMnsEpSDrx5ZFpdb3yruBjfdM_h_JQ/view?usp=sharing',
    tags: ['MERN', 'Frontend', 'Backend', 'Web Development'],
  },
  {
    title: 'Git and GitHub',
    issuer: 'CipherSchools',
    date: 'Sept 2025',
    credentialId: 'CSW2025-15374',
    link: 'https://drive.google.com/file/d/1NWn_dSRYV3nbFI34VEWX4d7lltHneij7/view?usp=sharing',
    tags: ['Git', 'GitHub', 'DevOps', 'Version Control'],
  },
  {
    title: 'Networking Basics',
    issuer: 'CISCO',
    date: 'Sept 2025',
    credentialId: 'NA',
    link: 'https://drive.google.com/file/d/1pAF2rUSQvwgcmq6BkI00aGFKlVqUx1DV/view?usp=sharing',
    tags: ['Computer Networking', 'Core CSE'],
  },
  {
    title: 'Data Structures and Algorithm',
    issuer: 'NeoColab',
    date: 'Dec 2024',
    credentialId: '14aI4Ae0Af0Cg20h8',
    link: 'https://drive.google.com/file/d/1Gz0YJMsiuKA5XKxJSwnpS4Cf6Z6h-R_X/view?usp=sharing',
    tags: ['DSA', 'Data Structure', 'Algorithms'],
  },
  {
    title: 'Digital Systems: From Logic Gates to Processors',
    issuer: 'Coursera',
    date: 'Nov 2024',
    credentialId: '3MD1YCVIWSWR',
    link: 'https://drive.google.com/file/d/1qWMgzSvt8YDeq6SaMSZG-xaIV4G4cMg7/view?usp=sharing',
    tags: ['Computer Architecture', 'Logic Gates', 'Processors', 'Digital Systems'],
  },
]

export default function Certifications() {
  const headerRef = useScrollReveal()

  return (
    <section id="certifications" className="max-w-5xl mx-auto px-6 py-24 border-t border-[#1e1e1e]">
      {/* Header */}
      <div ref={headerRef} className="animate-on-scroll flex items-end justify-between mb-14">
        <div>
          <p className="font-mono text-xs tracking-widest uppercase text-[#e8ff47] mb-2">05</p>
          <h2 className="text-3xl text-[#f0f0f0]" style={{ fontFamily: 'var(--font-display)' }}>
            Certifications
          </h2>
          <p className="text-sm text-[#6b6b6b] mt-3 font-light max-w-sm leading-relaxed">
            Verified credentials from recognised platforms and institutions.
          </p>
        </div>
        <span className="font-mono text-xs text-[#3a3a3a] hidden md:block">
          {certifications.length} certificates
        </span>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {certifications.map((cert, i) => (
          <CertCard key={cert.credentialId} cert={cert} delay={i * 70} />
        ))}
      </div>
    </section>
  )
}

function CertCard({ cert, delay }) {
  const ref = useScrollReveal(delay)

  return (
    <div
      ref={ref}
      className="animate-on-scroll group relative border border-[#1e1e1e] rounded-sm p-5 hover:border-[#2a2a2a] hover:bg-[#111111] transition-all duration-300 flex flex-col justify-between gap-4"
    >
      {/* Top */}
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          {/* Certificate icon */}
          <div className="w-8 h-8 rounded-sm bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center shrink-0 group-hover:border-[#e8ff47]/30 transition-colors duration-300">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="2" width="9" height="10" rx="1" stroke="#6b6b6b" strokeWidth="1"/>
              <path d="M4 6h5M4 8h3" stroke="#6b6b6b" strokeWidth="1" strokeLinecap="round"/>
              <circle cx="11" cy="10" r="2.5" fill="#0a0a0a" stroke="#e8ff47" strokeWidth="0.8"/>
              <path d="M10.3 10l.5.5.9-.9" stroke="#e8ff47" strokeWidth="0.7" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Verify link */}
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-[#3a3a3a] hover:text-[#e8ff47] transition-colors opacity-0 group-hover:opacity-100 duration-200"
          >
            Verify ↗
          </a>
        </div>

        <h3 className="text-[#f0f0f0] text-sm font-medium leading-snug mb-1 group-hover:text-white transition-colors">
          {cert.title}
        </h3>
        <p className="text-xs text-[#6b6b6b] font-light">{cert.issuer}</p>
      </div>

      {/* Bottom */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-3">
          {cert.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] px-2 py-0.5 bg-[#0a0a0a] group-hover:bg-[#111111] border border-[#1e1e1e] text-[#3a3a3a] rounded-sm transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#1e1e1e]">
          <span className="font-mono text-[10px] text-[#3a3a3a]">{cert.date}</span>
          <span className="font-mono text-[10px] text-[#2a2a2a] group-hover:text-[#3a3a3a] transition-colors">
            ID: {cert.credentialId}
          </span>
        </div>
      </div>
    </div>
  )
}