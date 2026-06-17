/**
 * Summary Generator Utility
 *
 * AI-READY ARCHITECTURE:
 * This function has the exact same async signature an OpenAI / Gemini call would use.
 * To plug in real AI, replace only the function body below — no component changes needed.
 *
 * Current implementation: template-based generation with role-category detection.
 *
 * @param {string} role   - Target job role (e.g. "Full Stack Developer")
 * @param {string} skills - Comma-separated skills (e.g. "React, Node.js, AWS")
 * @returns {Promise<string>} Generated professional summary
 */

// Role category detection
const ROLE_CATEGORIES = {
  engineering: ['engineer', 'developer', 'programmer', 'architect', 'devops', 'backend', 'frontend', 'fullstack', 'full stack', 'software'],
  data:        ['data', 'analyst', 'scientist', 'ml', 'machine learning', 'ai', 'artificial intelligence', 'bi', 'analytics'],
  design:      ['designer', 'ux', 'ui', 'product designer', 'figma', 'creative'],
  management:  ['manager', 'lead', 'director', 'head', 'vp', 'product manager', 'scrum', 'agile coach'],
  marketing:   ['marketing', 'seo', 'content', 'growth', 'brand', 'social media'],
}

function detectCategory(role) {
  const lower = role.toLowerCase()
  for (const [cat, keywords] of Object.entries(ROLE_CATEGORIES)) {
    if (keywords.some((k) => lower.includes(k))) return cat
  }
  return 'general'
}

// Template pools by category
const TEMPLATES = {
  engineering: [
    `Results-driven {role} with a strong foundation in {skills}. Passionate about writing clean, maintainable code and building scalable systems that solve real-world problems. Experienced in collaborating within Agile teams to deliver high-quality software on time and within scope.`,
    `Innovative {role} specialising in {skills}. Proven ability to architect and implement robust solutions that improve performance, reliability, and developer experience. Committed to continuous learning and staying current with modern best practices in software engineering.`,
    `Detail-oriented {role} with hands-on expertise in {skills}. Adept at translating complex requirements into elegant technical solutions. Thrive in fast-paced environments where collaboration, ownership, and impact are valued.`,
  ],
  data: [
    `Analytically minded {role} with proficiency in {skills}. Skilled at transforming raw data into actionable insights that drive strategic business decisions. Experienced in building data pipelines, dashboards, and predictive models that deliver measurable value.`,
    `Data-focused {role} with expertise in {skills}. Passionate about uncovering patterns in complex datasets and communicating findings to both technical and non-technical stakeholders. Committed to data quality, reproducibility, and evidence-based decision making.`,
  ],
  design: [
    `Creative and user-focused {role} with expertise in {skills}. Passionate about crafting intuitive, accessible experiences that delight users and achieve business goals. Skilled at conducting user research, rapid prototyping, and collaborating closely with engineering teams.`,
    `Empathetic {role} with a strong command of {skills}. Brings a human-centred approach to every project, balancing aesthetic excellence with functional clarity. Experienced in leading design systems and shaping product vision from concept to launch.`,
  ],
  management: [
    `Strategic {role} with a track record of leading high-performing teams and delivering results using {skills}. Adept at aligning cross-functional stakeholders, removing blockers, and fostering a culture of ownership, accountability, and continuous improvement.`,
    `Experienced {role} skilled in {skills}. Brings a data-driven approach to planning and prioritisation, with a focus on shipping customer value incrementally. Passionate about mentoring teams and scaling processes that support sustainable growth.`,
  ],
  marketing: [
    `Creative {role} with expertise in {skills}. Proven ability to develop and execute campaigns that grow brand awareness, drive qualified traffic, and convert leads. Data-literate and comfortable using analytics to iterate and optimise strategies at scale.`,
  ],
  general: [
    `Motivated and versatile {role} with experience in {skills}. Known for a strong work ethic, quick learning ability, and a collaborative approach to achieving team and organisational goals. Eager to bring practical skills and fresh perspectives to challenging projects.`,
    `Dedicated {role} with a solid background in {skills}. Committed to delivering high-quality work, continuously improving, and making a meaningful contribution to team success. Thrives in dynamic environments that value initiative and problem-solving.`,
  ],
}

function pickTemplate(category, role) {
  const pool = TEMPLATES[category] || TEMPLATES.general
  return pool[Math.floor(Math.random() * pool.length)]
}

function formatSkills(skillsStr) {
  if (!skillsStr.trim()) return 'relevant technologies and tools'
  const parts = skillsStr.split(',').map((s) => s.trim()).filter(Boolean)
  if (parts.length === 0) return 'relevant technologies and tools'
  if (parts.length === 1) return parts[0]
  if (parts.length === 2) return `${parts[0]} and ${parts[1]}`
  const last = parts.pop()
  return `${parts.join(', ')}, and ${last}`
}

export async function generateSummary(role, skills = '') {
  // Simulate async AI network latency (remove when plugging in real AI)
  await new Promise((resolve) => setTimeout(resolve, 800))

  const category  = detectCategory(role)
  const template  = pickTemplate(category, role)
  const formatted = formatSkills(skills)

  return template
    .replace(/{role}/g,   role)
    .replace(/{skills}/g, formatted)
}
