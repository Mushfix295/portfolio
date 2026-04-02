import './About.css'

const About = () => {
  return (
    <section id="about" className="about">
      <div className="section-header">
        <span className="section-number accent">01.</span>
        <h2 className="section-title">About Me</h2>
        <div className="section-line"></div>
      </div>

      <div className="about-content">
        <div className="about-text">
          <p>
            I'm a Computer Science graduate from <span className="accent">BRAC University</span> 
            (GPA: 3.91/4.00), passionate about research at the intersection of 
            <span className="accent"> Deep Learning</span> and <span className="accent">Healthcare</span>.
          </p>
          <p>
            My undergraduate thesis focused on building a 
            <span className="accent"> 3D Convolutional Neural Network</span> for automated 
            coronary artery segmentation — achieving 84.6% Dice Score with 83% fewer 
            parameters than baseline architectures.
          </p>
          <p>
            Beyond research, I have hands-on teaching experience as a 
            <span className="accent"> Student Tutor</span> for Data Structures, 
            mentoring 50+ students weekly in Java programming. I'm currently 
            seeking a <span className="accent">Lecturer position</span> to contribute 
            to academia while continuing research in Medical AI.
          </p>

          <div className="about-stats">
            <div className="stat">
              <span className="stat-number accent">3.91</span>
              <span className="stat-label">GPA / 4.00</span>
            </div>
            <div className="stat">
              <span className="stat-number accent">50+</span>
              <span className="stat-label">Students Mentored</span>
            </div>
            <div className="stat">
              <span className="stat-number accent">84.6%</span>
              <span className="stat-label">Dice Score</span>
            </div>
            <div className="stat">
              <span className="stat-number accent">83%</span>
              <span className="stat-label">Fewer Parameters</span>
            </div>
          </div>
        </div>

        <div className="about-details">
          <div className="detail-card">
            <h3><span className="accent">▹</span> Education</h3>
            <ul>
              <li>
                <span className="accent">B.Sc. Computer Science</span>
                <span>BRAC University · 2022–2026</span>
              </li>
              <li>
                <span className="accent">HSC</span>
                <span>Notre Dame College · 2021</span>
              </li>
              <li>
                <span className="accent">SSC</span>
                <span>St. Gregory's High School · 2019</span>
              </li>
            </ul>
          </div>

          <div className="detail-card">
            <h3><span className="accent">▹</span> Interests</h3>
            <ul>
              <li><span>Medical Image Analysis</span></li>
              <li><span>3D Computer Vision</span></li>
              <li><span>Model Optimization</span></li>
              <li><span>Teaching & Mentorship</span></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About