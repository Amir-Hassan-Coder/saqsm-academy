import { useState, useEffect } from 'react'
import { fetchAllPubs } from '../services/api'
import './Research.css'

/* ── Dummy Publications — hamesha rahega ── */
const dummyPublications = [
  {
    _id:     'dp-1',
    title:   'Electronic and Optical Properties of 2D MoS₂ via DFT',
    journal: 'Journal of Computational Chemistry',
    year:    '2024',
    link:    '#',
  },
  {
    _id:     'dp-2',
    title:   'Phonon Dispersion and Thermal Stability of Graphene Derivatives',
    journal: 'Physical Chemistry Chemical Physics',
    year:    '2023',
    link:    '#',
  },
  {
    _id:     'dp-3',
    title:   'XRD Pattern Simulation for Structural Verification of Perovskites',
    journal: 'Materials Science & Engineering',
    year:    '2023',
    link:    '#',
  },
]

/* ── Portfolio — static rahega ── */
const portfolio = [
  {
    icon:  '📡',
    title: 'XRD Prediction via DFT',
    desc:  'Comparison and verification of crystal structures through simulated X-ray Diffraction patterns. Enables structural validation without physical experimentation.',
    color: '#63b3ed',
  },
  {
    icon:  '🌊',
    title: 'Vibrational Spectroscopy',
    desc:  'First-principles calculation of IR and Raman vibrational modes. Provides spectroscopic fingerprints for material identification and characterization.',
    color: '#68d391',
  },
  {
    icon:  '⚡',
    title: 'Electronic & Optical Properties',
    desc:  'In-depth analysis of Band Structures, Density of States, and frequency-dependent dielectric functions for advanced photonic applications.',
    color: '#f6ad55',
  },
  {
    icon:  '🔥',
    title: 'Molecular Dynamics (MD)',
    desc:  'Atomistic simulation of thermal properties and structural stability under varying temperature and pressure conditions using NVT/NPT ensembles.',
    color: '#fc8181',
  },
]

const Research = () => {
  const [dbPubs,  setDbPubs]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState('')

  /* ── Backend se publications fetch karo ── */
  useEffect(() => {
    const loadPubs = async () => {
      try {
        setLoading(true)
        const res = await fetchAllPubs()
        setDbPubs(res.data.data || [])
      } catch (err) {
        setError('Could not load latest publications.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadPubs()
  }, [])

  /* ── Backend + Dummy merge — backend pehle ── */
  const allPublications = [...dbPubs, ...dummyPublications]

  return (
    <main className="research-page">

      {/* Hero */}
      <section className="research-hero">
        <div className="research-container">
          <span className="section-tag">Science</span>
          <h1 className="research-hero-title">Research & Publications</h1>
          <p className="research-hero-subtitle">
            Cutting-edge computational research in materials science,
            DFT simulations, and spectroscopic analysis.
          </p>
        </div>
      </section>

      {/* Publications */}
      <section className="publications-section">
        <div className="research-container">
          <div className="section-header">
            <span className="section-tag">Papers</span>
            <h2 className="section-title">Publications</h2>
            <p className="section-subtitle">Peer-reviewed research — newest first</p>
          </div>

          {/* Loading */}
          {loading && (
            <div className="research-loading">
              <div className="loading-spinner"></div>
              <p>Loading publications...</p>
            </div>
          )}

          {/* Error bar */}
          {!loading && error && (
            <div className="research-error-bar">
              ⚠️ {error} Showing cached data.
            </div>
          )}

          {/* Publications List */}
          {!loading && (
            <div className="publications-list">
              {allPublications.map((pub, index) => {
                const isNew    = !pub._id.toString().startsWith('dp-')
                const displayIndex = index + 1

                return (
                  <div className="pub-card" key={pub._id}>
                    {/* New badge */}
                    {isNew && (
                      <span className="pub-new-badge">🆕 New</span>
                    )}

                    <div className="pub-left">
                      <span className="pub-year">{pub.year || 'N/A'}</span>
                      <div className="pub-index">
                        {displayIndex < 10 ? `0${displayIndex}` : displayIndex}
                      </div>
                    </div>

                    <div className="pub-right">
                      <h3 className="pub-title">{pub.title}</h3>
                      <p className="pub-journal">📰 {pub.journal}</p>
                    </div>

                     <a
                      href={pub.link || '#'}
                      target="_blank"
                      rel="noreferrer"
                      className={`pub-btn ${!pub.link || pub.link === '#' ? 'pub-btn-disabled' : ''}`}
                      onClick={(e) => (!pub.link || pub.link === '#') && e.preventDefault()}
                    >
                      View Paper →
                    </a>
                  </div>
                )
              })}
            </div>
          )}

        </div>
      </section>

      {/* Portfolio — static hai, backend ki zaroorat nahi ── */}
      <section className="portfolio-section">
        <div className="research-container">
          <div className="section-header">
            <span className="section-tag">Capabilities</span>
            <h2 className="section-title">Research Portfolio hs</h2>
            <p className="section-subtitle">
              Specialized research capabilities across computational materials science.
            </p>
          </div>
          <div className="portfolio-grid">
            {portfolio.map((item) => (
              <div className="portfolio-card" key={item.title}>
                <div
                  className="portfolio-icon"
                  style={{
                    color:       item.color,
                    background:  `${item.color}12`,
                    borderColor: `${item.color}25`,
                  }}
                >
                  {item.icon}
                </div>
                <h3 className="portfolio-title">{item.title}</h3>
                <p className="portfolio-desc">{item.desc}</p>
                <div className="portfolio-line" style={{ background: item.color }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  )
}

export default Research