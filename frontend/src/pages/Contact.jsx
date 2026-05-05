import { useState } from 'react'
import './Contact.css'

const contactInfo = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'zeeshankhattak4u@gmail.com',
    link: 'mailto:zeeshankhattak4u@gmail.com',
    color: '#63b3ed',
  },
  {
    icon: '💬',
    label: 'WhatsApp',
    value: '+92 370 0186755',
    link: 'https://wa.me/923700186755',
    color: '#25d366',
  },
  {
    icon: '🏛',
    label: 'Institution',
    value: 'KUST, Kohat, Pakistan',
    link: null,
    color: '#f6ad55',
  },
]

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.message) return
    const mailtoLink = `mailto:zeeshankhattak4u@gmail.com?subject=${encodeURIComponent(form.subject || 'Website Inquiry')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    window.location.href = mailtoLink
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <main className="contact-page">

      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-container">
          <span className="section-tag">Get In Touch</span>
          <h1 className="contact-hero-title">Contact Us</h1>
          <p className="contact-hero-subtitle">
            Have a question about courses, research, or collaboration?
            We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="contact-body">
        <div className="contact-container">
          <div className="contact-grid">

            {/* Left — Info */}
            <div className="contact-left">
              <h2 className="contact-info-title">Let's Connect</h2>
              <p className="contact-info-text">
                Reach out through any of the channels below.
                WhatsApp is the fastest way to get a response
                regarding course enrollment.
              </p>

              <div className="contact-cards">
                {contactInfo.map((info) => (
                  <div className="contact-info-card" key={info.label} style={{ borderColor: `${info.color}20` }}>
                    <div className="contact-info-icon" style={{ color: info.color, background: `${info.color}12` }}>
                      {info.icon}
                    </div>
                    <div>
                      <span className="contact-info-label">{info.label}</span>
                      {info.link ? (
                        <a href={info.link} target="_blank" rel="noreferrer" className="contact-info-value" style={{ color: info.color }}>
                          {info.value}
                        </a>
                      ) : (
                        <span className="contact-info-value">{info.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/923700186755"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-cta"
              >
                <span>💬</span>
                <div>
                  <strong>Chat on WhatsApp</strong>
                  <small>Fastest response — usually within hours</small>
                </div>
                <span className="cta-arrow">→</span>
              </a>
            </div>

            {/* Right — Form */}
            <div className="contact-right">
              <div className="contact-form-box">
                <h3 className="form-title">Send a Message</h3>

                {sent && (
                  <div className="form-success">
                    ✅ Opening your email client...
                  </div>
                )}

                <div className="form-group">
                  <label>Your Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="e.g. Ahmed Ali"
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="e.g. Course Enrollment Query"
                    value={form.subject}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label>Message</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder="Write your message here..."
                    value={form.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button className="form-submit" onClick={handleSubmit}>
                  ✉️ Send Message
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

    </main>
  )
}

export default Contact;