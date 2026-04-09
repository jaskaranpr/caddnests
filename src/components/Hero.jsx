import heroImg from '../assets/hero.png'

const badges = [
  { icon: '✅', text: 'ISO 9001:2015 Certified' },
  { icon: '🏆', text: '10+ Years Excellence' },
  { icon: '💼', text: '100% Placement Assistance' },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__blob hero__blob--1" />
      <div className="hero__blob hero__blob--2" />
      <div className="hero__dots" />

      <div className="hero__inner">

        {/* Left content */}
        <div className="hero__content">
          <div className="hero__pill fade-up">
            <span className="hero__pill-dot" />
            Bangalore's #1 Training Institute
          </div>

          <h1 className="hero__title fade-up">
            Launch Your{' '}
            <span className="hero__title-accent">
              Dream Career
              <svg className="hero__underline" viewBox="0 0 300 12" fill="none">
                <path d="M2 9C60 3 120 1 180 4C220 6 260 8 298 6" stroke="#F97316" strokeWidth="3" strokeLinecap="round" opacity="0.5"/>
              </svg>
            </span>
            {' '}with Industry‑Ready Skills
          </h1>

          <p className="hero__desc fade-up delay-1">
            Job-oriented courses in CADD, SAP, Data Analytics, Digital Marketing &amp;
            Software Development. Real training. Real placements.
          </p>

          <div className="hero__btns fade-up delay-2">
            <a href="#courses" className="btn btn--brand btn--lg">
              Explore Courses
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a href="tel:9740444363" className="btn btn--outline btn--lg">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </a>
          </div>

          <div className="hero__trusts fade-up delay-3">
            {badges.map((b, i) => (
              <div key={i} className="hero__trust-badge">
                <span>{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right card */}
        <div className="hero__card-wrap fade-up delay-2">
          <div className="hero__card">
            <div className="hero__card-img">
              <img src={heroImg} alt="CADD Nest Training" />
            </div>
            <div className="hero__card-stats">
              {[
                { n: '5000+', l: 'Students Trained' },
                { n: '16+',   l: 'Courses Offered' },
                { n: '98%',   l: 'Placement Rate' },
              ].map((s, i) => (
                <div key={i} className="hero__stat">
                  <p className="hero__stat-num">{s.n}</p>
                  <p className="hero__stat-label">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="hero__chip hero__chip--tr">
            <p className="hero__chip-title">10+ Years</p>
            <p className="hero__chip-sub">of Excellence</p>
          </div>

          <div className="hero__chip hero__chip--bl hero__chip--white">
            <div className="hero__chip-icon">✅</div>
            <div>
              <p className="hero__chip-title hero__chip-title--dark">ISO Certified</p>
              <p className="hero__chip-sub hero__chip-sub--dark">9001:2015</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__wave">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 28C840 36 960 40 1080 36C1200 32 1320 20 1380 14L1440 8V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  )
}
