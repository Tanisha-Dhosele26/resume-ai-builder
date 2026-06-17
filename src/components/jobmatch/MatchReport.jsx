import { X, TrendingUp } from 'lucide-react'

function ScoreCircle({ percent }) {
  const color =
    percent >= 70 ? '#10b981' :
    percent >= 45 ? '#f59e0b' :
                    '#ef4444'

  const radius        = 42
  const circumference = 2 * Math.PI * radius
  const offset        = circumference - (percent / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-1">
      <svg width="110" height="110" viewBox="0 0 110 110">
        {/* Track */}
        <circle cx="55" cy="55" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="10" className="dark:stroke-slate-700" />
        {/* Progress */}
        <circle
          cx="55" cy="55" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 55 55)"
          style={{ transition: 'stroke-dashoffset 0.8s ease' }}
        />
        {/* Percentage text */}
        <text x="55" y="50" textAnchor="middle" fontSize="22" fontWeight="800" fill={color} dominantBaseline="middle">
          {Math.round(percent)}%
        </text>
        <text x="55" y="70" textAnchor="middle" fontSize="9" fill="#94a3b8" fontWeight="500">
          MATCH
        </text>
      </svg>
      <span className="text-xs font-semibold" style={{ color }}>
        {percent >= 70 ? '🎯 Great Match' : percent >= 45 ? '⚠️ Partial Match' : '❌ Low Match'}
      </span>
    </div>
  )
}

export default function MatchReport({ result, onClear }) {
  const { matchPercent, matched, missing } = result

  return (
    <div className="card space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-brand-500" />
          <p className="text-sm font-bold text-slate-700 dark:text-slate-200">Match Report</p>
        </div>
        <button
          onClick={onClear}
          className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50
                     dark:hover:bg-red-900/20 transition-all"
          title="Clear results"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Score circle */}
      <div className="flex justify-center">
        <ScoreCircle percent={matchPercent} />
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900">
          <p className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">{matched.length}</p>
          <p className="text-[11px] text-emerald-600 dark:text-emerald-500 font-medium">Keywords Matched</p>
        </div>
        <div className="p-2 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900">
          <p className="text-lg font-extrabold text-red-600 dark:text-red-400">{missing.length}</p>
          <p className="text-[11px] text-red-600 dark:text-red-500 font-medium">Keywords Missing</p>
        </div>
      </div>

      {/* Matched keywords */}
      {matched.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-500 mb-2">
            ✓ Matched Keywords
          </p>
          <div className="flex flex-wrap gap-1.5">
            {matched.map((kw, i) => (
              <span key={i} className="chip-green">{kw}</span>
            ))}
          </div>
        </div>
      )}

      {/* Missing keywords */}
      {missing.length > 0 && (
        <div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-600 dark:text-red-500 mb-2">
            ✗ Missing Keywords — Add These to Your Resume
          </p>
          <div className="flex flex-wrap gap-1.5">
            {missing.map((kw, i) => (
              <span key={i} className="chip-red">{kw}</span>
            ))}
          </div>
        </div>
      )}

      <p className="text-[10px] text-slate-400 dark:text-slate-600 text-center leading-relaxed">
        Add missing keywords naturally into your skills, summary, or experience sections.
      </p>
    </div>
  )
}
