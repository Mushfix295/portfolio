import './Skills.css'

const skillGroups = [
  {
    title: 'Programming Languages',
    icon: '💻',
    skills: ['Python', 'C++', 'Java', 'MATLAB', 'Assembly (x86)', 'SQL', 'HTML/CSS'],
  },
  {
    title: 'AI / ML Frameworks',
    icon: '🧠',
    skills: ['PyTorch', 'TensorFlow', 'Keras', 'NumPy', 'Matplotlib', '3D Slicer', 'Nibabel'],
  },
  {
    title: 'Systems & Networking',
    icon: '🌐',
    skills: ['Linux/Unix', 'Shell Scripting', 'Cisco Packet Tracer', 'VLSM', 'OSPF', 'ACLs'],
  },
  {
    title: 'Tools & Technologies',
    icon: '🛠️',
    skills: ['Git', 'LaTeX', 'OpenGL', 'Digital Logic', 'VS Code', 'MongoDB', 'Express.js'],
  },
]

const levels = [
  { name: 'Python',    pct: 90 },
  { name: 'C++',       pct: 80 },
  { name: 'Java',      pct: 85 },
  { name: 'PyTorch',   pct: 85 },
  { name: 'SQL',       pct: 75 },
  { name: 'React.js',  pct: 60 },
]

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="section-header">
        <span className="section-number accent">04.</span>
        <h2 className="section-title">Skills</h2>
        <div className="section-line"></div>
      </div>

      <div className="skills-layout">
        <div className="skills-tags">
          {skillGroups.map(group => (
            <div key={group.title} className="skill-group">
              <h3>
                <span>{group.icon}</span> {group.title}
              </h3>
              <div className="tags-wrap">
                {group.skills.map(skill => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-bars">
          <h3>Proficiency</h3>
          {levels.map(item => (
            <div key={item.name} className="bar-item">
              <div className="bar-label">
                <span>{item.name}</span>
                <span className="accent">{item.pct}%</span>
              </div>
              <div className="bar-track">
                <div
                  className="bar-fill"
                  style={{ width: `${item.pct}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills