import { useState, useEffect } from 'react'
import {
  loginAdmin, logoutAdmin,
  fetchAllNews,  createNews,  updateNews,  deleteNews,
  fetchAllPubs,  createPub,   updatePub,   deletePub,
  fetchAllTeam,  createTeam,  updateTeam,  deleteTeam,
} from '../services/api'
import './AdminPanel.css'

/* ══════════════════════════════
   DUMMY DATA — hamesha rahega
══════════════════════════════ */
const dummyNews = [
  { _id: 'dn-1', title: 'New Paper Published', category: 'research', date: '2026-05-01', excerpt: 'Electronic properties of 2D MoS₂ published.' },
]
const dummyPubs = [
  { _id: 'dp-1', title: 'Electronic Properties of MoS₂', journal: 'Journal of Computational Chemistry', year: '2024', link: '#' },
]
const dummyTeam = [
  { _id: 'dt-1', name: 'Zeshan Ahmed', role: 'Founder & PI', initials: 'ZA' },
]

/* ══════════════════════════════
   EMPTY FORMS
══════════════════════════════ */
const emptyNews = { title: '', category: 'research', date: '', excerpt: '' }
const emptyPub  = { title: '', journal: '', year: '', link: '' }
const emptyTeam = { name: '', role: '', initials: '' }

/* ══════════════════════════════
   MAIN COMPONENT
══════════════════════════════ */
const AdminPanel = () => {
  const [loggedIn,  setLoggedIn]  = useState(false)
  const [loading,   setLoading]   = useState(false)
  const [password,  setPassword]  = useState('')
  const [error,     setError]     = useState('')
  const [activeTab, setActiveTab] = useState('news')

  /* ── Login ── */
  const handleLogin = async () => {
    if (!password) { setError('Password required'); return }
    setLoading(true)
    try {
      await loginAdmin(password)
      setLoggedIn(true)
      setError('')
    } catch (err) {
      setError('❌ Incorrect password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  /* ── Logout ── */
  const handleLogout = async () => {
    try {
      await logoutAdmin()
    } catch (err) {
      console.error(err)
    } finally {
      setLoggedIn(false)
      setPassword('')
    }
  }

  /* ── Login Screen ── */
  if (!loggedIn) return (
    <main className="admin-login-page">
      <div className="login-box">
        <div className="login-icon">🔐</div>
        <h2 className="login-title">Admin Panel</h2>
        <p className="login-subtitle">SAQSM Academy — Restricted Access</p>
        {error && <div className="login-error">{error}</div>}
        <div className="login-field">
          <label>Password</label>
          <input
            type="password"
            placeholder="Enter admin password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
          />
        </div>
        <button className="login-btn" onClick={handleLogin} disabled={loading}>
          {loading ? 'Logging in...' : 'Login →'}
        </button>
      </div>
    </main>
  )

  return (
    <main className="admin-page">
      <div className="admin-header">
        <div className="admin-header-left">
          <span className="admin-logo">⚛ SAQSM</span>
          <span className="admin-badge">Admin Panel</span>
        </div>
        <button className="logout-btn" onClick={handleLogout}>Logout</button>
      </div>

      <div className="admin-body">
        <div className="admin-sidebar">
          <p className="sidebar-label">Manage</p>
          {[
            { key: 'news', label: '📰 News'         },
            { key: 'pubs', label: '📚 Publications'  },
            { key: 'team', label: '👥 Team Members'  },
          ].map((tab) => (
            <button
              key={tab.key}
              className={`sidebar-btn ${activeTab === tab.key ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="admin-main">
          {activeTab === 'news' && <NewsManager />}
          {activeTab === 'pubs' && <PubsManager />}
          {activeTab === 'team' && <TeamManager />}
        </div>
      </div>
    </main>
  )
}

/* ══════════════════════════════
   REUSABLE CRUD MANAGER
══════════════════════════════ */
const CrudManager = ({
  title, dbItems, setDbItems, dummyItems,
  emptyForm, fields, renderCard,
  onCreate, onUpdate, onDelete,
}) => {
  const [form,      setForm]      = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [toast,     setToast]     = useState('')
  const [apiLoading, setApiLoading] = useState(false)

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 2500) }
  const handleChange = (key, val) => setForm((f) => ({ ...f, [key]: val }))

  /* ── Submit (Add or Update) ── */
  const handleSubmit = async () => {
    const requiredEmpty = fields.filter((f) => f.required && !form[f.key]?.trim())
    if (requiredEmpty.length) { showToast('⚠️ Please fill required fields'); return }

    setApiLoading(true)
    try {
      if (editingId) {
        /* UPDATE */
        const isDummy = editingId.toString().startsWith('d')
        if (isDummy) {
          showToast('⚠️ Cannot edit default data')
          setEditingId(null)
          setForm(emptyForm)
          return
        }
        const res = await onUpdate(editingId, form)
        setDbItems((prev) =>
          prev.map((item) => item._id === editingId ? res.data.data : item)
        )
        showToast('✅ Updated successfully!')
        setEditingId(null)
      } else {
        /* CREATE */
        const res = await onCreate(form)
        setDbItems((prev) => [res.data.data, ...prev])
        showToast('✅ Added successfully!')
      }
      setForm(emptyForm)
    } catch (err) {
      showToast('❌ Something went wrong. Try again.')
      console.error(err)
    } finally {
      setApiLoading(false)
    }
  }

  /* ── Edit ── */
  const handleEdit = (item) => {
    const isDummy = item._id.toString().startsWith('d')
    if (isDummy) { showToast('⚠️ Cannot edit default data'); return }
    setForm({ ...item })
    setEditingId(item._id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  /* ── Delete ── */
  const handleDelete = async (id) => {
    const isDummy = id.toString().startsWith('d')
    if (isDummy) { showToast('⚠️ Cannot delete default data'); return }
    setApiLoading(true)
    try {
      await onDelete(id)
      setDbItems((prev) => prev.filter((item) => item._id !== id))
      if (editingId === id) { setForm(emptyForm); setEditingId(null) }
      showToast('🗑 Deleted successfully!')
    } catch (err) {
      showToast('❌ Delete failed. Try again.')
      console.error(err)
    } finally {
      setApiLoading(false)
    }
  }

  const handleCancel = () => { setForm(emptyForm); setEditingId(null) }

  /* Merge: backend first, dummy last */
  const allItems = [...dbItems, ...dummyItems]

  return (
    <div className="admin-section">
      {toast && <div className="toast">{toast}</div>}
      {apiLoading && <div className="api-loading">⏳ Processing...</div>}

      <h2 className="admin-section-title">{title}</h2>

      {/* Form */}
      <div className={`admin-form-box ${editingId ? 'editing' : ''}`}>
        <div className="form-heading-row">
          <h3 className="form-heading">
            {editingId ? '✏️ Edit Entry' : '➕ Add New Entry'}
          </h3>
          {editingId && <span className="editing-badge">Editing...</span>}
        </div>

        <div className="fields-grid">
          {fields.map((field) => (
            <div className={`form-group ${field.full ? 'full-width' : ''}`} key={field.key}>
              <label>
                {field.label}
                {field.required && <span className="required">*</span>}
              </label>
              {field.type === 'textarea' ? (
                <textarea
                  rows="3"
                  placeholder={field.placeholder}
                  value={form[field.key] || ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                />
              ) : field.type === 'select' ? (
                <select
                  value={form[field.key] || ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  value={form[field.key] || ''}
                  onChange={(e) => handleChange(field.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        <div className="form-actions">
          <button className="add-btn" onClick={handleSubmit} disabled={apiLoading}>
            {editingId ? '💾 Save Changes' : '➕ Add'}
          </button>
          {editingId && (
            <button className="cancel-btn" onClick={handleCancel}>✕ Cancel</button>
          )}
        </div>
      </div>

      {/* List */}
      <div className="list-header-row">
        <h3 className="list-heading">
          All Entries ({allItems.length})
          <span className="list-sub"> — {dbItems.length} from database, {dummyItems.length} default</span>
        </h3>
      </div>

      {allItems.length === 0 && (
        <div className="empty-list">📭 No entries yet. Add one above.</div>
      )}

      <div className="admin-list">
        {allItems.map((item) => renderCard(item, handleEdit, handleDelete, editingId))}
      </div>
    </div>
  )
}

/* ══════════════════════════════
   NEWS MANAGER
══════════════════════════════ */
const NewsManager = () => {
  const [dbItems, setDbItems] = useState([])

  useEffect(() => {
    fetchAllNews()
      .then((res) => setDbItems(res.data.data || []))
      .catch((err) => console.error(err))
  }, [])

  const fields = [
    { key: 'title',    label: 'Title',             required: true,  placeholder: 'News title...',       full: true },
    { key: 'category', label: 'Category',           type: 'select',
      options: [
        { value: 'research',      label: '🔬 Research Highlights' },
        { value: 'opportunities', label: '🎯 Opportunities'        },
        { value: 'workshops',     label: '🎓 Scientific Workshops' },
      ],
    },
    { key: 'date',     label: 'Date',               type: 'date' },
    { key: 'excerpt',  label: 'Short Description',  required: true,  type: 'textarea', placeholder: 'Brief description...', full: true },
  ]

  const categoryColors = { research: '#63b3ed', opportunities: '#68d391', workshops: '#f6ad55' }
  const categoryLabels = { research: 'Research', opportunities: 'Opportunity', workshops: 'Workshop' }

  const renderCard = (item, onEdit, onDelete, editingId) => {
    const isDummy = item._id.toString().startsWith('d')
    return (
      <div className={`admin-list-item ${editingId === item._id ? 'item-editing' : ''}`} key={item._id}>
        <div className="list-item-info">
          <div className="item-top-row">
            <span className="list-category" style={{ color: categoryColors[item.category], background: `${categoryColors[item.category]}15` }}>
              {categoryLabels[item.category]}
            </span>
            {item.date && <span className="item-date">📅 {item.date}</span>}
            {isDummy && <span className="dummy-badge">Default</span>}
          </div>
          <h4>{item.title}</h4>
          <p>{item.excerpt}</p>
        </div>
        <div className="item-actions">
          <button className="edit-btn"   onClick={() => onEdit(item)}      disabled={isDummy}>✏️ Edit</button>
          <button className="delete-btn" onClick={() => onDelete(item._id)} disabled={isDummy}>🗑 Delete</button>
        </div>
      </div>
    )
  }

  return (
    <CrudManager
      title="📰 Manage News"
      dbItems={dbItems}      setDbItems={setDbItems}
      dummyItems={dummyNews}
      emptyForm={emptyNews}
      fields={fields}
      renderCard={renderCard}
      onCreate={createNews}
      onUpdate={(id, data) => updateNews(id, data)}
      onDelete={deleteNews}
    />
  )
}

/* ══════════════════════════════
   PUBLICATIONS MANAGER
══════════════════════════════ */
const PubsManager = () => {
  const [dbItems, setDbItems] = useState([])

  useEffect(() => {
    fetchAllPubs()
      .then((res) => setDbItems(res.data.data || []))
      .catch((err) => console.error(err))
  }, [])

  const fields = [
    { key: 'title',   label: 'Paper Title',   required: true, placeholder: 'Full paper title...', full: true },
    { key: 'journal', label: 'Journal Name',  required: true, placeholder: 'Journal of...'                   },
    { key: 'year',    label: 'Year',                          placeholder: '2024'                             },
    { key: 'link',    label: 'DOI / URL',                     placeholder: 'https://doi.org/...', full: true  },
  ]

  const renderCard = (item, onEdit, onDelete, editingId) => {
    const isDummy = item._id.toString().startsWith('d')
    return (
      <div className={`admin-list-item ${editingId === item._id ? 'item-editing' : ''}`} key={item._id}>
        <div className="list-item-info">
          <div className="item-top-row">
            <span className="list-category" style={{ color: '#63b3ed', background: 'rgba(99,179,237,0.1)' }}>
              📰 {item.year || 'N/A'}
            </span>
            {item.link && item.link !== '#' && (
              <a href={item.link} target="_blank" rel="noreferrer" className="item-link">View Paper →</a>
            )}
            {isDummy && <span className="dummy-badge">Default</span>}
          </div>
          <h4>{item.title}</h4>
          <p>{item.journal}</p>
        </div>
        <div className="item-actions">
          <button className="edit-btn"   onClick={() => onEdit(item)}      disabled={isDummy}>✏️ Edit</button>
          <button className="delete-btn" onClick={() => onDelete(item._id)} disabled={isDummy}>🗑 Delete</button>
        </div>
      </div>
    )
  }

  return (
    <CrudManager
      title="📚 Manage Publications"
      dbItems={dbItems}      setDbItems={setDbItems}
      dummyItems={dummyPubs}
      emptyForm={emptyPub}
      fields={fields}
      renderCard={renderCard}
      onCreate={createPub}
      onUpdate={(id, data) => updatePub(id, data)}
      onDelete={deletePub}
    />
  )
}

/* ══════════════════════════════
   TEAM MANAGER
══════════════════════════════ */
const TeamManager = () => {
  const [dbItems, setDbItems] = useState([])

  useEffect(() => {
    fetchAllTeam()
      .then((res) => setDbItems(res.data.data || []))
      .catch((err) => console.error(err))
  }, [])

  const fields = [
    { key: 'name',     label: 'Full Name',         required: true, placeholder: 'Dr. Ahmed Ali'      },
    { key: 'initials', label: 'Initials (avatar)',                  placeholder: 'AA', maxLength: 2   },
    { key: 'role',     label: 'Role / Designation', required: true, placeholder: 'Senior Researcher', full: true },
  ]

  const avatarColors = ['#63b3ed', '#68d391', '#f6ad55', '#b794f4', '#fc8181', '#f687b3']

  const renderCard = (item, onEdit, onDelete, editingId) => {
    const isDummy  = item._id.toString().startsWith('d')
    const color    = avatarColors[Math.abs(item._id.toString().charCodeAt(0)) % avatarColors.length]
    const initials = item.initials || item.name.slice(0, 2).toUpperCase()

    return (
      <div className={`admin-list-item ${editingId === item._id ? 'item-editing' : ''}`} key={item._id}>
        <div className="list-item-avatar" style={{ background: `linear-gradient(135deg, ${color}cc, ${color})` }}>
          {initials}
        </div>
        <div className="list-item-info">
          <div className="item-top-row">
            <h4 style={{ margin: 0 }}>{item.name}</h4>
            {isDummy && <span className="dummy-badge">Default</span>}
          </div>
          <p>{item.role}</p>
        </div>
        <div className="item-actions">
          <button className="edit-btn"   onClick={() => onEdit(item)}      disabled={isDummy}>✏️ Edit</button>
          <button className="delete-btn" onClick={() => onDelete(item._id)} disabled={isDummy}>🗑 Delete</button>
        </div>
      </div>
    )
  }

  return (
    <CrudManager
      title="👥 Manage Team"
      dbItems={dbItems}      setDbItems={setDbItems}
      dummyItems={dummyTeam}
      emptyForm={emptyTeam}
      fields={fields}
      renderCard={renderCard}
      onCreate={createTeam}
      onUpdate={(id, data) => updateTeam(id, data)}
      onDelete={deleteTeam}
    />
  )
}

export default AdminPanel