import './ExpertiseSection.css'

const tools = [
  {
    icon: '⚛',
    name: 'CASTEP',
    desc: 'Plane-wave DFT for electronic structure, geometry optimization, and phonon calculations.',
    color: '#63b3ed',
  },
  {
    icon: '🔬',
    name: 'DMol³',
    desc: 'All-electron DFT with localized basis sets for molecular and periodic systems.',
    color: '#68d391',
  },
  {
    icon: '💻',
    name: 'Materials Studio',
    desc: 'Complete computational chemistry environment for advanced materials modeling.',
    color: '#f6ad55',
  },
]

const ExpertiseSection = () => {
  return (
    <section className="expertise">
      <div className="expertise-container">
        <div className="section-header">
          <span className="section-tag">Our Toolkit</span>
          <h2 className="section-title">Simulation Expertise</h2>
          <p className="section-subtitle">
            We use industry-leading software to deliver accurate, reproducible computational results.
          </p>
        </div>

        <div className="expertise-grid">
          {tools.map((tool) => (
            <div className="expertise-card" key={tool.name}>
              <div className="card-glow" style={{ background: `radial-gradient(circle at 50% 0%, ${tool.color}18, transparent 70%)` }}></div>
              <div className="card-icon" style={{ color: tool.color, borderColor: `${tool.color}30`, background: `${tool.color}10` }}>
                {tool.icon}
              </div>
              <h3 className="card-name">{tool.name}</h3>
              <p className="card-desc">{tool.desc}</p>
              <div className="card-line" style={{ background: tool.color }}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExpertiseSection