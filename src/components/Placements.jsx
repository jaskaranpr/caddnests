const companies = [
  'Infosys', 'Wipro', 'TCS', 'HCL', 'L&T', 'Godrej',
  'Bosch', 'Siemens', 'Cognizant', 'Capgemini', 'Accenture', 'IBM',
]

const testimonials = [
  {
    name: 'Rahul Sharma',
    course: 'AutoCAD & Civil CADD',
    company: 'L&T Construction',
    role: 'Junior CAD Engineer',
    quote: "CADD Nest's practical approach helped me land a job at L&T within 2 weeks of completing the course. The instructors are exceptional and the placement team is very supportive.",
    initials: 'RS',
    avatarClass: 'avatar--orange',
    salary: '₹3.5 LPA',
  },
  {
    name: 'Priya Nair',
    course: 'Data Analytics',
    company: 'Wipro Technologies',
    role: 'Data Analyst',
    quote: "I switched careers from a non-IT background. The Data Analytics course at CADD Nest gave me the exact skills employers want. Got placed in 3 weeks!",
    initials: 'PN',
    avatarClass: 'avatar--blue',
    salary: '₹4.2 LPA',
  },
  {
    name: 'Mohammed Irfan',
    course: 'Full Stack Development',
    company: 'Capgemini',
    role: 'Software Developer',
    quote: "The hands-on project training is what sets CADD Nest apart. I built 4 real projects during the course which directly helped me crack my interview.",
    initials: 'MI',
    avatarClass: 'avatar--green',
    salary: '₹5.0 LPA',
  },
]

export default function Placements() {
  return (
    <section id="placements" className="placements-section">
      <div className="container">

        {/* Header */}
        <div className="placements-header">
          <span className="section-label">Placement Success</span>
          <h2 className="section-title">
            Our Students Work at<br />
            <span className="text-brand">Top Companies</span>
          </h2>
          <p className="placements-header__desc">
            500+ hiring partners across India. Our placement team actively connects students with real job opportunities.
          </p>
        </div>

        {/* Companies marquee */}
        <div className="companies-marquee">
          <div className="companies-track">
            {[...companies, ...companies].map((c, i) => (
              <div key={i} className="company-chip">{c}</div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, s) => (
                  <svg key={s} viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="testimonial-quote">"{t.quote}"</p>

              <div className="testimonial-salary">💰 Placed at {t.salary}</div>

              <div className="testimonial-profile">
                <div className={`testimonial-avatar ${t.avatarClass}`}>{t.initials}</div>
                <div>
                  <p className="testimonial-name">{t.name}</p>
                  <p className="testimonial-role">{t.role} · {t.company}</p>
                  <p className="testimonial-course">{t.course}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
