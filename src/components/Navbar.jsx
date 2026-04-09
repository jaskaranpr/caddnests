import { useState, useEffect } from 'react'

const courses = [
  'AutoCAD 2D & 3D', 'Civil CADD', 'Mechanical CADD', 'Architectural CADD',
  'Interior Design', 'SAP S/4 HANA', 'Data Analytics', 'Digital Marketing',
  'Full Stack Development', 'Graphic Design', 'Animation & Multimedia',
]

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [coursesOpen, setCoursesOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <div className="topbar">
        🎓 Bangalore's #1 Job-Oriented Training Institute &nbsp;·&nbsp; ISO 9001:2015 Certified &nbsp;·&nbsp; Call: 97404 44363
      </div>

      <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
        <div className="navbar__inner">

          {/* Logo */}
          <a href="#" className="navbar__logo">
            <div className="navbar__logo-icon">CN</div>
            <div className="navbar__logo-text">
              <span className="navbar__logo-cadd">CADD</span>
              <span className="navbar__logo-nest">Nest</span>
              <span className="navbar__logo-sub">Training Institute</span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="navbar__nav">
            <div
              className="navbar__dropdown-wrap"
              onMouseEnter={() => setCoursesOpen(true)}
              onMouseLeave={() => setCoursesOpen(false)}
            >
              <button className="navbar__link">
                Courses
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {coursesOpen && (
                <div className="navbar__dropdown">
                  {courses.map(c => (
                    <a key={c} href="#courses" className="navbar__dropdown-item">{c}</a>
                  ))}
                </div>
              )}
            </div>

            {['About', 'Placements', 'Contact'].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`} className="navbar__link">{l}</a>
            ))}
          </nav>

          {/* Right CTA */}
          <div className="navbar__cta">
            <a href="tel:9740444363" className="navbar__phone">97404 44363</a>
            <a href="#contact" className="btn btn--brand btn--sm">Enroll Now →</a>
          </div>

          {/* Hamburger */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span className={`bar bar--top${menuOpen ? ' open' : ''}`} />
            <span className={`bar bar--mid${menuOpen ? ' open' : ''}`} />
            <span className={`bar bar--bot${menuOpen ? ' open' : ''}`} />
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="navbar__mobile">
            {courses.slice(0, 5).map(c => (
              <a key={c} href="#courses" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">{c}</a>
            ))}
            <a href="#courses" onClick={() => setMenuOpen(false)} className="navbar__mobile-all">View all courses →</a>
            <a href="#contact" onClick={() => setMenuOpen(false)} className="btn btn--brand btn--full">Enroll Now</a>
          </div>
        )}
      </header>
    </>
  )
}
