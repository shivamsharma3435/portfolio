'use client'
import { useState, useEffect } from 'react'

const links = ['About', 'Skills', 'Projects', 'Training', 'Certifications', 'Education', 'Contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1e1e1e]' : ''
      }`}
    >
      <nav className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
        <a
          href="https://github.com/shivamsharma3435"
          className="font-mono text-sm text-[#e8ff47] tracking-widest uppercase hover:opacity-70 transition-opacity"
        >
          Sh<span className="text-[#6b6b6b]">.dev</span>
        </a>
        {/* <span className="text-[#e8ff47]">Arjun</span> */}
        

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-xs tracking-widest uppercase text-[#6b6b6b] hover:text-[#f0f0f0] transition-colors duration-200"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <a 
          href="/resume.pdf"
          download="ShivamSharma_Resume.pdf"
          className="hidden md:flex items-center gap-1.5 px-4 py-1.5 border border-[#2a2a2a] text-xs font-mono tracking-wider text-[#6b6b6b] hover:border-[#e8ff47]/50 hover:text-[#e8ff47] transition-all duration-200 rounded-sm"
        >
          <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
            <path d="M7 1v8M4 6l3 3 3-3M2 10v2a1 1 0 001 1h8a1 1 0 001-1v-2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
            Resume
        </a>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-px bg-[#f0f0f0] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-px bg-[#f0f0f0] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-px bg-[#f0f0f0] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#111111] border-t border-[#1e1e1e] px-6 py-6">
          <ul className="flex flex-col gap-5">
            {links.map((link) => (
              <li key={link}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm tracking-widest uppercase text-[#6b6b6b] hover:text-[#f0f0f0] transition-colors"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
