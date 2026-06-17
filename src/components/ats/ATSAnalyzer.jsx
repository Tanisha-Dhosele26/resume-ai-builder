import { BarChart3, CheckCircle2, AlertCircle, XCircle } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'
import ScoreBar from './ScoreBar'
import { calculateATSScore } from '../../utils/atsScorer'

function SuggestionItem({ type, text }) {
  if (type === 'success') return (
    <li className="flex items-start gap-2 text-xs text-emerald-700 dark:text-emerald-400">
      <CheckCircle2 className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
      <span>{text}</span>
    </li>
  )
  if (type === 'warning') return (
    <li className="flex items-start gap-2 text-xs text-amber-700 dark:text-amber-400">
      <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
      <span>{text}</span>
    </li>
  )
  return (
    <li className="flex items-start gap-2 text-xs text-red-700 dark:text-red-400">
      <XCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
      <span>{text}</span>
    </li>
  )
}

export default function ATSAnalyzer() {
  const { state } = useResume()
  const { score, suggestions, breakdown } = calculateATSScore(state.resumeData)

  return (
    <div className="animate-slide-up space-y-5">
      <h2 className="section-heading">
        <BarChart3 className="w-5 h-5 text-brand-500" />
        ATS Score Analyzer
      </h2>

      {/* Score bar */}
      <div className="card">
        <ScoreBar score={score} animated />
      </div>

      {/* Score breakdown */}
      <div className="card space-y-2">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
          Score Breakdown
        </p>
        {breakdown.map(({ label, earned, max, passed }) => (
          <div key={label}>
            <div className="flex justify-between items-center mb-0.5">
              <span className={`text-xs font-medium ${passed ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 dark:text-slate-500'}`}>
                {label}
              </span>
              <span className={`text-xs font-bold tabular-nums ${passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}`}>
                {earned}/{max}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  passed ? 'bg-emerald-400' : 'bg-slate-300 dark:bg-slate-700'
                }`}
                style={{ width: `${(earned / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      <div className="card">
        <p className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-3">
          Suggestions
        </p>
        <ul className="space-y-2.5">
          {suggestions.map((s, i) => (
            <SuggestionItem key={i} type={s.type} text={s.text} />
          ))}
        </ul>
        {suggestions.length === 0 && (
          <p className="text-xs text-emerald-600 dark:text-emerald-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Your resume looks great — no suggestions!
          </p>
        )}
      </div>

      {/* Info note */}
      <p className="text-[11px] text-slate-400 dark:text-slate-600 text-center leading-relaxed">
        ATS scores are estimates based on content completeness and keyword presence.
        Actual ATS results vary by employer system.
      </p>
    </div>
  )
}
