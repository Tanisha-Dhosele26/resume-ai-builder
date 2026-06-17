import { useState } from 'react'
import {
  User, FileText, GraduationCap, Wrench,
  FolderGit2, Briefcase, Sparkles, Search, BarChart3,
  ChevronRight,
} from 'lucide-react'

import PersonalInfo        from './PersonalInfo'
import ProfessionalSummary from './ProfessionalSummary'
import Education           from './Education'
import Skills              from './Skills'
import Projects            from './Projects'
import Experience          from './Experience'
import AISummaryGenerator  from '../ai/AISummaryGenerator'
import JobMatcher          from '../jobmatch/JobMatcher'
import ATSAnalyzer         from '../ats/ATSAnalyzer'

// ─── Nav config ───────────────────────────────────────────────────────────────
const SECTIONS = [
  { id: 'personal',    label: 'Personal Info',          icon: User,          component: PersonalInfo },
  { id: 'summary',     label: 'Professional Summary',   icon: FileText,      component: ProfessionalSummary },
  { id: 'education',   label: 'Education',              icon: GraduationCap, component: Education },
  { id: 'skills',      label: 'Skills',                 icon: Wrench,        component: Skills },
  { id: 'projects',    label: 'Projects',               icon: FolderGit2,    component: Projects },
  { id: 'experience',  label: 'Experience',             icon: Briefcase,     component: Experience },
  { id: 'ai',          label: 'AI Summary Generator',   icon: Sparkles,      component: AISummaryGenerator },
  { id: 'jobmatch',    label: 'Job Match Analyzer',     icon: Search,        component: JobMatcher },
  { id: 'ats',         label: 'ATS Score',              icon: BarChart3,     component: ATSAnalyzer },
]

export default function FormPanel() {
  const [activeId, setActiveId] = useState('personal')

  const ActiveComponent = SECTIONS.find((s) => s.id === activeId)?.component

  return (
    <div className="flex flex-col lg:flex-row h-full min-h-0">

      {/* ── Sidebar nav ── */}
      <nav className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible
                      lg:w-52 xl:w-56 flex-shrink-0
                      border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800
                      bg-white dark:bg-slate-900
                      p-2 gap-1">

        {/* Title — desktop only */}
        <p className="hidden lg:block text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 px-3 pt-1 pb-2">
          Sections
        </p>

        {SECTIONS.map((section) => {
          const Icon    = section.icon
          const isActive = section.id === activeId

          return (
            <button
              key={section.id}
              id={`nav-${section.id}`}
              onClick={() => setActiveId(section.id)}
              className={`nav-item flex-shrink-0 lg:w-full text-left
                ${isActive ? 'nav-item-active font-semibold' : ''}`}
              title={section.label}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
              <span className="hidden lg:inline truncate">{section.label}</span>

              {/* Active arrow indicator — desktop only */}
              {isActive && (
                <ChevronRight className="w-3.5 h-3.5 ml-auto text-brand-400 hidden lg:block" />
              )}
            </button>
          )
        })}
      </nav>

      {/* ── Active section content ── */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-slate-50 dark:bg-slate-950 animate-fade-in">
        {ActiveComponent && <ActiveComponent />}
      </div>

    </div>
  )
}
