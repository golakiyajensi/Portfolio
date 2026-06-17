import { Layout, Server, Database } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout size={22} style={{ color: 'var(--primary)' }} />,
      description: 'Building modern, responsive, and interactive user interfaces.',
      skills: [
        { name: 'React.js' },
        { name: 'Tailwind CSS' },
        { name: 'Bootstrap' },
        { name: 'HTML5 & CSS3' },
        { name: 'JavaScript (ES6+)' },
        { name: 'Tailwind' }
      ]
    },
    {
      title: 'Backend Development',
      icon: <Server size={22} style={{ color: 'var(--primary)' }} />,
      description: 'Developing server-side operations and structured program logic.',
      skills: [
        { name: 'Node.js' },
        { name: 'PHP (Core)' },
        { name: 'Python' },
        { name: 'Express.js' }
      ]
    },
    {
      title: 'Databases & Other',
      icon: <Database size={22} style={{ color: 'var(--primary)' }} />,
      description: 'Handling data structures, query schemas, and workflow operations.',
      skills: [
        { name: 'SQL / MySQL' },
        { name: 'MongoDB' },
        { name: 'Git & GitHub' },
        { name: 'Docker' }
      ]
    }
  ]

  return (
    <section id="skills" className="animate-fade-in">
      <h2 className="section-title">My <span>Skills</span></h2>
      <p className="section-subtitle">
        A structured overview of the frontend frameworks, backend runtimes, database layers, and operational systems I specialize in.
      </p>

      {/* Grid-3 for a balanced 3-column layout */}
      <div className="grid-3">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="card" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            justifyContent: 'space-between'
          }}>
            {/* Top section */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  padding: '10px',
                  backgroundColor: 'rgba(56, 189, 248, 0.05)',
                  borderRadius: '10px',
                  border: '1px solid rgba(56, 189, 248, 0.1)',
                  display: 'inline-flex'
                }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', fontWeight: 700 }}>
                  {cat.title}
                </h3>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                {cat.description}
              </p>
            </div>

            {/* Visual Tags section */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginTop: '12px',
              borderTop: '1px solid rgba(255, 255, 255, 0.05)',
              paddingTop: '20px'
            }}>
              {cat.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="skill-tag"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '8px 14px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid var(--border)',
                    cursor: 'default'
                  }}
                >
                  <span style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--primary)',
                    boxShadow: '0 0 6px var(--primary)',
                    display: 'inline-block'
                  }}></span>
                  <span style={{
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    color: 'var(--text-primary)'
                  }}>
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
