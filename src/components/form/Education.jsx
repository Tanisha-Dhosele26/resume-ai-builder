import { GraduationCap } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

const FIELDS = [
  { key: 'institution', label: 'Institution / University', placeholder: 'Massachusetts Institute of Technology', span: 2 },
  { key: 'degree',      label: 'Degree & Field of Study',  placeholder: 'B.Sc. Computer Science', span: 2 },
  { key: 'year',        label: 'Graduation Year',          placeholder: '2024', span: 1 },
  { key: 'gpa',         label: 'GPA (optional)',           placeholder: '3.8 / 4.0', span: 1 },
]

export default function Education() {
  const { state, dispatch } = useResume()
  const education = state.resumeData.education

  const handleChange = (key, value) => {
    dispatch({ type: 'UPDATE_EDUCATION', payload: { [key]: value } })
  }

  return (
    <div className="animate-slide-up">
      <h2 className="section-heading">
        <GraduationCap className="w-5 h-5 text-brand-500" />
        Education
      </h2>

      <div className="card">
        <div className="grid grid-cols-2 gap-4">
          {FIELDS.map(({ key, label, placeholder, span }) => (
            <div key={key} className={span === 2 ? 'col-span-2' : 'col-span-2 sm:col-span-1'}>
              <label htmlFor={`edu-${key}`} className="form-label">
                {label}
              </label>
              <input
                id={`edu-${key}`}
                type="text"
                value={education[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={placeholder}
                className="input-field"
              />
            </div>
          ))}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
        Currently supports one education entry. Multiple degrees can be added in a future update.
      </p>
    </div>
  )
}
