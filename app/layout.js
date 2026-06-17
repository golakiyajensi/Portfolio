import './globals.css'
import Navbar from '@/components/navbar'

export const metadata = {
  title: 'Jensi Golakiya | Professional Portfolio',
  description: 'Full Stack Web Developer Portfolio of Jensi Golakiya. Motivated web development enthusiast with experience building responsive interfaces, API integrations, and backends.',
  robots: 'index, follow',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
        <footer style={{
          padding: '40px 24px',
          borderTop: '1px solid var(--border)',
          textAlign: 'center',
          backgroundColor: 'var(--footer-bg)',
          position: 'relative',
          zIndex: 10
        }}>
          <div style={{ maxWidth: 'var(--max-width)', margin: '0 auto' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              © {new Date().getFullYear()} Jensi Golakiya. All rights reserved.
            </p>
            <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.3)', marginTop: '8px' }}>
              Designed & Built with Next.js & Vanilla CSS
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
