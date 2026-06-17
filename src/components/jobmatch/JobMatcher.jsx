import { useState } from 'react'
import { Search, Loader2, X } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'
import { analyzeMatch } from '../../utils/jobMatcher'
import MatchReport from './MatchReport'

export default function JobMatcher() {
  const { state, dispatch } = useResume()
  const [jd,      setJd]      = useState('')
  const [loading, setLoading] = useState(false)

  const result = state.jobMatchResult

  const handleAnalyze = async () => {
    if (!jd.trim()) return
    setLoading(true)
    // Small delay for UX feedback
    await new Promise((r) => setTimeout(r, 600))
    const matchResult = analyzeMatch(state.resumeData, jd)
    dispatch({ type: 'SET_JOB_MATCH', payload: matchResult })
    setLoading(false)
  }

  const handleClear = () => {
    dispatch({ type: 'CLEAR_JOB_MATCH' })
    setJd('')
  }

  return (
    <div className="animate-slide-up space-y-4">
      <h2 className="section-heading">
        <Search className="w-5 h-5 text-brand-500" />
        Job Description Match Analyzer
      </h2>

      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
        Paste a job description below. We'll compare it against your resume content
        and show your match percentage plus missing keywords to add.
      </p>

      {/* JD Textarea */}
      <div>
        <label htmlFor="job-description" className="form-label">
          Job Description
        </label>
        <textarea
          id="job-description"
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          placeholder="Paste the full job description here…&#10;&#10;Example:&#10;We are looking for a skilled React developer with experience in TypeScript, REST APIs, and Agile methodologies. The candidate should have strong knowledge of state management, testing with Jest, and CI/CD pipelines..."
          rows={9}
          className="textarea-field text-xs"
        />
        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-slate-400 dark:text-slate-500">
            {jd.length} characters
          </span>
          {jd && (
            <button
              onClick={() => setJd('')}
              className="text-[10px] text-slate-400 hover:text-red-500 transition-colors flex items-center gap-1"
            >
              <X className="w-3 h-3" /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Analyze button */}
      <button
        id="analyze-match-btn"
        onClick={handleAnalyze}
        disabled={!jd.trim() || loading}
        className="btn-primary w-full justify-center"
      >
        {loading
          ? <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing…</>
          : <><Search className="w-4 h-4" /> Analyze Match</>
        }
      </button>

      {/* Results */}
      {result && (
        <div className="animate-fade-in">
          <MatchReport result={result} onClear={handleClear} />
        </div>
      )}
    </div>
  )
}
