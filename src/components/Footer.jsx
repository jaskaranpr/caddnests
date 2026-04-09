const courseLinks = [
  'AutoCAD 2D & 3D', 'Civil CADD', 'Mechanical CADD', 'Architectural CADD',
  'Interior Design', 'SAP S/4 HANA', 'Data Analytics', 'Digital Marketing',
]

const quickLinks = ['About Us', 'Our Courses', 'Placements', 'Blog', 'Contact']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__grid">

          {/* Brand */}
          <div>
            <div className="footer__brand-logo">
              <div className="footer__logo-icon">CN</div>
              <div>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: '#fff' }}>CADD</span>
                <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '18px', color: 'var(--brand)' }}>Nest</span>
              </div>
            </div>

            <p className="footer__brand-desc">
              Bangalore's #1 Job-Oriented Training Institute for CADD, SAP, Digital Marketing,
              Graphic Design, Data Analytics &amp; IT Software Courses.
            </p>

            <div className="footer__cert">
              <span>✅</span>
              <span>ISO 9001:2015 Certified</span>
            </div>

            <div className="footer__social">
              {[
                { label: 'Facebook',  icon: 'f',   href: '#' },
                { label: 'Instagram', icon: '📷',  href: '#' },
                { label: 'YouTube',   icon: '▶',   href: '#' },
                { label: 'Twitter',   icon: '𝕏',   href: '#' },
              ].map(s => (
                <a key={s.label} href={s.href} aria-label={s.label} className="footer__social-btn">
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div>
            <h4 className="footer__col-title">Our Courses</h4>
            <ul className="footer__links">
              {courseLinks.map(c => (
                <li key={c}>
                  <a href="#courses" className="footer__link">{c}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="footer__col-title">Quick Links</h4>
            <ul className="footer__links">
              {quickLinks.map(l => (
                <li key={l}>
                  <a href={`#${l.toLowerCase().replace(/\s/g, '-')}`} className="footer__link">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer__col-title">Contact Us</h4>
            {[
              { icon: '📞', text: '97404 44363 / 97404 42121' },
              { icon: '📞', text: '99721 77744' },
              { icon: '✉️', text: 'caddnestindia@gmail.com' },
              { icon: '📍', text: 'Rajajinagar & Basavanagudi, Bangalore' },
              { icon: '🕐', text: 'Mon–Sat: 7AM – 8PM' },
            ].map((c, i) => (
              <div key={i} className="footer__contact-item">
                <span>{c.icon}</span>
                <span>{c.text}</span>
              </div>
            ))}
          </div>

        </div>

        <div className="footer__bottom">
          <p className="footer__copy">© {new Date().getFullYear()} CADD Nest Training Institute. All rights reserved.</p>
          <p className="footer__copy">Rajajinagar &amp; Basavanagudi, Bangalore</p>
        </div>
      </div>
    </footer>
  )
}
