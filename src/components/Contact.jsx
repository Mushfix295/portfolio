import { useState } from 'react'
import axios from 'axios'
import './Contact.css'

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('http://localhost:5000/api/contact', form)
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
    setLoading(false)
  }

  return (
    <section id="contact" className="contact">
      <div className="section-header">
        <span className="section-number accent">05.</span>
        <h2 className="section-title">Get In Touch</h2>
        <div className="section-line"></div>
      </div>

      <div className="contact-layout">
        <div className="contact-info">
          <p className="contact-tagline">
            Currently open to <span className="accent">Lecturer positions</span> and 
            <span className="accent"> research collaborations</span>. 
            Feel free to reach out!
          </p>

          <div className="contact-links">
            <a href="mailto:mushfiq1315@gmail.com" className="contact-link">
              <span className="link-icon">📧</span>
              <div>
                <span className="link-label">Email</span>
                <span className="link-value">mushfiq1315@gmail.com</span>
              </div>
            </a>
            <a href="https://github.com/Mushfix295" target="_blank" className="contact-link">
              <span className="link-icon">🐙</span>
              <div>
                <span className="link-label">GitHub</span>
                <span className="link-value">github.com/Mushfix295</span>
              </div>
            </a>
            <a href="https://linkedin.com/in/mushfiqur-rahman05" target="_blank" className="contact-link">
              <span className="link-icon">💼</span>
              <div>
                <span className="link-label">LinkedIn</span>
                <span className="link-value">mushfiqur-rahman05</span>
              </div>
            </a>
            <div className="contact-link">
              <span className="link-icon">📍</span>
              <div>
                <span className="link-label">Location</span>
                <span className="link-value">Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Your message..."
              rows="5"
              value={form.message}
              onChange={handleChange}
              required
            />
          </div>

          {status === 'success' && (
            <p className="form-success">✅ Message sent successfully!</p>
          )}
          {status === 'error' && (
            <p className="form-error">❌ Something went wrong. Try again.</p>
          )}

          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message →'}
          </button>
        </form>
      </div>
    </section>
  )
}

export default Contact