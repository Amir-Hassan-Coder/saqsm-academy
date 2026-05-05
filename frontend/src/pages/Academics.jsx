import './Academics.css'
import { Link } from 'react-router-dom'

const programs = [
  {
    icon: '⚛',
    title: 'DFT Simulations',
    desc: 'Density Functional Theory based electronic structure calculations for materials property prediction.',
    color: '#63b3ed',
    topics: ['Band Structure', 'DOS & PDOS', 'Charge Density', 'Work Function'],
  },
  {
    icon: '🔥',
    title: 'Molecular Dynamics',
    desc: 'Atomistic simulation of thermal and mechanical behavior using classical and ab-initio MD methods.',
    color: '#fc8181',
    topics: ['NVT/NPT Ensembles', 'Temperature Control', 'Stress-Strain', 'RDF Analysis'],
  },
  {
    icon: '📡',
    title: 'Spectroscopy Simulation',
    desc: 'First-principles prediction of IR, Raman, and XRD spectra for structural characterization.',
    color: '#68d391',
    topics: ['IR Spectra', 'Raman Modes', 'XRD Patterns', 'Phonon DOS'],
  },
  {
    icon: '⚡',
    title: 'Optical Properties',
    desc: 'Frequency-dependent dielectric functions and optical response for photonic material design.',
    color: '#f6ad55',
    topics: ['Refractive Index', 'Absorption', 'Reflectivity', 'Dielectric Function'],
  },
  {
    icon: '🔩',
    title: 'Mechanical Properties',
    desc: 'Elastic constants, moduli, and mechanical stability analysis from DFT calculations.',
    color: '#b794f4',
    topics: ['Elastic Constants', "Young's Modulus", 'Shear Modulus', 'Bulk Modulus'],
  },
  {
    icon: '🌡',
    title: 'Thermal Properties',
    desc: 'Thermodynamic property calculations including enthalpy, entropy, and heat capacity.',
    color: '#f687b3',
    topics: ['Enthalpy', 'Entropy', 'Free Energy', 'Heat Capacity'],
  },
]

const softwares = [
  {
    icon: '⚛',
    name: 'CASTEP',
    desc: 'Plane-wave pseudopotential DFT code for electronic structure, geometry optimization, phonons, and more.',
    color: '#63b3ed',
    uses: ['Electronic Structure', 'Phonon Calculations', 'NMR', 'Optical Properties'],
  },
  {
    icon: '🔬',
    name: 'DMol³',
    desc: 'All-electron DFT with numerical localized basis sets. Ideal for molecular and periodic systems.',
    color: '#68d391',
    uses: ['Molecular Systems', 'Reaction Energetics', 'Adsorption', 'Thermodynamics'],
  },
  {
    icon: '💻',
    name: 'Materials Studio',
    desc: 'Comprehensive modeling environment integrating multiple simulation engines in one platform.',
    color: '#f6ad55',
    uses: ['Crystal Building', 'Forcite MD', 'Polymers', 'Visualization'],
  },
]

const pathway = [
  { step: '01', title: 'Enroll', desc: 'Contact via WhatsApp and choose your course level.' },
  { step: '02', title: 'Setup', desc: 'Install required software with our guided setup guide.' },
  { step: '03', title: 'Learn', desc: 'Attend live online sessions with hands-on simulations.' },
  { step: '04', title: 'Practice', desc: 'Work on real research problems with mentor support.' },
  { step: '05', title: 'Publish', desc: 'Co-author papers and build your research portfolio.' },
]

const Academics = () => {
  return (
    <main className="academics-page">

      {/* Hero */}
      <section className="academics-hero">
        <div className="academics-container">
          <span className="section-tag">Academics</span>
          <h1 className="academics-hero-title">
            World-Class Computational
            <span className="hero-highlight"> Science Education</span>
          </h1>
          <p className="academics-hero-subtitle">
            A structured academic framework covering DFT, MD simulations,
            spectroscopy, and advanced materials modeling — built for
            MS and PhD researchers.
          </p>
          <div className="hero-btns">
            <Link to="/learning-hub" className="btn-primary">
              Explore Courses →
            </Link>
            <a href="https://wa.me/923700186755" target="_blank" rel="noreferrer" className="btn-secondary">
              💬 Talk to Us
            </a>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="areas-section">
        <div className="academics-container">
          <div className="section-header">
            <span className="section-tag">Curriculum</span>
            <h2 className="section-title">Academic Research Areas</h2>
            <p className="section-subtitle">
              Six core research domains covered across our professional courses.
            </p>
          </div>
          <div className="areas-grid">
            {programs.map((p) => (
              <div className="area-card" key={p.title}>
                <div className="area-icon" style={{ color: p.color, background: `${p.color}12`, borderColor: `${p.color}25` }}>
                  {p.icon}
                </div>
                <h3 className="area-title">{p.title}</h3>
                <p className="area-desc">{p.desc}</p>
                <div className="area-topics">
                  {p.topics.map((t) => (
                    <span key={t} className="area-topic" style={{ color: p.color, background: `${p.color}10`, borderColor: `${p.color}20` }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div className="area-line" style={{ background: p.color }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Software */}
      <section className="software-section">
        <div className="academics-container">
          <div className="section-header">
            <span className="section-tag">Tools</span>
            <h2 className="section-title">Software We Teach</h2>
            <p className="section-subtitle">
              Industry-standard simulation software used by researchers worldwide.
            </p>
          </div>
          <div className="software-grid">
            {softwares.map((sw) => (
              <div className="software-card" key={sw.name}>
                <div className="sw-header">
                  <div className="sw-icon" style={{ color: sw.color, background: `${sw.color}12`, borderColor: `${sw.color}25` }}>
                    {sw.icon}
                  </div>
                  <div>
                    <h3 className="sw-name">{sw.name}</h3>
                    <div className="sw-bar" style={{ background: sw.color }}></div>
                  </div>
                </div>
                <p className="sw-desc">{sw.desc}</p>
                <div className="sw-uses">
                  {sw.uses.map((u) => (
                    <span key={u} className="sw-use">{u}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Pathway */}
      <section className="pathway-section">
        <div className="academics-container">
          <div className="section-header">
            <span className="section-tag">Journey</span>
            <h2 className="section-title">Your Learning Pathway</h2>
            <p className="section-subtitle">
              From enrollment to publication — a clear roadmap for your research journey.
            </p>
          </div>
          <div className="pathway-track">
            {pathway.map((item, index) => (
              <div className="pathway-step" key={item.step}>
                <div className="step-circle">
                  <span className="step-number">{item.step}</span>
                </div>
                {index < pathway.length - 1 && <div className="step-connector"></div>}
                <div className="step-content">
                  <h4 className="step-title">{item.title}</h4>
                  <p className="step-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="academics-cta">
        <div className="academics-container">
          <div className="cta-box">
            <div className="cta-glow"></div>
            <h2 className="cta-title">Ready to Start Your Research Journey?</h2>
            <p className="cta-subtitle">
              Join SAQSM Academy and master computational materials science
              with expert guidance.
            </p>
            <div className="cta-btns">
              <Link to="/learning-hub" className="btn-primary">
                View Courses
              </Link>
              <a href="https://wa.me/923700186755" target="_blank" rel="noreferrer" className="btn-secondary">
                💬 Enroll Now
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>
  )
}

export default Academics