import { FolderGit2, Plus, Trash2, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import { useResume } from '../../context/ResumeContext'

// ─── ProjectItem (inlined) ────────────────────────────────────────────────────
function ProjectItem({ project, onUpdate, onRemove }) {
  const [collapsed, setCollapsed] = useState(false)

  const field = (key, value) => onUpdate(key, value)

  return (
    <div className="card mb-3 last:mb-0">
      {/* Item header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
          {project.title || <span className="text-slate-400 dark:text-slate-500 font-normal italic">Untitled Project</span>}
        </h3>
        <div className="flex items-center gap-1.5 flex-shrink-0 ml-2">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
          </button>
          <button
            onClick={onRemove}
            className="btn-danger"
            title="Remove project"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Collapsible fields */}
      {!collapsed && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fade-in">
          {/* Title */}
          <div className="sm:col-span-2">
            <label className="form-label">Project Title</label>
            <input
              type="text"
              value={project.title}
              onChange={(e) => field('title', e.target.value)}
              placeholder="e.g. E-Commerce Platform"
              className="input-field"
            />
          </div>

          {/* Description */}
          <div className="sm:col-span-2">
            <label className="form-label">Description</label>
            <textarea
              value={project.description}
              onChange={(e) => field('description', e.target.value)}
              placeholder="Describe what the project does, your role, and impact achieved…"
              rows={3}
              className="textarea-field"
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="form-label">Tech Stack</label>
            <input
              type="text"
              value={project.techStack}
              onChange={(e) => field('techStack', e.target.value)}
              placeholder="React, Node.js, PostgreSQL"
              className="input-field"
            />
          </div>

          {/* Link */}
          <div>
            <label className="form-label">
              <span className="flex items-center gap-1">
                Project Link <ExternalLink className="w-3 h-3" />
              </span>
            </label>
            <input
              type="url"
              value={project.link}
              onChange={(e) => field('link', e.target.value)}
              placeholder="https://github.com/you/project"
              className="input-field"
            />
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Projects list ────────────────────────────────────────────────────────────
export default function Projects() {
  const { state, dispatch } = useResume()
  const projects = state.resumeData.projects

  const addProject = () => dispatch({ type: 'ADD_PROJECT' })

  const updateProject = (id, key, value) => {
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: { id, data: { [key]: value } },
    })
  }

  const removeProject = (id) => {
    dispatch({ type: 'REMOVE_PROJECT', payload: id })
  }

  return (
    <div className="animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-heading mb-0">
          <FolderGit2 className="w-5 h-5 text-brand-500" />
          Projects
        </h2>
        <button
          id="add-project-btn"
          onClick={addProject}
          className="btn-primary"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-10 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700">
          <FolderGit2 className="w-8 h-8 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
          <p className="text-sm text-slate-400 dark:text-slate-500">No projects added yet.</p>
          <button
            onClick={addProject}
            className="mt-3 text-sm text-brand-500 hover:text-brand-600 font-medium transition-colors"
          >
            + Add your first project
          </button>
        </div>
      ) : (
        <div>
          {projects.map((project) => (
            <ProjectItem
              key={project.id}
              project={project}
              onUpdate={(key, value) => updateProject(project.id, key, value)}
              onRemove={() => removeProject(project.id)}
            />
          ))}
        </div>
      )}

      {projects.length > 0 && (
        <button
          onClick={addProject}
          className="mt-3 w-full py-2.5 rounded-lg border-2 border-dashed border-slate-200
                     dark:border-slate-700 text-sm text-slate-400 dark:text-slate-500
                     hover:border-brand-400 hover:text-brand-500 transition-all duration-200"
        >
          <Plus className="w-4 h-4 inline mr-1" /> Add Another Project
        </button>
      )}
    </div>
  )
}
