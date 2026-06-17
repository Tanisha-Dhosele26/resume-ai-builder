import { useState } from 'react'
import { Wrench, Plus, X } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

const SUGGESTED_SKILLS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python',
  'SQL', 'Git', 'Docker', 'AWS', 'REST APIs',
  'Tailwind CSS', 'MongoDB', 'GraphQL', 'Figma', 'Agile',
]

export default function Skills() {
  const { state, dispatch } = useResume()
  const skills = state.resumeData.skills

  const [inputValue, setInputValue] = useState('')

  const addSkill = (skill) => {
    const trimmed = skill.trim()
    if (!trimmed) return
    if (skills.map((s) => s.toLowerCase()).includes(trimmed.toLowerCase())) return
    dispatch({ type: 'SET_SKILLS', payload: [...skills, trimmed] })
    setInputValue('')
  }

  const removeSkill = (index) => {
    dispatch({
      type: 'SET_SKILLS',
      payload: skills.filter((_, i) => i !== index),
    })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addSkill(inputValue)
    }
    if (e.key === 'Backspace' && !inputValue && skills.length > 0) {
      removeSkill(skills.length - 1)
    }
  }

  const availableSuggestions = SUGGESTED_SKILLS.filter(
    (s) => !skills.map((sk) => sk.toLowerCase()).includes(s.toLowerCase())
  )

  return (
    <div className="animate-slide-up">
      <h2 className="section-heading">
        <Wrench className="w-5 h-5 text-brand-500" />
        Skills
      </h2>

      {/* Input */}
      <div className="flex gap-2 mb-3">
        <input
          id="skill-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a skill and press Enter or comma…"
          className="input-field flex-1"
        />
        <button
          id="add-skill-btn"
          onClick={() => addSkill(inputValue)}
          disabled={!inputValue.trim()}
          className="btn-primary px-3"
          title="Add skill"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Skill chips */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4 p-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 min-h-[52px]">
          {skills.map((skill, index) => (
            <span key={index} className="chip group">
              {skill}
              <button
                onClick={() => removeSkill(index)}
                title={`Remove ${skill}`}
                className="ml-0.5 rounded-full text-brand-400 hover:text-red-500 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      )}

      {skills.length === 0 && (
        <div className="mb-4 p-3 rounded-lg bg-slate-100 dark:bg-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
          No skills added yet. Type above or click a suggestion below.
        </div>
      )}

      {/* Skill count badge */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
          Quick Add Suggestions
        </p>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full
          ${skills.length >= 5
            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400'
            : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400'
          }`}
        >
          {skills.length} skill{skills.length !== 1 ? 's' : ''} {skills.length >= 5 ? '✓' : '(min 5 for ATS)'}
        </span>
      </div>

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2">
        {availableSuggestions.map((s) => (
          <button
            key={s}
            onClick={() => addSkill(s)}
            className="px-3 py-1 rounded-full text-xs font-medium border border-dashed
                       border-slate-300 dark:border-slate-600 text-slate-500 dark:text-slate-400
                       hover:border-brand-400 hover:text-brand-600 dark:hover:text-brand-400
                       hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all duration-150"
          >
            + {s}
          </button>
        ))}
      </div>
    </div>
  )
}
