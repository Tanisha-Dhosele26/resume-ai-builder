import { Moon, Sun, FileText, ExternalLink } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

export default function Header() {
  const { state, dispatch } = useResume()

  return (
    <header className="sticky top-0 z-50 glass border-b border-slate-200 dark:border-slate-800 px-4 py-3">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">

        {/* ── Brand / Logo ── */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-violet-500 flex items-center justify-center shadow">
            <FileText className="w-4 h-4 text-white" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold leading-tight text-gradient truncate">
              ResumeAI
            </h1>
            <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 leading-tight hidden sm:block">
              ATS Friendly Resume Builder
            </p>
          </div>
        </div>

        {/* ── Right controls ── */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">

          {/* "Built for Digital Heroes" button */}
          <a
            id="digital-heroes-btn"
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold
                       bg-gradient-to-r from-violet-500 to-brand-500 text-white shadow-sm
                       hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <span>✨</span>
            <span>Built for Digital Heroes</span>
            <ExternalLink className="w-3 h-3" />
          </a>

          {/* Mobile: icon-only Digital Heroes link */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            title="Built for Digital Heroes"
            className="sm:hidden flex items-center justify-center w-8 h-8 rounded-lg
                       bg-gradient-to-br from-violet-500 to-brand-500 text-white shadow-sm
                       hover:opacity-90 transition-all duration-200"
          >
            <ExternalLink className="w-4 h-4" />
          </a>

          {/* Dark mode toggle */}
          <button
            id="dark-mode-toggle"
            onClick={() => dispatch({ type: 'TOGGLE_DARK_MODE' })}
            title={state.darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200
                       dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300
                       hover:bg-slate-50 dark:hover:bg-slate-700 hover:scale-105 active:scale-95
                       transition-all duration-200 shadow-sm"
          >
            {state.darkMode
              ? <Sun  className="w-4 h-4 text-amber-400" />
              : <Moon className="w-4 h-4 text-brand-500" />
            }
          </button>
        </div>

      </div>
    </header>
  )
}
