'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Mail, Phone, MapPin, Download } from 'lucide-react'

export default function Hero() {
  const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer']
  const [displayText, setDisplayText] = useState('')
  const [roleIndex, setRoleIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    let timer
    const currentRole = roles[roleIndex]

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentRole.length) {
        timer = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length + 1))
        }, 120) // Typing speed (ms)
      } else {
        // Pause at full word before deleting
        timer = setTimeout(() => {
          setIsDeleting(true)
        }, 2000) // Pause duration (ms)
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentRole.substring(0, displayText.length - 1))
        }, 60) // Deleting speed (ms)
      } else {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      }
    }

    return () => clearTimeout(timer)
  }, [displayText, isDeleting, roleIndex, roles])

  return (
    <section id="hero" className="animate-fade-in">
      <div className="hero-grid" style={{ alignItems: 'center', width: '100%' }}>
        {/* Left side info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div>
            <span className="badge" style={{ marginBottom: '16px' }}>Available for Opportunities</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', lineHeight: 1.1, marginBottom: '8px' }}>
              Hi, I'm <span style={{
                background: 'var(--hero-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block'
              }}>Jensi Golakiya</span>
            </h1>
            <h2 style={{
              fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              color: 'var(--text-primary)',
              minHeight: '40px',
              display: 'flex',
              alignItems: 'center',
              fontWeight: 600
            }}>
              <span style={{ color: 'var(--primary)', marginRight: '8px' }}>&lt;</span>
              <span>
                {displayText}
                <span className="cursor-blink" style={{ color: 'var(--primary)', fontWeight: 'normal', marginLeft: '2px' }}>|</span>
              </span>
              <span style={{ color: 'var(--primary)', marginLeft: '8px' }}>&gt;</span>
            </h2>
          </div>

          <p style={{ fontSize: '1.1rem', maxWidth: '550px' }}>
            Motivated and detail-oriented web development enthusiast with a strong foundation in coding and design principles. Eager to apply technical skills and a growth mindset in a dynamic environment to contribute to innovative projects and enhance user experiences.
          </p>

          {/* Contact Details Badges */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            marginTop: '8px',
            color: 'var(--text-secondary)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ color: 'var(--primary)', display: 'flex' }}><Mail size={18} /></div>
              <a href="mailto:golakiyajensisanjaybhai@gmail.com" className="hover-link">golakiyajensisanjaybhai@gmail.com</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ color: 'var(--primary)', display: 'flex' }}><Phone size={18} /></div>
              <a href="tel:+918799449722" className="hover-link">+91 8799449722</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ color: 'var(--primary)', display: 'flex' }}><MapPin size={18} /></div>
              <span>Ahmedabad, India</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '16px' }}>
            <a href="#projects" className="btn btn-primary">
              View Projects <ArrowRight size={18} />
            </a>
            <a href="/assets/resume.pdf" download className="btn btn-secondary" style={{ gap: '8px' }}>
              Download Resume <Download size={18} />
            </a>
          </div>
        </div>

        {/* Right side profile image with animated circles */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          height: '450px',
          width: '100%',
          overflow: 'visible'
        }} className="hero-profile-container">

          {/* Animated Glow Pulsing Ring */}
          <div className="animate-pulse-ring" style={{
            position: 'absolute',
            width: '320px',
            height: '320px',
            borderRadius: '50%',
            backgroundColor: 'rgba(56, 189, 248, 0.02)',
            boxShadow: '0 0 50px rgba(56, 189, 248, 0.2)',
            border: '2px solid rgba(56, 189, 248, 0.15)',
            zIndex: 1
          }}></div>

          {/* Animated Dashed Rotate Ring (Outer) */}
          <div className="animate-spin-cw" style={{
            position: 'absolute',
            width: '345px',
            height: '345px',
            borderRadius: '50%',
            border: '2px dashed var(--primary)',
            opacity: 0.6,
            zIndex: 2
          }}></div>

          {/* Animated Dotted Rotate Ring (Inner) */}
          <div className="animate-spin-ccw" style={{
            position: 'absolute',
            width: '305px',
            height: '305px',
            borderRadius: '50%',
            border: '2px dotted rgba(255, 255, 255, 0.2)',
            zIndex: 2
          }}></div>

          {/* Profile Photo Wrapper */}
          <div style={{
            position: 'relative',
            width: '275px',
            height: '275px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '4px solid #060913',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
            zIndex: 3,
            transition: 'var(--transition-smooth)'
          }} className="profile-img-wrap">
            <img
              src="/assets/profile.jpg"
              alt="Jensi Golakiya Profile"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'var(--transition-smooth)'
              }}
              className="profile-img"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
