import { useState, useEffect } from 'react'
import { fetchAllNews } from '../services/api'
import './News.css'

/* ── Dummy data jo hamesha rahega ── */
const dummyNews = [
  {
    _id:      'dummy-1',
    category: 'research',
    title:    'New Paper Published on Electronic Properties of 2D MoS₂',
    excerpt:  'Our latest research on the electronic and optical properties of MoS₂ monolayers has been accepted in a peer-reviewed journal.',
    date:     'May 1, 2026',
  },
  {
    _id:      'dummy-2',
    category: 'opportunities',
    title:    'MS Research Position Available — DFT Simulations',
    excerpt:  'SAQSM Academy is looking for motivated MS students to join our computational research group. Stipend available.',
    date:     'April 20, 2026',
  },
  {
    _id:      'dummy-3',
    category: 'workshops',
    title:    'Upcoming Workshop: Introduction to CASTEP',
    excerpt:  'A 3-day hands-on workshop on CASTEP simulations for beginners. Limited seats available — register via WhatsApp.',
    date:     'April 10, 2026',
  },
  {
    _id:      'dummy-4',
    category: 'research',
    title:    'Phonon Dispersion Study of Graphene Derivatives Completed',
    excerpt:  'Our team has successfully completed a comprehensive phonon dispersion study, validating thermal stability predictions.',
    date:     'March 28, 2026',
  },
  {
    _id:      'dummy-5',
    category: 'opportunities',
    title:    'PhD Collaboration Opportunity — Japan',
    excerpt:  'SAQSM is partnering with UEC University Japan for PhD-level collaboration in computational materials science.',
    date:     'March 15, 2026',
  },
  {
    _id:      'dummy-6',
    category: 'workshops',
    title:    'Advanced Raman & IR Simulation Workshop — Recap',
    excerpt:  'Over 30 researchers attended our advanced vibrational spectroscopy simulation workshop. Recording available on request.',
    date:     'February 20, 2026',
  },
]

const tabs = [
  { label: 'All News',            value: 'all',           icon: '📰' },
  { label: 'Research Highlights', value: 'research',      icon: '🔬' },
  { label: 'Opportunities',       value: 'opportunities', icon: '🎯' },
  { label: 'Workshops',           value: 'workshops',     icon: '🎓' },
]

const categoryColors = {
  research:      { color: '#63b3ed', bg: 'rgba(99,179,237,0.1)',  border: 'rgba(99,179,237,0.25)'  },
  opportunities: { color: '#68d391', bg: 'rgba(104,211,145,0.1)', border: 'rgba(104,211,145,0.25)' },
  workshops:     { color: '#f6ad55', bg: 'rgba(246,173,85,0.1)',  border: 'rgba(246,173,85,0.25)'  },
}

const categoryLabels = {
  research:      'Research Highlights',
  opportunities: 'Opportunities',
  workshops:     'Scientific Workshops',
}

const categoryIcons = {
  research:      '🔬',
  opportunities: '🎯',
  workshops:     '🎓',
}

const News = () => {
  const [activeTab,  setActiveTab]  = useState('all')
  const [backendNews, setBackendNews] = useState([])
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState('')

  /* ── Backend se news fetch karo ── */
  useEffect(() => {
    const loadNews = async () => {
      try {
        setLoading(true)
        const res = await fetchAllNews()
        setBackendNews(res.data.data || [])
      } catch (err) {
        setError('Could not load latest news.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadNews()
  }, [])

  /* ── Backend + Dummy data merge karo ── */
  /* Backend news pehle aayegi (newest first) */
  const allNews = [...backendNews, ...dummyNews]

  /* ── Tab filter ── */
  const filtered = activeTab === 'all'
    ? allNews
    : allNews.filter((n) => n.category === activeTab)

  return (
    <main className="news-page">

      {/* Hero */}
      <section className="news-hero">
        <div className="news-container">
          <span className="section-tag">Updates</span>
          <h1 className="news-hero-title">News & Announcements</h1>
          <p className="news-hero-subtitle">
            Stay updated with the latest research, opportunities,
            and workshops from SAQSM Academy.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="news-body">
        <div className="news-container">

          {/* Tabs */}
          <div className="news-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                className={`news-tab ${activeTab === tab.value ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.value)}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          {/* Loading */}
          {loading && (
            <div className="news-loading">
              <div className="loading-spinner"></div>
              <p>Loading latest news...</p>
            </div>
          )}

          {/* Error — sirf show karo, kaam chalta rahe */}
          {!loading && error && (
            <div className="news-error-bar">
              ⚠️ {error} Showing cached news.
            </div>
          )}

          {/* Cards */}
          {!loading && (
            <div className="news-grid">
              {filtered.map((item) => {
                const style    = categoryColors[item.category] || categoryColors.research
                const label    = categoryLabels[item.category] || item.category
                const icon     = categoryIcons[item.category]  || '📰'
                const isNew    = !item._id.toString().startsWith('dummy')

                return (
                  <div className="news-card" key={item._id}>
                    {/* New badge — backend se aaya data */}
                    {isNew && <span className="news-new-badge">🆕 New</span>}

                    {/* Image box */}
                    <div className="news-img-box" style={{ background: `${style.color}15` }}>
                      <span className="news-img-icon">{icon}</span>
                    </div>

                    <div className="news-card-body">
                      <div className="news-meta">
                        <span
                          className="news-category"
                          style={{ color: style.color, background: style.bg, borderColor: style.border }}
                        >
                          {label}
                        </span>
                        {item.date && (
                          <span className="news-date">📅 {item.date}</span>
                        )}
                      </div>
                      <h3 className="news-title">{item.title}</h3>
                      <p className="news-excerpt">{item.excerpt}</p>
                      <button
                        className="news-read-btn"
                        style={{ color: style.color, borderColor: style.border }}
                      >
                        Read More →
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Empty */}
          {!loading && filtered.length === 0 && (
            <div className="news-empty">
              <span>📭</span>
              <p>No news in this category yet.</p>
            </div>
          )}

        </div>
      </section>
    </main>
  )
}

export default News