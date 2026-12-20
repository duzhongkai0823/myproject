import { useEffect } from 'react'
import AboutSection from './components/AboutSection'
import Hero from './components/Hero'
import Navigation from './components/Navigation'
import PlaceholderSection from './components/PlaceholderSection'
import ProjectsSection from './components/ProjectsSection'
import { useTheme } from './hooks/useTheme'

function App() {
  const { theme, toggleTheme } = useTheme()

  // SPA 首屏渲染完成后按 URL 片段定位到对应锚点 section
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Navigation theme={theme} onToggle={toggleTheme} />
      <main>
        <Hero theme={theme} />
        <ProjectsSection />
        <AboutSection />
        <PlaceholderSection
          id="contact"
          title="联系我"
          description="联系方式即将上线。"
        />
      </main>
    </>
  )
}

export default App
