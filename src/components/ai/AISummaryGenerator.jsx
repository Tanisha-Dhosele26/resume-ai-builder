import { useState } from 'react'
import { Sparkles, Loader2, ClipboardCheck } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'
import { generateSummary } from '../../utils/summaryGenerator'

export default function AISummaryGenerator() {
  const { state, dispatch } = useResume()

  const [role,      setRole]      = useState('')
  const [skills,    setSkills]    = useState('')
  const [loading,   setLoading]   = useState(false)
  const [output,    setOutput]    = useState(state.generatedSummary || '')
  const [copied,    setCopied]    = useState(false)

  const handleGenerate = async () => {
    if (!role.trim()) return
    setLoading(true)
    setOutput('')
    try {
      const result = await generateSummary(role.trim(), skills.trim())
      setOutput(result)
      dispatch({ type: 'SET_GENERATED_SUMMARY', payload: result })
    } finally {
      setLoading(false)
    }
  }

  const handleUse = () => {
    if (!output) return
    dispatch({ type: 'UPDATE_SUMMARY', payload: output })
    dispatch({ type: 'SET_GENERATED_SUMMARY', payload: output })
  }

  const handleCopy = async () => {
    if (!output) return
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="animate-slide-up space-y-4">
      <h2 className="section-heading">
        <Sparkles className="w-5 h-5 text-brand-500" />
        AI Summary Generator
      </h2>

      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        Enter your target role and key skills to generate a professional summary.
        Real AI integration can be plugged in later — the interface stays the same.
      </p>

      {/* Inputs */}
      <div className="space-y-3">
        <div>
          <label htmlFor="ai-role" className="form-label">Target Role *</label>
          <input
            id="ai-role"
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Full Stack Developer, Data Analyst"
            className="input-field"
          />
        </div>

        <div>
          <label htmlFor="ai-skills" className="form-label">Key Skills (comma-separated)</label>
          <input
            id="ai-skills"
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="e.g. React, Python, AWS, Agile"
            className="input-field"
          />
        </div>
      </div>

      {/* Generate button */}
      <button
        id="generate-summary-btn"
        onClick={handleGenerate}
        disabled={!role.trim() || loading}
        className="btn-primary w-full justify-center"
      >
        {loading
          ? <><Loader2 className="w-4 h-4 animate-spin" /> Generating…</>
          : <><Sparkles className="w-4 h-4" /> ✨ Generate Summary</>
        }
      </button>

      {/* Output */}
      {output && (
        <div className="animate-fade-in space-y-2">
          <div className="relative">
            <textarea
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              rows={6}
              className="textarea-field pr-10 bg-brand-50 dark:bg-brand-900/20
                         border-brand-200 dark:border-brand-800"
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              id="use-summary-btn"
              onClick={handleUse}
              className="btn-primary flex-1 justify-center"
            >
              <ClipboardCheck className="w-4 h-4" />
              Use This Summary
            </button>
            <button
              onClick={handleCopy}
              className="btn-secondary px-4"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
          </div>

          <p className="text-[11px] text-slate-400 dark:text-slate-500 text-center">
            You can edit the generated text above before using it.
          </p>
        </div>
      )}

      {/* AI integration note */}
      <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
        <p className="text-[11px] text-slate-400 dark:text-slate-500 leading-relaxed">
          🔌 <strong className="text-slate-500 dark:text-slate-400">AI-Ready Architecture:</strong> To plug in OpenAI or Gemini,
          replace the function body in <code className="font-mono bg-slate-200 dark:bg-slate-700 px-1 rounded">utils/summaryGenerator.js</code> — 
          no component changes needed.
        </p>
      </div>
    </div>
  )
}
