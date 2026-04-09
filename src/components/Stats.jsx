const stats = [
  { value: '5000+', label: 'Students Trained',   icon: '🎓' },
  { value: '98%',   label: 'Placement Rate',      icon: '💼' },
  { value: '16+',   label: 'Courses Available',   icon: '📚' },
  { value: '10+',   label: 'Years of Excellence', icon: '🏆' },
  { value: '2',     label: 'Bangalore Branches',  icon: '📍' },
  { value: '500+',  label: 'Hiring Partners',     icon: '🤝' },
]

export default function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-icon">{s.icon}</span>
              <p className="stat-value">{s.value}</p>
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
