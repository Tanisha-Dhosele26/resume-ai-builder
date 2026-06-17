import { useEffect, useState } from 'react'

function getScoreColor(score) {
  if (score >= 75) return { bar: 'from-emerald-400 to-green-500',  text: 'text-emerald-600 dark:text-emerald-400', label: 'Excellent' }
  if (score >= 50) return { bar: 'from-amber-400 to-yellow-500',   text: 'text-amber-600 dark:text-amber-400',   label: 'Good'      }
  if (score >= 25) return { bar: 'from-orange-400 to-amber-500',   text: 'text-orange-600 dark:text-orange-400', label: 'Fair'      }
  return           { bar: 'from-red-400 to-rose-500',              text: 'text-red-600 dark:text-red-400',       label: 'Weak'      }
}

export default function ScoreBar({ score = 0, animated = true }) {
  const [displayScore, setDisplayScore] = useState(animated ? 0 : score)
  const { bar, text, label } = getScoreColor(score)

  // Animate score counter
  useEffect(() => {
    if (!animated) { setDisplayScore(score); return }
    let start = 0
    const duration = 900
    const step = Math.ceil(score / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= score) { setDisplayScore(score); clearInterval(timer) }
      else setDisplayScore(start)
    }, 16)
    return () => clearInterval(timer)
  }, [score, animated])

  return (
    <div className="space-y-2">
      {/* Score label row */}
      <div className="flex items-end justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          ATS Score
        </span>
        <div className="flex items-baseline gap-1.5">
          <span className={`text-3xl font-extrabold tabular-nums ${text}`}>
            {displayScore}
          </span>
          <span className="text-sm text-slate-400 dark:text-slate-500 font-medium">/ 100</span>
          <span className={`text-xs font-bold ml-1 ${text}`}>{label}</span>
        </div>
      </div>

      {/* Progress bar track */}
      <div className="h-3 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${bar} transition-all duration-700 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>

      {/* Score range hints */}
      <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-600 font-mono">
        <span>0</span>
        <span className="text-orange-400">25 Fair</span>
        <span className="text-amber-400">50 Good</span>
        <span className="text-emerald-400">75 Excellent</span>
        <span>100</span>
      </div>
    </div>
  )
}
