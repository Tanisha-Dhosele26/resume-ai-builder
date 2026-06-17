export default function ModernTemplate({ data }) {
  const { personal, summary, education, skills, projects, experience } = data

  return (
    <div className="font-sans text-slate-800 bg-white flex flex-col text-[13px]" style={{ minHeight: '1056px' }}>

      {/* ── Gradient Header Banner ── */}
      <div className="bg-gradient-to-r from-indigo-700 via-violet-600 to-purple-600 text-white px-8 py-7">
        {personal.name && (
          <h1 className="text-3xl font-extrabold tracking-tight mb-1">{personal.name}</h1>
        )}
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-indigo-100 mt-2">
          {personal.email    && <span>✉ {personal.email}</span>}
          {personal.phone    && <span>📞 {personal.phone}</span>}
          {personal.location && <span>📍 {personal.location}</span>}
          {personal.linkedin && (
            <a
              href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`}
              target="_blank" rel="noreferrer"
              className="text-indigo-200 hover:text-white underline underline-offset-2"
            >
              LinkedIn
            </a>
          )}
          {personal.github && (
            <a
              href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`}
              target="_blank" rel="noreferrer"
              className="text-indigo-200 hover:text-white underline underline-offset-2"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* ── Two-column body ── */}
      <div className="flex flex-1">

        {/* ── Left Sidebar ── */}
        <aside className="w-[36%] bg-slate-50 border-r border-slate-200 px-5 py-6 flex flex-col gap-5">

          {/* Skills */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 pb-1 mb-2">
                Skills
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-full text-[11px] font-medium
                               bg-indigo-100 text-indigo-700 border border-indigo-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {(education.institution || education.degree) && (
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 pb-1 mb-2">
                Education
              </h2>
              <p className="font-semibold text-slate-800 leading-snug">{education.degree}</p>
              <p className="text-slate-500 text-xs mt-0.5 italic">{education.institution}</p>
              {education.year && (
                <p className="text-xs text-slate-400 mt-0.5">{education.year}</p>
              )}
              {education.gpa && (
                <p className="text-xs text-slate-400">GPA: {education.gpa}</p>
              )}
            </div>
          )}
        </aside>

        {/* ── Right Main Column ── */}
        <main className="flex-1 px-6 py-6 flex flex-col gap-5">

          {/* Summary */}
          {summary && (
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 pb-1 mb-2">
                Professional Summary
              </h2>
              <p className="text-slate-700 leading-relaxed">{summary}</p>
            </div>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 pb-1 mb-3">
                Work Experience
              </h2>
              {experience.map((exp) => (
                <div key={exp.id} className="mb-4 last:mb-0">
                  <div className="flex justify-between items-start flex-wrap gap-1">
                    <div>
                      <p className="font-bold text-slate-900 leading-snug">{exp.role}</p>
                      <p className="text-indigo-600 text-xs font-semibold">{exp.company}</p>
                    </div>
                    {exp.duration && (
                      <span className="text-[11px] text-slate-400 font-mono bg-slate-100 px-2 py-0.5 rounded-full whitespace-nowrap">
                        {exp.duration}
                      </span>
                    )}
                  </div>
                  {exp.bullets && (
                    <div className="mt-1.5 text-slate-600 whitespace-pre-line text-[12px] leading-relaxed">
                      {exp.bullets}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Projects */}
          {projects.length > 0 && (
            <div>
              <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 border-b border-indigo-200 pb-1 mb-3">
                Projects
              </h2>
              {projects.map((proj) => (
                <div key={proj.id} className="mb-3 last:mb-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-slate-900">{proj.title}</p>
                    {proj.link && (
                      <a
                        href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                        target="_blank" rel="noreferrer"
                        className="text-[11px] text-indigo-500 hover:text-indigo-700 font-medium"
                      >
                        View →
                      </a>
                    )}
                  </div>
                  {proj.techStack && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.techStack.split(',').map((t, i) => (
                        <span key={i} className="text-[10px] px-1.5 py-0.5 bg-violet-100 text-violet-700 rounded font-medium">
                          {t.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  {proj.description && (
                    <p className="text-slate-600 text-[12px] mt-1 leading-relaxed">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
