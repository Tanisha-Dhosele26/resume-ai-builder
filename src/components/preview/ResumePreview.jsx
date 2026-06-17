import { useResume } from '../../context/ResumeContext'
import ClassicTemplate from './templates/ClassicTemplate'
import ModernTemplate  from './templates/ModernTemplate'

// ─── SectionBlock (inlined) ───────────────────────────────────────────────────
// Reusable section heading + divider used inside both templates
export function SectionBlock({ title, children, className = '' }) {
  return (
    <div className={`mb-4 ${className}`}>
      <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-300 pb-1 mb-2">
        {title}
      </h2>
      {children}
    </div>
  )
}

// ─── ResumePreview ────────────────────────────────────────────────────────────
export default function ResumePreview() {
  const { state } = useResume()
  const { resumeData, activeTemplate } = state

  const isEmpty = !resumeData.personal.name && !resumeData.summary && resumeData.skills.length === 0

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center
                      rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700
                      text-slate-400 dark:text-slate-500">
        <span className="text-4xl mb-3">📄</span>
        <p className="text-sm font-medium">Your resume preview will appear here.</p>
        <p className="text-xs mt-1">Start filling in the form on the left.</p>
      </div>
    )
  }

  return (
    <div
      id="resume-preview"
      className="bg-white shadow-xl rounded-lg overflow-hidden"
      style={{ minHeight: '1056px' }} // approximate A4 height at 96dpi
    >
      {activeTemplate === 'modern'
        ? <ModernTemplate  data={resumeData} />
        : <ClassicTemplate data={resumeData} />
      }
    </div>
  )
}
