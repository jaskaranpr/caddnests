const features = [
  {
    icon: '👨‍🏫',
    title: 'Industry-Certified Instructors',
    desc: 'Learn from working professionals with real-world experience in top companies — not just theory.',
  },
  {
    icon: '🛠️',
    title: 'Hands-On Real Projects',
    desc: 'Every course includes live projects and case studies to build your portfolio before you graduate.',
  },
  {
    icon: '💼',
    title: 'Assured Placement Assistance',
    desc: 'Dedicated placement team with 500+ hiring partners across Bangalore and beyond.',
  },
  {
    icon: '📋',
    title: 'Proper Study Materials',
    desc: 'Structured course materials, recordings, and notes provided for every module.',
  },
  {
    icon: '🌐',
    title: 'Online & Offline Classes',
    desc: 'Flexible learning modes to fit your schedule — attend from home or at our Bangalore centres.',
  },
  {
    icon: '🎓',
    title: 'Internship Opportunities',
    desc: 'Assured internship tie-ups with companies to give you real work experience post-training.',
  },
]

export default function WhyCaddNest() {
  return (
    <section id="about" className="why-section">
      <div className="container">
        <div className="why-grid">

          {/* Left */}
          <div className="why-left">
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title" style={{ marginBottom: '20px' }}>
              More Than Just<br />
              <span className="text-brand">a Training Centre</span>
            </h2>

            <p className="why-left__desc">
              CADD Nest is Bangalore's most trusted job-oriented training institute
              — combining expert instruction, real projects, and guaranteed career support.
            </p>

            <div className="why-highlight">
              <div className="why-highlight__icon">🚀</div>
              <div>
                <h4 className="why-highlight__title">From Training to Employment</h4>
                <p className="why-highlight__desc">
                  Our end-to-end career support includes resume building, mock interviews,
                  LinkedIn optimization, and direct company referrals.
                </p>
              </div>
            </div>

            <div className="why-actions">
              <a href="#contact" className="btn btn--brand btn--md">Start Learning Today</a>
              <a href="tel:9740444363" className="why-call-link">📞 Call Us</a>
            </div>
          </div>

          {/* Right */}
          <div className="why-features">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <span className="feature-card__icon">{f.icon}</span>
                <h4 className="feature-card__title">{f.title}</h4>
                <p className="feature-card__desc">{f.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
