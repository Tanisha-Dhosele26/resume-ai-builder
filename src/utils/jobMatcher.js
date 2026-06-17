/**
 * Job Description Match Analyzer
 *
 * Extracts keywords from a job description, compares them against all
 * resume content, and returns a match percentage plus matched/missing lists.
 *
 * @param {object} resumeData - Full resume data from context
 * @param {string} jobDescription - Raw pasted job description text
 * @returns {{ matchPercent: number, matched: string[], missing: string[] }}
 */

// Common English stopwords to filter out
const STOPWORDS = new Set([
  'a','an','the','and','or','but','in','on','at','to','for','of','with',
  'by','from','is','are','was','were','be','been','being','have','has',
  'had','do','does','did','will','would','could','should','may','might',
  'shall','can','need','dare','ought','used','as','if','then','than',
  'that','this','these','those','it','its','we','our','you','your',
  'they','their','he','she','his','her','i','my','me','us','them','who',
  'what','which','when','where','how','all','any','both','each','few',
  'more','most','other','some','such','no','not','only','own','same',
  'so','too','very','just','about','above','after','before','between',
  'into','through','during','including','until','while','per','also',
  'well','new','work','working','role','position','team','strong','good',
  'experience','years','year','ability','skills','knowledge','using',
  'use','ability','must','across','within','across','ability','etc',
  'including','including','ensure','ensure','ability','able','please',
])

/**
 * Tokenise and clean a block of text into a unique keyword set.
 */
function extractKeywords(text) {
  if (!text) return new Set()

  return new Set(
    text
      .toLowerCase()
      // Replace punctuation except hyphens (keep "full-stack")
      .replace(/[^a-z0-9\s\-+#]/g, ' ')
      .split(/\s+/)
      .map((w) => w.replace(/^[-]+|[-]+$/g, '').trim())  // trim leading/trailing hyphens
      .filter((w) => w.length > 2 && !STOPWORDS.has(w))
  )
}

/**
 * Build a unified keyword set from all resume sections.
 */
function buildResumeKeywords(resumeData) {
  const { personal, summary, education, skills, projects, experience } = resumeData

  const parts = [
    summary,
    education.degree,
    education.institution,
    skills.join(' '),
    projects.map((p) => `${p.title} ${p.description} ${p.techStack}`).join(' '),
    experience.map((e) => `${e.role} ${e.company} ${e.bullets}`).join(' '),
  ]

  return extractKeywords(parts.join(' '))
}

/**
 * Main analysis function.
 */
export function analyzeMatch(resumeData, jobDescription) {
  const jdKeywords     = extractKeywords(jobDescription)
  const resumeKeywords = buildResumeKeywords(resumeData)

  if (jdKeywords.size === 0) {
    return { matchPercent: 0, matched: [], missing: [] }
  }

  const matched = []
  const missing = []

  for (const kw of jdKeywords) {
    if (resumeKeywords.has(kw)) {
      matched.push(kw)
    } else {
      missing.push(kw)
    }
  }

  // Sort alphabetically for readability
  matched.sort()
  missing.sort()

  const matchPercent = Math.round((matched.length / jdKeywords.size) * 100)

  return { matchPercent, matched, missing }
}
