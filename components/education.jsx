import { GraduationCap, Calendar, Award } from 'lucide-react'

export default function Education() {
  const educationItems = [
    {
      degree: 'Master of Business Administration (MBA)',
      institution: 'B.K. School Of Management (DPPG) - Gujarat University',
      duration: '2025 - 2027',
      details: 'Specializing in business operations and executive management, combining technology foundations with strategic leadership.'
    },
    {
      degree: 'Bachelor of Computer Application (BCA)',
      institution: 'M.K Bhavnagar University',
      duration: '2021 - 2024',
      details: 'Built core programming expertise in databases, object-oriented concepts, software development methodologies, and web designs.'
    },
    {
      degree: 'HSC (Commerce)',
      institution: 'Gujarat Higher Secondary Education Board',
      duration: '2019 - 2021',
      details: 'Completed senior secondary coursework focusing on accountancy, commerce, mathematics, and business administration.'
    },
    {
      degree: 'SSC',
      institution: 'Gujarat Secondary Education Board',
      duration: '2019',
      details: 'Completed secondary education focusing on general sciences, social sciences, and core language arts.'
    }
  ]

  return (
    <section id="education" className="animate-fade-in">
      <h2 className="section-title">My<span>Education</span></h2>
      <p className="section-subtitle">
        A timeline of my academic background and qualifications that support my technical expertise.
      </p>

      <div className="timeline">
        {educationItems.map((edu, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--text-primary)', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <GraduationCap size={20} style={{ color: 'var(--primary)' }} />
                    {edu.degree}
                  </h3>
                  <h4 style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.8)', fontWeight: 500 }}>
                    {edu.institution}
                  </h4>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)'
                }}>
                  <Calendar size={14} style={{ color: 'var(--primary)' }} />
                  <span>{edu.duration}</span>
                </div>
              </div>

              <p style={{
                fontSize: '0.9rem',
                lineHeight: '1.6',
                color: 'var(--text-secondary)',
                marginTop: '8px'
              }}>{edu.details}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
