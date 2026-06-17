import { Briefcase, Calendar, MapPin } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      role: 'Full Stack Developer',
      company: 'Excelsior Technologies',
      location: 'Ahmedabad, Gujarat',
      duration: 'May 2024 – Nov 2025',
      bullets: [
        'Built responsive, high-performance user interfaces using HTML, Tailwind CSS, Bootstrap, and React.js.',
        'Worked on backend services and server-side operations utilizing Node.js and Python.',
        'Developed and integrated RESTful APIs, optimized database queries, and implemented user authentication processes.',
        'Collaborated with designers and engineering teams via Git/GitHub, actively participating in UI/UX wireframes and enhancements.'
      ],
      tags: ['React.js', 'Node.js', 'Python', 'Tailwind CSS', 'Bootstrap', 'HTML & CSS', 'Git & GitHub']
    },
    {
      role: 'Banking Intern',
      company: 'Nutan Nagarik Sahakari Bank',
      location: 'Ahmedabad, Gujarat',
      duration: 'May 2026 – July 2026',
      bullets: [
        'Supported Customer Relationship Management (CRM) initiatives to ensure client satisfaction and prompt query resolutions.',
        'Participated in daily banking operations, maintaining compliance and document accuracy.',
        'Managed financial documentation, data entry workflows, and digital/physical record management.',
        'Collaborated across teams demonstrating communication, teamwork, and strong professional banking ethics.'
      ],
      tags: ['Customer Relations', 'Banking Operations', 'Financial Documentation', 'Record Management', 'Teamwork', 'Communication']
    }
  ]

  return (
    <section id="experience" className="animate-fade-in">

      <h2 className="section-title">Work <span>Experience</span></h2>
      <p className="section-subtitle">
        A timeline of my professional career, focusing on full-stack web application development and collaborating to build user-centered products.
      </p>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '16px'
              }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--text-primary)', marginBottom: '4px' }}>
                    {exp.role}
                  </h3>
                  <h4 style={{ fontSize: '1.1rem', color: 'var(--primary)', fontWeight: 600 }}>
                    {exp.company}
                  </h4>
                </div>

                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.9rem',
                  color: 'var(--text-secondary)',
                  alignItems: 'flex-start'
                }} className="exp-meta">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Calendar size={16} style={{ color: 'var(--primary)' }} />
                    <span>{exp.duration}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={16} style={{ color: 'var(--primary)' }} />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <ul style={{
                paddingLeft: '20px',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                color: 'var(--text-secondary)'
              }}>
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} style={{ lineHeight: '1.6' }}>
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Tech stack badges */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '8px',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                paddingTop: '20px'
              }}>
                {exp.tags.map((tag, idx) => (
                  <span key={idx} style={{
                    fontSize: '0.8rem',
                    padding: '4px 10px',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-primary)',
                    fontWeight: 500
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
