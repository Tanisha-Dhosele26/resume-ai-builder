import { Briefcase, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react'
import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'

// ─── ExperienceItem (inlined) ─────────────────────────────────────────────────
function ExperienceItem({ experience, onUpdate, onRemove }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="card mb-3 last:mb-0">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
            {experience.role || (
              <span className="text-slate-400 dark:text-slate-500 font-normal italic">Untitled Role</span>
            )}
          </h3>
          {experience.company && (
            <p className="text-xs text-slate-400 dark:text-slate-500 truncate">{experience.company}</p>
          )}
        </div>
        <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200
                       hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
          <button onClick={onRemove} className="btn-danger" title="Remove experience">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {!collapsed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fade-in">
          {/* Company */}
          <div>
            <label className="form-label">Company / Organisation</label>
            <input
              type="text"
              value={experience.company}
              onChange={(e) => onUpdate('company', e.target.value)}
              placeholder="Google, Inc."
              className="input-field"
            />
          </div>

          {/* Role */}
          <div>
            <label className="form-label">Job Title / Role</label>
            <input
              type="text"
              value={experience.role}
              onChange={(e) => onUpdate('role', e.target.value)}
              placeholder="Senior Software Engineer"
              className="input-field"
            />
          </div>

          {/* Duration */}
          <div className="sm:col-span-2">
            <label className="form-label">Duration</label>
            <input
              type="text"
              value={experience.duration}
              onChange={(e) => onUpdate('duration', e.target.value)}
              placeholder="Jan 2022 – Present"
              className="input-field"
            />
          </div>

          {/* Bullet points */}
          <div className="sm:col-span-2">
            <label className="form-label">Key Achievements / Responsibilities</label>
            <textarea
              value={experience.bullets}
              onChange={(e) => onUpdate('bullets', e.target.value)}
              placeholder={`• Led a team of 5 engineers to deliver a microservices platform, reducing latency by 40%\n• Architected and deployed CI/CD pipelines using GitHub Actions and Docker\n• Mentored junior developers and conducted weekly code reviews`}
              rows={5}
              className="textarea-field font-mono text-xs leading-relaxed"
            />
            <p className="mt-1 text-[10px] text-slate-400 dark:text-slate-500">
              Start each point with a bullet • and use strong action verbs for better ATS scoring.
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Experience list ──────────────────────────────────────────────────────────
export default function Experience() {
  const { state, dispatch } = useResume()
  const experience = state.resumeData.experience

  const addExperience = () => dispatch({ type: 'ADD_EXPERIENCE' })

  const updateExperience = (id, key, value) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      payload: { id, data: { [key]: value } },
    })
  }

  const removeExperience = (id) => {
    dispatch({ type: 'REMOVE_EXPERIENCE', payload: id })
  }

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-heading mb-0">
          <Briefcase className="w-5 h-5 text-brand-500" />
          Experience
        </h2>
        <button
          id="add-experience-btn"
          onClick={addExperience}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          Add Experience
        </button>
      </div>

      {experience.length === 0 ? (
        <div className="text-center py-10 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
          <Briefcase className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-400 dark:text-slate-500">No experience entries yet.</p>
          <button
            onClick={addExperience}
            className="mt-3 text-sm text-brand-500 hover:text-brand-600 font-medium transition-colors"
          >
            + Add your first role
          </button>
        </div>
      ) : (
        <div>
          {experience.map((exp) => (
            <ExperienceItem
              key={exp.id}
              experience={exp}
              onUpdate={(key, value) => updateExperience(exp.id, key, value)}
              onRemove={() => removeExperience(exp.id)}
            />
          ))}
        </div>
      )}

      {experience.length > 0 && (
        <button
          onClick={addExperience}
          className="mt-3 w-full py-2.5 rounded-lg border-2 border-dashed border-slate-200
                     dark:border-slate-700 text-sm text-slate-400 dark:text-slate-500
                     hover:border-brand-400 hover:text-brand-500 transition-all duration-200"
        >
          <Plus className="w-4 h-4 inline mr-1" /> Add Another Role
        </button>
      )}
    </div>
  )
}
