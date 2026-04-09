import { useState } from 'react'

const categories = [
  { label: 'All',                  id: 'all'      },
  { label: 'CADD & Design',        id: 'cadd'     },
  { label: 'IT & Software',        id: 'it'       },
  { label: 'Business & Analytics', id: 'biz'      },
  { label: 'Creative',             id: 'creative' },
]

const courses = [
  {
    cat: 'cadd', icon: '📐', title: 'AutoCAD 2D & 3D',
    duration: '3–6 Months', mode: 'Online / Offline',
    badge: 'Most Popular', badgeClass: 'badge--orange',
    desc: 'Industry-standard 2D drafting & 3D modeling used in civil, mechanical, and architectural projects.',
    skills: ['2D Drafting', '3D Modeling', 'Layout & Printing'],
  },
  {
    cat: 'cadd', icon: '🏗️', title: 'Civil CADD',
    duration: '3 Months', mode: 'Online / Offline',
    badge: 'High Demand', badgeClass: 'badge--blue',
    desc: 'Comprehensive civil engineering CAD training covering site plans, structural drawings, and road design.',
    skills: ['Site Planning', 'Structural Drawings', 'AutoCAD Civil 3D'],
  },
  {
    cat: 'cadd', icon: '🏛️', title: 'Architectural CADD',
    duration: '3–4 Months', mode: 'Online / Offline',
    badge: null, badgeClass: '',
    desc: 'Full architectural drafting — floor plans, elevations, sections, and 3D walkthroughs.',
    skills: ['Floor Plans', 'Revit BIM', '3D Visualization'],
  },
  {
    cat: 'cadd', icon: '🛋️', title: 'Interior Design',
    duration: '4 Months', mode: 'Online / Offline',
    badge: 'New Batch', badgeClass: 'badge--green',
    desc: 'Professional interior design training covering space planning, materials, and 3D rendering.',
    skills: ['Space Planning', '3ds Max', 'Lumion Rendering'],
  },
  {
    cat: 'biz', icon: '📊', title: 'SAP S/4 HANA',
    duration: '3 Months', mode: 'Online / Offline',
    badge: 'High Salary', badgeClass: 'badge--purple',
    desc: 'Globally recognized SAP certification with real-time project training and placement support.',
    skills: ['SAP Modules', 'ERP Configuration', 'Real Projects'],
  },
  {
    cat: 'biz', icon: '📈', title: 'Data Analytics',
    duration: '4 Months', mode: 'Online / Offline',
    badge: 'Trending', badgeClass: 'badge--rose',
    desc: 'Master data analysis with Excel, Power BI, Python, and SQL to unlock data-driven careers.',
    skills: ['Power BI', 'Python', 'SQL & Excel'],
  },
  {
    cat: 'it', icon: '💻', title: 'Full Stack Development',
    duration: '6 Months', mode: 'Online / Offline',
    badge: 'Batch Filling', badgeClass: 'badge--orange',
    desc: 'End-to-end web development with Java/Python, React, databases, and cloud deployment.',
    skills: ['React.js', 'Java / Python', 'MySQL & MongoDB'],
  },
  {
    cat: 'it', icon: '📱', title: 'Digital Marketing',
    duration: '3 Months', mode: 'Online / Offline',
    badge: null, badgeClass: '',
    desc: 'Complete digital marketing course: SEO, SEM, social media, content & analytics.',
    skills: ['SEO & SEM', 'Social Media', 'Google Analytics'],
  },
  {
    cat: 'creative', icon: '🎨', title: 'Graphic Design',
    duration: '3 Months', mode: 'Online / Offline',
    badge: null, badgeClass: '',
    desc: 'Professional graphic design using Photoshop, Illustrator, and InDesign for print & digital media.',
    skills: ['Photoshop', 'Illustrator', 'Brand Identity'],
  },
  {
    cat: 'creative', icon: '🎬', title: 'Animation & Multimedia',
    duration: '4–6 Months', mode: 'Online / Offline',
    badge: 'Creative Track', badgeClass: 'badge--indigo',
    desc: '2D/3D animation, VFX, and multimedia production for film, gaming, and advertising industries.',
    skills: ['2D/3D Animation', 'VFX & Compositing', '3ds Max'],
  },
]

export default function Courses() {
  const [active, setActive] = useState('all')

  const filtered = active === 'all' ? courses : courses.filter(c => c.cat === active)

  return (
    <section id="courses" className="courses-section">
      <div className="container">

        {/* Header */}
        <div className="courses-header">
          <div>
            <span className="section-label">Our Courses</span>
            <h2 className="section-title">
              Industry-Ready<br />
              <span className="text-brand">Training Programs</span>
            </h2>
          </div>
          <p className="courses-header__desc">
            All courses include study materials, real-time projects, internship assistance, and placement support.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="courses-filters">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              className={`filter-btn${active === cat.id ? ' filter-btn--active' : ''}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="courses-grid">
          {filtered.map((c, i) => (
            <div key={i} className="course-card">
              <div className="course-card__top">
                <div className="course-card__icon">{c.icon}</div>
                {c.badge && (
                  <span className={`course-card__badge ${c.badgeClass}`}>{c.badge}</span>
                )}
              </div>

              <h3 className="course-card__title">{c.title}</h3>
              <p className="course-card__desc">{c.desc}</p>

              <div className="course-card__skills">
                {c.skills.map(s => (
                  <span key={s} className="skill-tag">{s}</span>
                ))}
              </div>

              <div className="course-card__meta">
                <span>⏱ {c.duration}</span>
                <span>🖥 {c.mode}</span>
              </div>

              <a href="#contact" className="course-card__enroll">Enroll Now</a>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
