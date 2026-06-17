/**
 * PDF Export Utility
 * Wraps html2pdf.js with A4 settings optimised for resume output.
 *
 * @param {string} elementId  - The id of the DOM element to export
 * @param {string} fileName   - The candidate's name (used for the filename)
 */
export async function exportToPDF(elementId = 'resume-preview', fileName = 'resume') {
  // Dynamically import html2pdf to keep the initial bundle lean
  const html2pdf = (await import('html2pdf.js')).default

  const element = document.getElementById(elementId)
  if (!element) {
    console.error(`exportToPDF: element with id "${elementId}" not found.`)
    return
  }

  // Sanitise file name
  const safeName = (fileName || 'resume')
    .trim()
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .replace(/\s+/g, '_') || 'resume'

  const options = {
    margin:       [8, 8, 8, 8],   // top, right, bottom, left (mm)
    filename:     `${safeName}_Resume.pdf`,
    image:        { type: 'jpeg', quality: 0.98 },
    html2canvas:  {
      scale:           2,
      useCORS:         true,
      logging:         false,
      scrollY:         0,
      windowWidth:     900,
    },
    jsPDF: {
      unit:        'mm',
      format:      'a4',
      orientation: 'portrait',
    },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
  }

  try {
    await html2pdf().set(options).from(element).save()
  } catch (err) {
    console.error('exportToPDF error:', err)
    alert('PDF export failed. Please try again.')
  }
}
