import { useScrollReveal } from '../../hooks/useScrollReveal'
import { navLinks } from '../../data/content'
import './Footer.css'

export default function Footer() {
  const ref = useScrollReveal({ delay: 100 })

  return (
    <footer id="footer" className="footer-section animate-footer" ref={ref}>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">BS.</div>
          <p className="footer-bio">
            Fresher Software Developer passionate about building intelligent digital experiences. 
            Open to full-time roles, internships & collaborations.
          </p>
          <div className="footer-status">
            <span className="status-dot"></span> Available for Work
          </div>
        </div>

        <div className="footer-nav">
          <h4>Navigation</h4>
          <ul>
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-tech">
          <h4>Built With</h4>
          <ul>
            <li>React 19</li>
            <li>Vite / JavaScript</li>
            <li>Framer Motion</li>
            <li>Vanilla CSS</li>
            <li>Vercel</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom wrap">
        <p className="footer-copy">© 2025 Bhavagna Sri Chandra. Made within Guntur</p>
        <p className="footer-tag">&lt;Bhavagna /&gt;</p>
      </div>
    </footer>
  )
}
