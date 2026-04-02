import { useState } from 'react'
import './Projects.css'

const projects = [
  {
    title: 'Object Detection Car',
    desc: 'Autonomous prototype performing real-time obstacle and traffic sign detection using computer vision.',
    tech: ['Python', 'OpenCV', 'Arduino'],
    category: 'Hardware',
    icon: '🚗',
  },
  {
    title: 'Club Management System',
    desc: 'Full-stack platform with normalized database schemas for managing university club events and schedules.',
    tech: ['HTML/CSS', 'JavaScript', 'SQL'],
    category: 'Web',
    icon: '🌐',
  },
  {
    title: 'Custom OS Shell',
    desc: 'CLI shell executing system commands via fork()/exec() with robust signal handling and background process management.',
    tech: ['C', 'Linux', 'Unix'],
    category: 'Systems',
    icon: '💻',
  },
  {
    title: 'Car Racing Game Engine',
    desc: '3D engine implementing physics dynamics, collision detection, and real-time texture rendering.',
    tech: ['C++', 'OpenGL'],
    category: 'Graphics',
    icon: '🎮',
  },
  {
    title: 'Enterprise Network Topology',
    desc: 'Architected a secure network for 1,600+ hosts with VLSM, redundancy, and full service deployment.',
    tech: ['Packet Tracer', 'OSPF', 'VLSM'],
    category: 'Network',
    icon: '🌐',
  },
  {
    title: 'Fire Extinguisher Robot',
    desc: 'Autonomous robot using sensor fusion to detect and extinguish fires in simulated environments.',
    tech: ['Embedded C', 'Arduino'],
    category: 'Hardware',
    icon: '🤖',
  },
]

const categories = ['All', 'Web', 'Systems', 'Hardware', 'Graphics', 'Network']

const Projects = () => {
  const [active, setActive] = useState('All')

  const filtered = active === 'All'
    ? projects
    : projects.filter(p => p.category === active)

  return (
    <section id="projects" className="projects">
      <div className="section-header">
        <span className="section-number accent">03.</span>
        <h2 className="section-title">Projects</h2>
        <div className="section-line"></div>
      </div>

      <div className="filter-tabs">
        {categories.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${active === cat ? 'active' : ''}`}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map(project => (
          <div key={project.title} className="project-card">
            <div className="project-top">
              <span className="project-icon">{project.icon}</span>
              <span className="project-category">{project.category}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="project-tech">
              {project.tech.map(t => (
                <span key={t} className="tech-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects