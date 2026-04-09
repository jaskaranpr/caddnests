const items = [
  '🖥️ AutoCAD 2D & 3D',
  '🏗️ Civil CADD',
  '⚙️ Mechanical CADD',
  '🏛️ Architectural CADD',
  '🛋️ Interior Design',
  '📊 SAP S/4 HANA',
  '📈 Data Analytics',
  '📱 Digital Marketing',
  '💻 Full Stack Dev',
  '🎨 Graphic Design',
  '🎬 Animation & Multimedia',
  '🧮 Tally with GST',
  '📊 Advanced Excel & Power BI',
  '🔬 Software Testing',
  '🌐 Web Development',
]

export default function CourseMarquee() {
  const doubled = [...items, ...items]

  return (
    <div className="marquee-strip">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <span key={i} className="marquee-item">{item}</span>
        ))}
      </div>
    </div>
  )
}
