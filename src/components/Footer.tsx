export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-600 text-sm font-mono">
          Designed & built by <span className="text-purple-500">Shivangi Sharma</span>
        </p>
        <p className="text-slate-700 text-xs">
          Built with React · Tailwind CSS · Framer Motion · Vite · Vercel
        </p>
      </div>
    </footer>
  )
}
