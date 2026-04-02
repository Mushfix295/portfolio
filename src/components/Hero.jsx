import { useEffect, useState } from 'react'
import './Hero.css'

const Hero = () => {
  const roles = [
    'CS Researcher',
    'Deep Learning Engineer',
    'Medical AI Developer',
    'Aspiring Lecturer'
  ]
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout

    if (typing) {
      if (displayed.length < currentRole.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentRole.slice(0, displayed.length + 1))
        }, 80)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1))
        }, 40)
      } else {
        setRoleIndex((prev) => (prev + 1) % roles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  return (
    <section id="hero" className="hero">
      {/* Background grid */}
      <div className="hero-grid"></div>

      <div className="hero-content">
        <p className="hero-greeting">
          <span className="accent">{'>'}</span> Hello, World! I'm
        </p>

        <h1 className="hero-name">
          Mushfiqur<br />
          <span className="accent">Rahman</span>
        </h1>

        <div className="hero-role">
          <span className="accent">// </span>
          <span className="typed">{displayed}</span>
          <span className="cursor">|</span>
        </div>

        <p className="hero-bio">
          CS Graduate from BRAC University (3.91 GPA) with research in 
          <span className="accent"> Deep Learning</span> & 
          <span className="accent"> Medical Image Analysis</span>. 
          Passionate about AI-driven healthcare solutions.
        </p>

        <div className="hero-buttons">
          <a href="#research" className="btn-primary">View Research ↓</a>
          <a href="#contact" className="btn-secondary">Get In Touch</a>
        </div>

        <div className="hero-socials">
          <a href="https://github.com/Mushfix295" target="_blank">GitHub</a>
          <span className="divider">·</span>
          <a href="https://linkedin.com/in/mushfiqur-rahman05" target="_blank">LinkedIn</a>
          <span className="divider">·</span>
          <a href="mailto:mushfiq1315@gmail.com">Email</a>
        </div>
      </div>

      {/* Floating glow */}
      <div className="hero-glow"></div>
    </section>
  )
}

export default Hero