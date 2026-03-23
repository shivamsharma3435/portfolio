export default function Footer() {
  return (
    <footer className="max-w-5xl mx-auto px-6 py-8 border-t border-[#1e1e1e]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-[#3a3a3a]">
          © {new Date().getFullYear()} Shivam Sharma . All rights reserved.
        </p>
        <p className="font-mono text-xs text-[#3a3a3a]">
          Built with Next.js & Tailwind CSS · Deployed on Vercel
        </p>
      </div>
    </footer>
  )
}
