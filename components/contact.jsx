import { Mail, Phone, Linkedin, Languages, ArrowRight } from 'lucide-react'

export default function Contact() {
  return (
    <section id="contact" className="animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <span className="badge" style={{ marginBottom: '12px' }}>Get In Touch</span>
        <h2 className="section-title" style={{ display: 'block', margin: '12px 0' }}>
          Let's Work <span>Together</span>
        </h2>
        <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: '600px' }}>
          I am eager to apply my technical skills and growth mindset to dynamic engineering projects. Get in touch directly!
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid-3" style={{ marginBottom: '40px' }}>
        {/* Email Card */}
        <a href="mailto:golakiyajensisanjaybhai@gmail.com" className="card contact-card-link" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
          padding: '40px 24px'
        }}>
          <div style={{
            padding: '16px',
            backgroundColor: 'rgba(245, 197, 24, 0.05)',
            border: '1px solid rgba(245, 197, 24, 0.15)',
            borderRadius: '50%',
            display: 'flex',
            color: 'var(--primary)'
          }}>
            <Mail size={28} />
          </div>
          <div>
            <h3 style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '8px'
            }}>
              Email
            </h3>
            <span className="contact-link" style={{
              fontSize: '1.05rem',
              fontWeight: 600,
              wordBreak: 'break-all'
            }}>
              golakiyajensisanjaybhai@gmail.com
            </span>
          </div>
        </a>

        {/* Phone Card */}
        <a href="tel:+918799449722" className="card contact-card-link" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
          padding: '40px 24px'
        }}>
          <div style={{
            padding: '16px',
            backgroundColor: 'rgba(245, 197, 24, 0.05)',
            border: '1px solid rgba(245, 197, 24, 0.15)',
            borderRadius: '50%',
            display: 'flex',
            color: 'var(--primary)'
          }}>
            <Phone size={28} />
          </div>
          <div>
            <h3 style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '8px'
            }}>
              Call Me
            </h3>
            <span className="contact-link" style={{
              fontSize: '1.05rem',
              fontWeight: 600
            }}>
              +91 8799449722
            </span>
          </div>
        </a>

        {/* LinkedIn Card */}
        <a href="https://www.linkedin.com/in/jensi-golakiya-951598416" target="_blank" rel="noopener noreferrer" className="card contact-card-link" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
          padding: '40px 24px'
        }}>
          <div style={{
            padding: '16px',
            backgroundColor: 'rgba(245, 197, 24, 0.05)',
            border: '1px solid rgba(245, 197, 24, 0.15)',
            borderRadius: '50%',
            display: 'flex',
            color: 'var(--primary)'
          }}>
            <Linkedin size={28} />
          </div>
          <div>
            <h3 style={{
              fontSize: '0.8rem',
              color: 'var(--text-secondary)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '8px'
            }}>
              LinkedIn
            </h3>
            <span className="contact-link" style={{
              fontSize: '1.05rem',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}>
              jensi-golakiya-951598416
            </span>
          </div>
        </a>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '40px',
        marginTop: '24px'
      }}>
        {/* Languages panel */}
        <div className="card" style={{
          width: '100%',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '20px',
          padding: '32px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Languages size={20} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              Languages Spoken
            </h3>
          </div>
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {['Gujarati (Native)', 'Hindi (Fluent)', 'English (Professional)'].map((lang, idx) => (
              <span key={idx} style={{
                padding: '8px 16px',
                borderRadius: '8px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid var(--border)',
                fontSize: '0.9rem',
                fontWeight: 500,
                color: 'var(--text-primary)'
              }}>
                {lang}
              </span>
            ))}
          </div>
        </div>

        {/* Mail CTA Button */}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <a
            href="mailto:golakiyajensisanjaybhai@gmail.com"
            className="btn btn-primary"
            style={{
              padding: '16px 40px',
              fontSize: '1.05rem',
              gap: '12px',
              borderRadius: '9999px',
              boxShadow: '0 8px 30px rgba(245, 197, 24, 0.18)'
            }}
          >
            Send me mail
            <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  )
}
