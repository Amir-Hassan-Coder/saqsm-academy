import './About.css'

const About = () => {
  return (
    <main className="about-page">
      <FounderSection />
      <VisionSection />
      <VirtualLabSection />
    </main>
  )
}


/* ── Founder ── */
const FounderSection = () => (
  <section className="founder-section">
    <div className="about-container">
      <div className="section-header">
        <span className="section-tag">Leadership</span>
        <h2 className="section-title">The Founder</h2>
      </div>
      <div className="founder-grid">
        <div className="founder-image-box">
          <div className="founder-avatar">ZA</div>
          <div className="founder-glow"></div>
        </div>
        <div className="founder-info">
          <h3 className="founder-name">Zeshan Ahmed</h3>
          <span className="founder-title">Founder & Principal Investigator</span>
          <p className="founder-bio">
            Zeshan Ahmed holds an MPhil from Kohat University of Science
            and Technology (KUST), specializing in Density Functional Theory
            (DFT) and Molecular Dynamics (MD) simulations. With deep expertise
            in computational materials science, he established SAQSM Academy
            to democratize access to simulation-based research training.
          </p>
          <div className="founder-expertise">
            <h4>Areas of Expertise</h4>
            <div className="expertise-tags">
              {[
                'Density Functional Theory',
                'Molecular Dynamics',
                'Electronic Structure',
                'Phonon Analysis',
                'CASTEP',
                'DMol³',
                'Materials Studio',
                'XRD Simulation',
              ].map((tag) => (
                <span className="expertise-tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="founder-links">
            <a href="mailto:zeeshankhattak4u@gmail.com" className="founder-btn">
              ✉️ Contact
            </a>
            <a href="https://wa.me/923700186755" target="_blank" rel="noreferrer" className="founder-btn whatsapp">
              💬 WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
)


/* ── Vision ── */
const VisionSection = () => (
  <section className="vision-section">
    <div className="about-container">
      <div className="section-header">
        <span className="section-tag">Our Purpose</span>
        <h2 className="section-title">The Vision</h2>
      </div>
      <div className="vision-grid">
        <div className="vision-text">
          <p>
            SAQSM Academy was founded with a singular mission — to make
            world-class computational materials science education accessible
            to researchers across Pakistan and beyond.
          </p>
          <p>
            We bridge the gap between theoretical knowledge and practical
            simulation skills, training the next generation of DFT and MD
            researchers using industry-standard tools.
          </p>
          <div className="vision-values">
            {['Excellence', 'Innovation', 'Accessibility', 'Collaboration'].map((v) => (
              <span className="value-chip" key={v}>{v}</span>
            ))}
          </div>
        </div>
        <div className="vision-card">
          <div className="vision-icon">🎯</div>
          <h3>Our Mission</h3>
          <p>
            To train 500+ computational researchers by 2027 through
            structured, hands-on simulation courses using CASTEP,
            DMol³, and Materials Studio.
          </p>
        </div>
      </div>
    </div>
  </section>
)

/* ── Virtual Lab ── */
const VirtualLabSection = () => {
  const tools = [
    { icon: '⚛', name: 'CASTEP', detail: 'Plane-wave basis DFT' },
    { icon: '🔬', name: 'DMol³', detail: 'Localized basis DFT' },
    { icon: '💻', name: 'Materials Studio', detail: 'Full modeling suite' },
    { icon: '📊', name: 'VESTA', detail: '3D crystal visualization' },
    { icon: '📈', name: 'Origin Pro', detail: 'Data analysis & plotting' },
    { icon: '🧮', name: 'PHONOPY', detail: 'Phonon calculations' },
  ]

  return (
    <section className="virtuallab-section">
      <div className="about-container">
        <div className="section-header">
          <span className="section-tag">Infrastructure</span>
          <h2 className="section-title">The Virtual Lab</h2>
          <p className="section-subtitle">
            Our computational infrastructure is built for high-accuracy
            simulations across a wide range of materials systems.
          </p>
        </div>
        <div className="lab-grid">
          {tools.map((tool) => (
            <div className="lab-card" key={tool.name}>
              <span className="lab-icon">{tool.icon}</span>
              <h4>{tool.name}</h4>
              <p>{tool.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About