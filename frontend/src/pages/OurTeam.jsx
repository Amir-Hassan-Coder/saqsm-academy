import { useState, useEffect } from 'react'
import { fetchAllTeam } from '../services/api'
import './OurTeam.css'

/* ── Dummy Data — hamesha rahega ── */
const dummyCoreTeam = [
  {
    _id:       'dc-1',
    name:      'Zeshan Ahmed',
    role:      'Founder & Principal Investigator',
    initials:  'ZA',
    expertise: 'DFT, MD Simulations, Electronic Structure',
    memberType:'core',
    color:     '#63b3ed',
  },
  {
    _id:       'dc-2',
    name:      'Salih Nawaz',
    role:      'Senior Researcher',
    initials:  'SN',
    expertise: 'Phonon Analysis, Mechanical Properties',
    memberType:'core',
    color:     '#68d391',
  },
  {
    _id:       'dc-3',
    name:      'Research Assistant',
    role:      'Research Assistant',
    initials:  'RA',
    expertise: 'Computational Modeling, Data Analysis',
    memberType:'core',
    color:     '#f6ad55',
  },
]

const dummyCollaborators = [
  { _id: 'dco-1', name: 'Syeda Anmol', role: 'PhD Scholar',        initials: 'SA', university: 'UEC University, Japan', memberType: 'collaborator', color: '#b794f4' },
  { _id: 'dco-2', name: 'Sadia',       role: 'Researcher',         initials: 'SD', university: 'University, China',      memberType: 'collaborator', color: '#fc8181' },
  { _id: 'dco-3', name: 'Coming Soon', role: 'Assistant Professor', initials: 'AP', university: 'University, Country',   memberType: 'collaborator', color: '#63b3ed' },
  { _id: 'dco-4', name: 'Coming Soon', role: 'Postdoctoral Fellow', initials: 'PF', university: 'University, Country',   memberType: 'collaborator', color: '#68d391' },
  { _id: 'dco-5', name: 'Coming Soon', role: 'Senior Scientist',    initials: 'SS', university: 'University, Country',   memberType: 'collaborator', color: '#f6ad55' },
]

const dummyScholars = [
  { _id: 'ds-1', name: 'Syeda Anmol',     initials: 'SA', degree: 'PhD', university: 'UEC University, Japan',      memberType: 'scholar', color: '#b794f4' },
  { _id: 'ds-2', name: 'Sadia',           initials: 'SD', degree: 'PhD', university: 'University, China',          memberType: 'scholar', color: '#fc8181' },
  { _id: 'ds-3', name: 'Scholar 3',       initials: 'MS', degree: 'PhD', university: 'Kohat University, Pakistan', memberType: 'scholar', color: '#63b3ed' },
  { _id: 'ds-4', name: 'Scholar 4',       initials: 'S4', degree: 'MS',  university: 'University, Country',        memberType: 'scholar', color: '#68d391' },
  { _id: 'ds-5', name: 'Scholar 5',       initials: 'S5', degree: 'MS',  university: 'University, Country',        memberType: 'scholar', color: '#f6ad55' },
  { _id: 'ds-6', name: 'Scholar 6',       initials: 'S6', degree: 'MS',  university: 'University, Country',        memberType: 'scholar', color: '#b794f4' },
]

/* ── Color helper ── */
const avatarColors = ['#63b3ed', '#68d391', '#f6ad55', '#b794f4', '#fc8181', '#f687b3']
const getColor = (id, fallback) => {
  if (fallback) return fallback
  const code = id.toString().split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  return avatarColors[code % avatarColors.length]
}

const OurTeam = () => {
  const [dbMembers, setDbMembers] = useState([])
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState('')

  /* ── Backend se team fetch karo ── */
  useEffect(() => {
    const loadTeam = async () => {
      try {
        setLoading(true)
        const res = await fetchAllTeam()
        setDbMembers(res.data.data || [])
      } catch (err) {
        setError('Could not load latest team data.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    loadTeam()
  }, [])

  /* ── Backend members ko type ke hisaab se alag karo ── */
  const dbCore          = dbMembers.filter((m) => m.memberType === 'core')
  const dbCollaborators = dbMembers.filter((m) => m.memberType === 'collaborator')
  const dbScholars      = dbMembers.filter((m) => m.memberType === 'scholar')

  /* ── Merge: backend pehle, dummy baad mein ── */
  const allCore          = [...dbCore,          ...dummyCoreTeam]
  const allCollaborators = [...dbCollaborators, ...dummyCollaborators]
  const allScholars      = [...dbScholars,      ...dummyScholars]

  return (
    <main className="team-page">

      {/* Hero */}
      <section className="team-hero">
        <div className="team-container">
          <span className="section-tag">People</span>
          <h1 className="team-hero-title">Our Team</h1>
          <p className="team-hero-subtitle">
            A diverse group of computational scientists, researchers,
            and scholars united by a passion for materials simulation.
          </p>
        </div>
      </section>

      {/* Error bar */}
      {!loading && error && (
        <div className="team-error-bar">
          <div className="team-container">
            ⚠️ {error} Showing cached data.
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="team-loading">
          <div className="loading-spinner"></div>
          <p>Loading team...</p>
        </div>
      )}

      {/* ══ Core Team ══ */}
      {!loading && (
        <section className="core-section">
          <div className="team-container">
            <div className="section-header">
              <span className="section-tag">Leadership</span>
              <h2 className="section-title">Core Team</h2>
            </div>
            <div className="core-grid">
              {allCore.map((member) => {
                const color = getColor(member._id, member.color)
                const isNew = !member._id.toString().startsWith('dc-')
                return (
                  <div className="core-card" key={member._id}>
                    {isNew && <span className="team-new-badge">🆕 New</span>}
                    <div className="card-top" style={{ background: `linear-gradient(135deg, ${color}20, ${color}05)` }}>
                      <div className="member-avatar" style={{ background: `linear-gradient(135deg, ${color}cc, ${color})`, boxShadow: `0 8px 30px ${color}40` }}>
                        {member.initials || member.name.slice(0, 2).toUpperCase()}
                      </div>
                      <div className="avatar-ring" style={{ borderColor: `${color}30` }}></div>
                    </div>
                    <div className="card-body">
                      <h3 className="member-name">{member.name}</h3>
                      <span className="member-role" style={{ color }}>
                        {member.role}
                      </span>
                      <p className="member-expertise">{member.expertise}</p>
                      <div className="member-line" style={{ background: color }}></div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ Collaborators ══ */}
      {!loading && (
        <section className="collab-section">
          <div className="team-container">
            <div className="section-header">
              <span className="section-tag">Global Network</span>
              <h2 className="section-title">Research Collaborators</h2>
              <p className="section-subtitle">
                International researchers working alongside SAQSM Academy.
              </p>
            </div>
            <div className="collab-grid">
              {allCollaborators.map((collab) => {
                const color = getColor(collab._id, collab.color)
                const isNew = !collab._id.toString().startsWith('dco-')
                return (
                  <div className="collab-card" key={collab._id}>
                    {isNew && <span className="team-new-badge">🆕 New</span>}
                    <div
                      className="collab-avatar"
                      style={{
                        background: `linear-gradient(135deg, ${color}cc, ${color})`,
                        boxShadow:  `0 6px 20px ${color}35`,
                      }}
                    >
                      {collab.initials || collab.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="collab-info">
                      <h4 className="collab-name">{collab.name}</h4>
                      <span className="collab-role" style={{ color }}>{collab.role}</span>
                      <p className="collab-uni">🏛 {collab.university}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      {/* ══ Scholars ══ */}
      {!loading && (
        <section className="scholars-section">
          <div className="team-container">
            <div className="section-header">
              <span className="section-tag">Active Researchers</span>
              <h2 className="section-title">Research Scholars</h2>
              <p className="section-subtitle">
                MS and PhD scholars actively pursuing computational research.
              </p>
            </div>
            <div className="scholars-grid">
              {allScholars.map((scholar) => {
                const color = getColor(scholar._id, scholar.color)
                const isNew = !scholar._id.toString().startsWith('ds-')
                return (
                  <div className="scholar-card" key={scholar._id}>
                    {isNew && <span className="team-new-badge">🆕 New</span>}
                    <div
                      className="scholar-avatar"
                      style={{ background: `linear-gradient(135deg, ${color}cc, ${color})` }}
                    >
                      {scholar.initials || scholar.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div className="scholar-info">
                      <h4 className="scholar-name">{scholar.name}</h4>
                      <span className="scholar-degree" style={{ color }}>
                        {scholar.degree}
                      </span>
                      <p className="scholar-uni">{scholar.university}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

    </main>
  )
}

export default OurTeam