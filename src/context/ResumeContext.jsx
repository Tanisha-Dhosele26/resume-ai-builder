import { createContext, useContext, useReducer, useEffect } from 'react'

// ─── Default resume data shape ────────────────────────────────────────────────
const defaultResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    location: '',
  },
  summary: '',
  education: {
    institution: '',
    degree: '',
    year: '',
    gpa: '',
  },
  skills: [],          // string[]
  projects: [],        // { id, title, description, techStack, link }[]
  experience: [],      // { id, company, role, duration, bullets }[]
}

// ─── Initial full state ───────────────────────────────────────────────────────
const getInitialState = () => {
  try {
    const saved = localStorage.getItem('resumeai_state')
    if (saved) return JSON.parse(saved)
  } catch (_) {}

  return {
    resumeData: defaultResumeData,
    darkMode: false,
    activeTemplate: 'classic',   // 'classic' | 'modern'
    generatedSummary: '',
    jobMatchResult: null,         // { matchPercent, matched[], missing[] } | null
  }
}

// ─── Reducer ──────────────────────────────────────────────────────────────────
function resumeReducer(state, action) {
  switch (action.type) {

    // Personal info
    case 'UPDATE_PERSONAL':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          personal: { ...state.resumeData.personal, ...action.payload },
        },
      }

    // Summary
    case 'UPDATE_SUMMARY':
      return {
        ...state,
        resumeData: { ...state.resumeData, summary: action.payload },
      }

    // Education
    case 'UPDATE_EDUCATION':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          education: { ...state.resumeData.education, ...action.payload },
        },
      }

    // Skills
    case 'SET_SKILLS':
      return {
        ...state,
        resumeData: { ...state.resumeData, skills: action.payload },
      }

    // Projects
    case 'ADD_PROJECT':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          projects: [
            ...state.resumeData.projects,
            {
              id: Date.now(),
              title: '',
              description: '',
              techStack: '',
              link: '',
            },
          ],
        },
      }
    case 'UPDATE_PROJECT':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          projects: state.resumeData.projects.map((p) =>
            p.id === action.payload.id ? { ...p, ...action.payload.data } : p
          ),
        },
      }
    case 'REMOVE_PROJECT':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          projects: state.resumeData.projects.filter((p) => p.id !== action.payload),
        },
      }

    // Experience
    case 'ADD_EXPERIENCE':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          experience: [
            ...state.resumeData.experience,
            {
              id: Date.now(),
              company: '',
              role: '',
              duration: '',
              bullets: '',
            },
          ],
        },
      }
    case 'UPDATE_EXPERIENCE':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          experience: state.resumeData.experience.map((e) =>
            e.id === action.payload.id ? { ...e, ...action.payload.data } : e
          ),
        },
      }
    case 'REMOVE_EXPERIENCE':
      return {
        ...state,
        resumeData: {
          ...state.resumeData,
          experience: state.resumeData.experience.filter((e) => e.id !== action.payload),
        },
      }

    // Dark mode
    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode }

    // Template switching
    case 'SET_TEMPLATE':
      return { ...state, activeTemplate: action.payload }

    // AI generated summary
    case 'SET_GENERATED_SUMMARY':
      return { ...state, generatedSummary: action.payload }

    // Job match result
    case 'SET_JOB_MATCH':
      return { ...state, jobMatchResult: action.payload }

    // Clear job match
    case 'CLEAR_JOB_MATCH':
      return { ...state, jobMatchResult: null }

    // Full reset
    case 'RESET':
      return {
        ...state,
        resumeData: defaultResumeData,
        generatedSummary: '',
        jobMatchResult: null,
      }

    default:
      return state
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
const ResumeContext = createContext(null)

export function ResumeProvider({ children }) {
  const [state, dispatch] = useReducer(resumeReducer, undefined, getInitialState)

  // Persist state to localStorage on every change
  useEffect(() => {
    try {
      localStorage.setItem('resumeai_state', JSON.stringify(state))
    } catch (_) {}
  }, [state])

  return (
    <ResumeContext.Provider value={{ state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  )
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) throw new Error('useResume must be used inside <ResumeProvider>')
  return ctx
}
