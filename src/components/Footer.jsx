import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <p>
          Designed & Built by <span className="accent">Mushfiqur Rahman</span>
        </p>
        <p className="footer-sub">
          CS Researcher · BRAC University · Dhaka, Bangladesh
        </p>
        <div className="footer-links">
          <a href="https://github.com/Mushfix295" target="_blank">GitHub</a>
          <a href="https://linkedin.com/in/mushfiqur-rahman05" target="_blank">LinkedIn</a>
          <a href="mailto:mushfiq1315@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer