import { SectionBlock } from '../ResumePreview'

export default function ClassicTemplate({ data }) {
  const { personal, summary, education, skills, projects, experience } = data

  return (
    <div className="font-serif text-slate-900 bg-white p-10 text-[13px] leading-relaxed">

      {/* ── Header ── */}
      <div className="text-center border-b-2 border-slate-800 pb-4 mb-5">
        {personal.name && (
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 mb-1">
            {personal.name}
          </h1>
        )}

        {/* Contact row */}
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 mt-2">
          {personal.email    && <span>✉ {personal.email}</span>}
          {personal.phone    && <span>📞 {personal.phone}</span>}
          {personal.location && <span>📍 {personal.location}</span>}
          {personal.linkedin && (
            <span>
              <a href={personal.linkedin.startsWith('http') ? personal.linkedin : `https://${personal.linkedin}`}
                 className="text-slate-600 hover:underline" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </span>
          )}
          {personal.github && (
            <span>
              <a href={personal.github.startsWith('http') ? personal.github : `https://${personal.github}`}
                 className="text-slate-600 hover:underline" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </span>
          )}
        </div>
      </div>

      {/* ── Summary ── */}
      {summary && (
        <SectionBlock title="Professional Summary">
          <p className="text-slate-700 leading-relaxed">{summary}</p>
        </SectionBlock>
      )}

      {/* ── Experience ── */}
      {experience.length > 0 && (
        <SectionBlock title="Work Experience">
          {experience.map((exp) => (
            <div key={exp.id} className="mb-4 last:mb-0">
              <div className="flex justify-between items-start flex-wrap gap-1">
                <div>
                  <p className="font-bold text-slate-900">{exp.role}</p>
                  <p className="text-slate-600 italic">{exp.company}</p>
                </div>
                {exp.duration && (
                  <span className="text-xs text-slate-500 font-mono whitespace-nowrap">{exp.duration}</span>
                )}
              </div>
              {exp.bullets && (
                <div className="mt-1.5 text-slate-700 whitespace-pre-line text-[12.5px] leading-relaxed">
                  {exp.bullets}
                </div>
              )}
            </div>
          ))}
        </SectionBlock>
      )}

      {/* ── Projects ── */}
      {projects.length > 0 && (
        <SectionBlock title="Projects">
          {projects.map((proj) => (
            <div key={proj.id} className="mb-3 last:mb-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="font-bold text-slate-900">{proj.title}</p>
                {proj.link && (
                  <a
                    href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs text-blue-600 hover:underline"
                  >
                    View →
                  </a>
                )}
              </div>
              {proj.techStack && (
                <p className="text-xs italic text-slate-500 mt-0.5">
                  Tech: {proj.techStack}
                </p>
              )}
              {proj.description && (
                <p className="text-slate-700 text-[12.5px] mt-1 leading-relaxed">
                  {proj.description}
                </p>
              )}
            </div>
          ))}
        </SectionBlock>
      )}

      {/* ── Education ── */}
      {(education.institution || education.degree) && (
        <SectionBlock title="Education">
          <div className="flex justify-between items-start flex-wrap gap-1">
            <div>
              <p className="font-bold text-slate-900">{education.degree}</p>
              <p className="text-slate-600 italic">{education.institution}</p>
            </div>
            <div className="text-right text-xs text-slate-500">
              {education.year && <p>{education.year}</p>}
              {education.gpa  && <p>GPA: {education.gpa}</p>}
            </div>
          </div>
        </SectionBlock>
      )}

      {/* ── Skills ── */}
      {skills.length > 0 && (
        <SectionBlock title="Skills">
          <div className="flex flex-wrap gap-x-2 gap-y-0.5">
            {skills.map((skill, i) => (
              <span key={i} className="text-slate-700">
                {skill}{i < skills.length - 1 ? ' •' : ''}
              </span>
            ))}
          </div>
        </SectionBlock>
      )}
    </div>
  )
}
