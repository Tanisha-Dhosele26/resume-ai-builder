import { useEffect } from 'react'
import { useResume } from './context/ResumeContext'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FormPanel from './components/form/FormPanel'
import PreviewPanel from './components/preview/PreviewPanel'

export default function App() {
  const { state } = useResume()

  // Apply / remove 'dark' class on <html> whenever darkMode changes
  useEffect(() => {
    const root = document.documentElement
    if (state.darkMode) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [state.darkMode])

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      {/* ── Top navigation bar ── */}
      <Header />

      {/* ── Main split layout ── */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left — Form Panel */}
        <aside className="w-full lg:w-[48%] xl:w-[44%] flex flex-col border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
          <FormPanel />
        </aside>

        {/* Right — Live Preview */}
        <section className="hidden lg:flex flex-col flex-1 overflow-y-auto bg-slate-100 dark:bg-slate-900">
          <PreviewPanel />
        </section>
      </main>

      {/* ── Footer ── */}
      <Footer />
    </div>
  )
}
