import { useEffect, useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { profileImage } from '../../data/content'
import './Hero.css'

const FLIP_INTERVAL = 3500

export default function Hero() {
  const [flipped, setFlipped] = useState(false)
  const [imageError, setImageError] = useState(false)
  const contentRef = useScrollReveal({ delay: 0 })
  const photoRef = useScrollReveal({ delay: 150 })
  const titleRef = useScrollReveal({ delay: 100 })
  const subtitleRef = useScrollReveal({ delay: 200 })
  const taglineRef = useScrollReveal({ delay: 300 })
  const actionsRef = useScrollReveal({ delay: 400 })
  const statsRef = useScrollReveal({ delay: 450 })

  useEffect(() => {
    const id = setInterval(() => setFlipped((f) => !f), FLIP_INTERVAL)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-inner wrap">
        <div className="hero-content">
          <div className="hero-available animate-hero" ref={contentRef}>
            <span className="status-dot"></span> Available for New Opportunities
          </div>
          <p className="hero-greeting animate-hero">
            Hello, I'm
          </p>
          <h1 className="hero-title animate-hero" ref={titleRef}>
            BHAVAGNA SRI CHANDRA
          </h1>
          <p className="hero-subtitle animate-hero" ref={subtitleRef}>
            Software Engineer & Architect
          </p>
          <p className="hero-tagline animate-hero" ref={taglineRef}>
            AI Enthusiast | Bridging the gap between complex AI/ML research and production-grade software. Engineering scalable, secure, and intelligent systems that define the future of technology.
          </p>
          <div className="hero-actions animate-hero" ref={actionsRef}>
            <a href="#projects" className="btn btn-primary">
              Explore Work
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-visual animate-hero" ref={photoRef}>
          <div className="hero-profile-frame">
            <div className="hero-profile-ring" />
            <div className={`hero-profile-flip ${flipped ? 'flipped' : ''}`}>
              <div className="hero-profile-front">
                <span>BS</span>
              </div>
              <div className="hero-profile-back">
                {imageError ? (
                  <span className="hero-profile-placeholder">Photo</span>
                ) : (
                  <img
                    src={profileImage}
                    alt="BHAVAGNA SRI CHANDRA"
                    onError={() => setImageError(true)}
                  />
                )}
              </div>
            </div>
          </div>
          <div className="hero-stats animate-hero" ref={statsRef}>
            <div className="hero-stat">
              <span className="hero-stat-value">6.86</span>
              <span className="hero-stat-label">CGPA</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">12+</span>
              <span className="hero-stat-label">Repos</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-value">10+</span>
              <span className="hero-stat-label">Skills</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-line" />
      </div>
    </section>
  )
}
