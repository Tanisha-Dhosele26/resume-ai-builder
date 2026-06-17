/**
 * ATS Score Calculator
 * Returns a score out of 100, a breakdown array, and a suggestions array.
 *
 * Scoring criteria:
 *  - Personal info completeness   : 20 pts
 *  - Summary present & length ≥50 : 15 pts
 *  - Education filled             : 10 pts
 *  - Skills count ≥ 5            : 15 pts
 *  - At least 1 project           : 15 pts
 *  - At least 1 experience        : 15 pts
 *  - Action verbs in experience   : 10 pts
 */

const ACTION_VERBS = [
  'led','built','designed','developed','implemented','managed','created','improved',
  'reduced','increased','delivered','architected','launched','optimized','automated',
  'collaborated','mentored','resolved','analysed','analyzed','streamlined','deployed',
  'engineered','maintained','supported','established','coordinated','spearheaded',
]

function hasActionVerbs(experience) {
  if (!experience.length) return false
  const allText = experience.map((e) => (e.bullets || '').toLowerCase()).join(' ')
  return ACTION_VERBS.some((v) => allText.includes(v))
}

export function calculateATSScore(resumeData) {
  const { personal, summary, education, skills, projects, experience } = resumeData
  const breakdown  = []
  const suggestions = []
  let score = 0

  // ── 1. Personal info (20 pts) ─────────────────────────────────────────────
  const personalFields = ['name', 'email', 'phone', 'linkedin', 'github', 'location']
  const filledPersonal  = personalFields.filter((f) => personal[f]?.trim()).length
  const personalScore   = Math.round((filledPersonal / personalFields.length) * 20)
  score += personalScore
  breakdown.push({ label: 'Personal Info', earned: personalScore, max: 20, passed: personalScore === 20 })
  if (personalScore < 20) {
    suggestions.push({ type: 'warning', text: `Complete all personal info fields (${filledPersonal}/${personalFields.length} filled) to maximise ATS visibility.` })
  } else {
    suggestions.push({ type: 'success', text: 'All personal info fields are complete.' })
  }

  // ── 2. Professional summary (15 pts) ─────────────────────────────────────
  const summaryOk = summary?.trim().length >= 50
  const summaryScore = summaryOk ? 15 : summary?.trim().length > 0 ? 7 : 0
  score += summaryScore
  breakdown.push({ label: 'Professional Summary', earned: summaryScore, max: 15, passed: summaryOk })
  if (!summary?.trim()) {
    suggestions.push({ type: 'error', text: 'Add a professional summary — it\'s one of the first things ATS scans.' })
  } else if (!summaryOk) {
    suggestions.push({ type: 'warning', text: 'Your summary is too short. Aim for at least 50 characters.' })
  } else {
    suggestions.push({ type: 'success', text: 'Professional summary meets length requirements.' })
  }

  // ── 3. Education (10 pts) ────────────────────────────────────────────────
  const eduOk = !!(education.institution?.trim() && education.degree?.trim())
  const eduScore = eduOk ? 10 : (education.institution?.trim() || education.degree?.trim()) ? 5 : 0
  score += eduScore
  breakdown.push({ label: 'Education', earned: eduScore, max: 10, passed: eduOk })
  if (!eduOk) {
    suggestions.push({ type: 'warning', text: 'Add both institution and degree to your education section.' })
  } else {
    suggestions.push({ type: 'success', text: 'Education section is complete.' })
  }

  // ── 4. Skills ≥ 5 (15 pts) ──────────────────────────────────────────────
  const skillCount  = skills.length
  const skillScore  = skillCount >= 5 ? 15 : Math.round((skillCount / 5) * 15)
  score += skillScore
  breakdown.push({ label: `Skills (${skillCount} added)`, earned: skillScore, max: 15, passed: skillCount >= 5 })
  if (skillCount === 0) {
    suggestions.push({ type: 'error', text: 'No skills listed. ATS systems heavily filter on skill keywords.' })
  } else if (skillCount < 5) {
    suggestions.push({ type: 'warning', text: `Add at least ${5 - skillCount} more skill(s) to reach the recommended minimum of 5.` })
  } else {
    suggestions.push({ type: 'success', text: `Good — ${skillCount} skills listed.` })
  }

  // ── 5. Projects ≥ 1 (15 pts) ─────────────────────────────────────────────
  const projectOk    = projects.length > 0 && projects.some((p) => p.description?.trim())
  const projectScore = projectOk ? 15 : projects.length > 0 ? 8 : 0
  score += projectScore
  breakdown.push({ label: 'Projects', earned: projectScore, max: 15, passed: projectOk })
  if (projects.length === 0) {
    suggestions.push({ type: 'error', text: 'Add at least one project with a description to demonstrate practical skills.' })
  } else if (!projectOk) {
    suggestions.push({ type: 'warning', text: 'Add descriptions to your projects to improve ATS keyword matching.' })
  } else {
    suggestions.push({ type: 'success', text: 'Projects section is populated with descriptions.' })
  }

  // ── 6. Experience ≥ 1 (15 pts) ───────────────────────────────────────────
  const expOk    = experience.length > 0
  const expScore = expOk ? 15 : 0
  score += expScore
  breakdown.push({ label: 'Work Experience', earned: expScore, max: 15, passed: expOk })
  if (!expOk) {
    suggestions.push({ type: 'error', text: 'Add at least one work experience entry.' })
  } else {
    suggestions.push({ type: 'success', text: 'Work experience section is present.' })
  }

  // ── 7. Action verbs in experience (10 pts) ────────────────────────────────
  const verbsOk    = hasActionVerbs(experience)
  const verbsScore = verbsOk ? 10 : 0
  score += verbsScore
  breakdown.push({ label: 'Action Verbs', earned: verbsScore, max: 10, passed: verbsOk })
  if (experience.length > 0 && !verbsOk) {
    suggestions.push({ type: 'warning', text: 'Use strong action verbs in your experience (e.g. Led, Built, Delivered, Optimized).' })
  } else if (verbsOk) {
    suggestions.push({ type: 'success', text: 'Action verbs detected in experience bullets.' })
  }

  return { score, breakdown, suggestions }
}
