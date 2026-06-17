import { Download, Layers } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'
import ResumePreview from './ResumePreview'
import { exportToPDF } from '../../utils/pdfExport'

const TEMPLATES = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern',  label: 'Modern'  },
]

export default function PreviewPanel() {
  const { state, dispatch } = useResume()
  const { activeTemplate } = state

  const handleDownload = () => exportToPDF('resume-preview', state.resumeData.personal.name)

  return (
    <div className="flex flex-col h-full">

      {/* ── Toolbar ── */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex-shrink-0">

        {/* Template switcher */}
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-slate-400" />
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mr-1">
            Template
          </span>
          <div className="flex rounded-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                id={`template-${t.id}`}
                onClick={() => dispatch({ type: 'SET_TEMPLATE', payload: t.id })}
                className={`px-3 py-1.5 text-xs font-semibold transition-all duration-200
                  ${activeTemplate === t.id
                    ? 'bg-brand-600 text-white'
                    : 'bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Download button */}
        <button
          id="download-pdf-btn"
          onClick={handleDownload}
          className="btn-primary"
        >
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      {/* ── Resume preview area ── */}
      <div className="flex-1 overflow-y-auto p-6 flex justify-center">
        <div className="w-full max-w-[800px]">
          <ResumePreview />
        </div>
      </div>
    </div>
  )
}
