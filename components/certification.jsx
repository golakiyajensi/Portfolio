import { Award, CheckCircle, Clock } from 'lucide-react'

export default function Certification() {
  const certifications = [
    {
      title: 'Full Stack Web Development (6-Month Internship)',
      issuer: 'Excelsior Technologies',
      status: 'Completed',
      desc: 'Acquired intensive hands-on experience building enterprise-level interfaces, Node.js backend logic, database integrations, and collaboration workflows.',
      icon: <CheckCircle size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      title: 'Data Analyst Program',
      issuer: 'Tops Technologies (Ahmedabad, Gujarat, India)',
      status: 'Pursuing',
      desc: 'Currently studying advanced data manipulation, statistics, SQL querying, reporting models, and analytical frameworks to support data-driven decision systems.',
      icon: <Clock size={22} style={{ color: 'var(--primary)' }} />
    },
    {
      title: 'Financial Literacy Course for Bharat',
      issuer: 'NISM (National Institute of Securities Markets)',
      status: 'Completed',
      desc: 'Completed coursework covering foundational Indian financial markets, personal budgeting, savings, investment concepts, and financial planning.',
      icon: <Award size={22} style={{ color: 'var(--primary)' }} />
    }
  ]

  return (
    <section id="certifications" className="animate-fade-in">
      <h2 className="section-title">Certifications & <span>Internships</span></h2>
      <p className="section-subtitle">
        Professional certificates, training programs, and internship milestones that expand my technical capabilities.
      </p>

      <div className="grid-3">
        {certifications.map((cert, idx) => (
          <div key={idx} className="card" style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '8px'
              }}>
                <div style={{ display: 'inline-flex' }}>
                  {cert.icon}
                </div>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  padding: '3px 8px',
                  borderRadius: '4px',
                  backgroundColor: cert.status === 'Completed' ? 'rgba(16, 185, 129, 0.08)' : 'rgba(245, 197, 24, 0.08)',
                  color: cert.status === 'Completed' ? '#10b981' : 'var(--primary)',
                  border: cert.status === 'Completed' ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid rgba(245, 197, 24, 0.2)'
                }}>
                  {cert.status}
                </span>
              </div>

              <h3 style={{
                fontSize: '1.2rem',
                color: 'var(--text-primary)',
                lineHeight: '1.4',
                fontWeight: 700,
                marginTop: '12px'
              }}>{cert.title}</h3>

              <h4 style={{
                fontSize: '0.9rem',
                color: 'var(--primary)',
                fontWeight: 500,
                marginTop: '4px'
              }}>{cert.issuer}</h4>
            </div>

            <p style={{
              fontSize: '0.85rem',
              lineHeight: '1.6',
              color: 'var(--text-secondary)'
            }}>{cert.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
