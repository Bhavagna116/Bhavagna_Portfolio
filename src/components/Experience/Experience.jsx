import Section from '../Section/Section'
import AnimateReveal from '../AnimateReveal/AnimateReveal'
import { experiences } from '../../data/content'
import './Experience.css'

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="timeline-list">
        {experiences.map((exp, i) => (
          <AnimateReveal key={i} as="article" className="experience-item card animate-item" delay={i * 100}>
            <h3>{exp.title}</h3>
            <p className="exp-meta">{exp.org} <span>/ {exp.period}</span></p>
            <ul>
              {exp.description.map((desc, j) => (
                <li key={j}>{desc}</li>
              ))}
            </ul>
            <div className="exp-tags">
              {exp.tags.map((tag) => (
                <span key={tag} className="tag exp-tag">{tag}</span>
              ))}
            </div>
          </AnimateReveal>
        ))}
      </div>
    </Section>
  )
}
