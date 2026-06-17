import { User, Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react'
import { useResume } from '../../context/ResumeContext'

const FIELDS = [
  { key: 'name',     label: 'Full Name',         icon: User,     type: 'text',  placeholder: 'Jane Doe' },
  { key: 'email',    label: 'Email Address',      icon: Mail,     type: 'email', placeholder: 'jane@example.com' },
  { key: 'phone',    label: 'Phone Number',       icon: Phone,    type: 'tel',   placeholder: '+1 (555) 000-0000' },
  { key: 'linkedin', label: 'LinkedIn URL',       icon: Linkedin, type: 'url',   placeholder: 'linkedin.com/in/janedoe' },
  { key: 'github',   label: 'GitHub URL',         icon: Github,   type: 'url',   placeholder: 'github.com/janedoe' },
  { key: 'location', label: 'Location / City',    icon: MapPin,   type: 'text',  placeholder: 'New York, NY' },
]

export default function PersonalInfo() {
  const { state, dispatch } = useResume()
  const personal = state.resumeData.personal

  const handleChange = (key, value) => {
    dispatch({ type: 'UPDATE_PERSONAL', payload: { [key]: value } })
  }

  return (
    <div className="animate-slide-up">
      <h2 className="section-heading">
        <User className="w-5 h-5 text-brand-500" />
        Personal Information
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {FIELDS.map(({ key, label, icon: Icon, type, placeholder }) => (
          <div key={key} className={key === 'name' ? 'sm:col-span-2' : ''}>
            <label htmlFor={`personal-${key}`} className="form-label">
              {label}
            </label>
            <div className="relative">
              <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                id={`personal-${key}`}
                type={type}
                value={personal[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                placeholder={placeholder}
                className="input-field pl-9"
                autoComplete="off"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Completion indicator */}
      <div className="mt-5">
        <div className="flex items-center justify-between text-xs text-slate-400 dark:text-slate-500 mb-1.5">
          <span>Section Completion</span>
          <span>
            {Object.values(personal).filter(Boolean).length} / {FIELDS.length} fields
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand-500 to-violet-500 transition-all duration-500"
            style={{
              width: `${(Object.values(personal).filter(Boolean).length / FIELDS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
