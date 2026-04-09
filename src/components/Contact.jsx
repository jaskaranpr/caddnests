import { useState } from 'react'

const branches = [
  {
    name: 'Rajajinagar Branch',
    address: 'Dr Rajkumar Road, Near Navarang Theatre, 2nd Stage, Rajajinagar, Bangalore',
    phone: '97404 44363 / 97404 42121',
    icon: '🏢',
  },
  {
    name: 'Basavanagudi Branch',
    address: 'Mount Joy Road, Hanumanthanagar, Basavanagudi, Bangalore',
    phone: '99721 77744',
    icon: '🏫',
  },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', course: '', mode: '' })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="contact-glow" />

      <div className="container">

        {/* Header */}
        <div className="contact-header">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title section-title--white">
            Ready to Start Your<br />
            <span className="text-brand">Career Journey?</span>
          </h2>
          <p className="contact-header__desc">
            Fill in the form and our counsellor will call you back within 2 hours.
            No commitment required — just a conversation.
          </p>
        </div>

        <div className="contact-layout">

          {/* Form */}
          <div className="contact-form-wrap">
            {sent ? (
              <div className="form-thanks">
                <div className="form-thanks__icon">✅</div>
                <h3 className="form-thanks__title">Thank You!</h3>
                <p className="form-thanks__desc">Our counsellor will call you within 2 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 className="contact-form-title">Request a Free Counselling Session</h3>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      className="form-input"
                      name="name" required
                      value={form.name} onChange={handleChange}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      className="form-input"
                      name="phone" required
                      value={form.phone} onChange={handleChange}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    className="form-input"
                    name="email" type="email"
                    value={form.email} onChange={handleChange}
                    placeholder="you@email.com"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Course of Interest *</label>
                    <select
                      className="form-select"
                      name="course" required
                      value={form.course} onChange={handleChange}
                    >
                      <option value="">Select a course…</option>
                      <option>AutoCAD 2D &amp; 3D</option>
                      <option>Civil CADD</option>
                      <option>Architectural CADD</option>
                      <option>Mechanical CADD</option>
                      <option>Interior Design</option>
                      <option>SAP S/4 HANA</option>
                      <option>Data Analytics</option>
                      <option>Digital Marketing</option>
                      <option>Full Stack Development</option>
                      <option>Graphic Design</option>
                      <option>Animation &amp; Multimedia</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Mode</label>
                    <select
                      className="form-select"
                      name="mode"
                      value={form.mode} onChange={handleChange}
                    >
                      <option value="">Select mode…</option>
                      <option>Online</option>
                      <option>Offline – Rajajinagar</option>
                      <option>Offline – Basavanagudi</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="form-submit">
                  Get Free Counselling →
                </button>
                <p className="form-disclaimer">By submitting you agree to be contacted. No spam ever.</p>
              </form>
            )}
          </div>

          {/* Info panel */}
          <div className="contact-info">

            <div className="contact-info-card">
              <h4 className="contact-info-card__title">Direct Contact</h4>
              <div className="contact-info-links">
                <a href="tel:9740444363" className="contact-info-link">
                  <span className="contact-info-link__icon">📞</span>
                  <span>97404 44363</span>
                </a>
                <a href="tel:9740442121" className="contact-info-link">
                  <span className="contact-info-link__icon">📞</span>
                  <span>97404 42121</span>
                </a>
                <a href="mailto:caddnestindia@gmail.com" className="contact-info-link">
                  <span className="contact-info-link__icon">✉️</span>
                  <span>caddnestindia@gmail.com</span>
                </a>
                <div className="contact-info-link">
                  <span className="contact-info-link__icon">🕐</span>
                  <span>Mon–Sat: 7AM – 8PM</span>
                </div>
              </div>
            </div>

            {branches.map((b, i) => (
              <div key={i} className="branch-card">
                <div className="branch-header">
                  <span className="branch-icon">{b.icon}</span>
                  <h4 className="branch-name">{b.name}</h4>
                </div>
                <p className="branch-addr">{b.address}</p>
                <a
                  href={`tel:${b.phone.split('/')[0].trim().replace(/\s/g, '')}`}
                  className="branch-phone"
                >
                  📞 {b.phone}
                </a>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  )
}
