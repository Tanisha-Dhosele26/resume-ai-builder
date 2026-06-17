import { Heart, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3">
      <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">

        {/* Left — author credit */}
        <div className="flex items-center gap-1.5">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-red-500 fill-red-500" />
          <span>by</span>
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            Tanisha Dhosele
          </span>
        </div>

        {/* Center — app name */}
        <div className="font-medium text-slate-400 dark:text-slate-500 hidden sm:block">
          ResumeAI – ATS Friendly Resume Builder
        </div>

        {/* Right — Digital Heroes link */}
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 hover:text-brand-500 transition-colors duration-200"
        >
          <span>Built for Digital Heroes</span>
          <ExternalLink className="w-3 h-3" />
        </a>

      </div>
    </footer>
  )
}
