import { Folder, ExternalLink, Github, Coffee, Home, Code } from 'lucide-react'

export default function Project() {
  const projects = [
    {
      title: 'Resort Management System',
      description: 'A comprehensive room and event booking platform built with core PHP. Features streamlined administrative management and user-friendly online booking systems.',
      tech: ['Core PHP', 'SQL / MySQL', 'HTML5', 'CSS3'],
      icon: <Home size={24} style={{ color: 'var(--primary)' }} />,
      type: 'Full Stack Development',
      link: '#contact'
    },
    {
      title: 'Form to Automation',
      description: 'Develop like the Google Forms ,Designed a user-friendly interface for creating, managing, and analyzing forms efficiently.',
      tech: ['React.js', 'Tailwind CSS', 'Node.js'],
      icon: <Coffee size={24} style={{ color: 'var(--primary)' }} />,
      type: 'Full Stack Development',
      link: '#contact'
    },
    {
      title: 'EasyDine',
      description: 'Built EasyDine, a restaurant table booking application using Python and Django with features such as restaurant selection, table reservations, time scheduling, and  payments. Developed a complete UI and integrated booking management workflows.',
      tech: ['Python', 'HTML', 'CSS', 'Django'],
      icon: <Code size={24} style={{ color: 'var(--primary)' }} />,
      type: 'Full Stack Development',
      link: '#contact'
    }
  ]

  return (
    <section id="projects" className="animate-fade-in">

      <h2 className="section-title">Featured <span>Projects</span></h2>
      <p className="section-subtitle">
        A selected showcase of academic systems, frontend implementations, and technical components I built.
      </p>

      <div className="grid-3">
        {projects.map((proj, idx) => (
          <div key={idx} className="card" style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            minHeight: '380px'
          }}>
            {/* Top Info */}
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '24px'
              }}>
                <div style={{
                  padding: '12px',
                  backgroundColor: 'rgba(245, 197, 24, 0.05)',
                  borderRadius: '12px',
                  border: '1px solid rgba(245, 197, 24, 0.15)',
                  display: 'inline-flex'
                }}>
                  {proj.icon}
                </div>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: 'var(--text-secondary)'
                }}>{proj.type}</span>
              </div>

              <h3 style={{
                fontSize: '1.25rem',
                color: 'var(--text-primary)',
                marginBottom: '12px',
                fontWeight: 700
              }}>{proj.title}</h3>

              <p style={{
                fontSize: '0.9rem',
                lineHeight: '1.6',
                color: 'var(--text-secondary)',
                marginBottom: '24px'
              }}>{proj.description}</p>
            </div>

            {/* Tech Tags & Footer */}
            <div>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                marginBottom: '20px'
              }}>
                {proj.tech.map((t, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.75rem',
                    padding: '2px 8px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                    color: 'rgba(255, 255, 255, 0.7)'
                  }}>{t}</span>
                ))}
              </div>

              <div style={{
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                paddingTop: '16px',
                display: 'flex',
                justifyContent: 'flex-start'
              }}>
                <a href={proj.link} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  transition: 'var(--transition-smooth)'
                }} className="project-link">
                  Inquire details <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
