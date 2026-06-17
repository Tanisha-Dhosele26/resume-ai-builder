import { FileText, AlertCircle } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

const MIN_LENGTH = 50
const MAX_LENGTH = 600

export default function ProfessionalSummary() {
  const { state, dispatch } = useResume()
  const summary = state.resumeData.summary

  const handleChange = (e) => {
    dispatch({ type: 'UPDATE_SUMMARY', payload: e.target.value })
  }

  const charCount  = summary.length
  const isTooShort = charCount > 0 && charCount < MIN_LENGTH
  const isGood     = charCount >= MIN_LENGTH

  return (
    <div className="animate-slide-up">
      <h2 className="section-heading">
        <FileText className="w-5 h-5 text-brand-500" />
        Professional Summary
      </h2>

      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3 leading-relaxed">
        Write a compelling 2–4 sentence overview of your experience, key skills, and career goals.
        ATS systems score summaries that are at least <strong>{MIN_LENGTH} characters</strong>.
      </p>

      <div className="relative">
        <textarea
          id="professional-summary"
          value={summary}
          onChange={handleChange}
          placeholder="Results-driven software engineer with 5+ years of experience building scalable web applications. Proficient in React, Node.js, and cloud infrastructure. Passionate about clean code, performance optimization, and delivering exceptional user experiences..."
          rows={7}
          maxLength={MAX_LENGTH}
          className={`textarea-field ${
            isTooShort
              ? 'border-amber-400 focus:ring-amber-400 dark:border-amber-600'
              : isGood
              ? 'border-emerald-400 focus:ring-emerald-400 dark:border-emerald-600'
              : ''
          }`}
        />

        {/* Character counter badge */}
        <span
          className={`absolute bottom-3 right-3 text-[10px] font-mono px-1.5 py-0.5 rounded
            ${charCount > MAX_LENGTH * 0.9
              ? 'bg-red-100 text-red-600 dark:bg-red-900/40 dark:text-red-400'
              : 'bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
            }`}
        >
          {charCount}/{MAX_LENGTH}
        </span>
      </div>

      {/* Validation hints */}
      {isTooShort && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-amber-600 dark:text-amber-400">
          <AlertCircle className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
          <span>Summary is too short. Add more detail to improve your ATS score.</span>
        </div>
      )}
      {isGood && (
        <div className="mt-2 flex items-start gap-1.5 text-xs text-emerald-600 dark:text-emerald-400">
          <span className="text-sm">✓</span>
          <span>Great! Your summary meets ATS length requirements.</span>
        </div>
      )}

      {/* Tip box */}
      <div className="mt-4 p-3 rounded-lg bg-brand-50 dark:bg-brand-900/20 border border-brand-100 dark:border-brand-800">
        <p className="text-xs font-semibold text-brand-700 dark:text-brand-400 mb-1">💡 Pro Tip</p>
        <p className="text-xs text-brand-600 dark:text-brand-500 leading-relaxed">
          Use the <strong>AI Summary Generator</strong> section to auto-generate a professional summary
          based on your target role and skills, then paste it here or use "Use This Summary".
        </p>
      </div>
    </div>
  )
}
