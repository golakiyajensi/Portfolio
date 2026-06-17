import Hero from '@/components/hero'
import Skills from '@/components/skills'
import Education from '@/components/education'
import Project from '@/components/project'
import Experience from '@/components/experience'
import Certification from '@/components/certification'
import Contact from '@/components/contact'

export default function Home() {
  return (
    <main style={{ position: 'relative' }}>
      {/* Dynamic light glows in the background */}
      <div className="glow-bg" style={{ top: '10%', left: '10%' }}></div>
      <div className="glow-bg" style={{ top: '40%', right: '5%' }}></div>
      <div className="glow-bg" style={{ bottom: '20%', left: '5%' }}></div>

      <Hero />
      <Experience />
      <Project />
      <Skills />
      <Education />
      <Certification />
      <Contact />
    </main>
  )
}
