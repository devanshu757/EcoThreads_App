import { useState, useEffect } from 'react'
import { createProfile, getAllProfiles } from '../services/api'
import Spinner from '../components/Spinner'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './ProfilePage.css'

export default function ProfilePage() {
  const [profiles, setProfiles] = useState([])
  const [loading, setLoading]   = useState(true)
  const [form, setForm]         = useState({ name: '', location: '' })
  const [submitting, setSubmitting] = useState(false)
  const { toasts, addToast, removeToast } = useToast()

  const load = () => {
    getAllProfiles()
      .then(res => {
        const data = res.data
        setProfiles(Array.isArray(data) ? data : Object.values(data))
      })
      .catch(() => addToast('Could not load profiles.', 'error'))
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.name || !form.location) { addToast('Name and location are required.', 'error'); return }
    setSubmitting(true)
    try {
      await createProfile(form)
      addToast(`Profile for "${form.name}" created! 🌿`, 'success')
      setForm({ name: '', location: '' })
      load()
    } catch { addToast('Failed to create profile.', 'error') }
    finally { setSubmitting(false) }
  }

  const ecoLevel = (score) => {
    if (score >= 85) return { label: '🏆 Eco Champion',  bg: '#D8F3DC', color: '#2D6A4F' }
    if (score >= 70) return { label: '🌿 Eco Warrior',   bg: '#FEF3C7', color: '#92400E' }
    return           { label: '🌱 Eco Starter',           bg: '#F3F4F6', color: '#374151' }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>👤 Community Profiles</h2>
          <p>Join the EcoThreads community and track your sustainability impact.</p>
        </div>

        <div className="profile-layout">
          <form className="card profile-form" onSubmit={submit} id="profile-form">
            <h3>Create Your Profile</h3>
            <div className="form-group">
              <label className="form-label" htmlFor="profile-name">Full Name *</label>
              <input id="profile-name" name="name" className="form-input"
                placeholder="e.g. Priya Sharma"
                value={form.name} onChange={handle} required />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="profile-location">Location *</label>
              <input id="profile-location" name="location" className="form-input"
                placeholder="e.g. Mumbai, India"
                value={form.location} onChange={handle} required />
            </div>
            <div className="badge badge-green" style={{padding:'0.5rem 1rem',fontSize:'0.85rem'}}>
              🌱 New members start with Eco Score 70
            </div>
            <button type="submit" id="submit-profile" className="btn btn-primary btn-lg" disabled={submitting}>
              {submitting ? '⏳ Creating…' : '🌿 Join Community'}
            </button>
          </form>

          <div className="profile-members">
            <h3>👥 Community Members ({profiles.length})</h3>
            {loading ? <Spinner /> : profiles.length === 0 ? (
              <div className="empty-state" style={{padding:'var(--space-8)'}}>
                <div className="empty-icon">👤</div>
                <p>Be the first to join!</p>
              </div>
            ) : (
              <div className="member-list">
                {profiles.map((p, i) => {
                  const level = ecoLevel(p.rigidStyleScore ?? 70)
                  return (
                    <div className="member-card card" key={p.id || i}>
                      <div className="member-avatar">{p.name?.charAt(0).toUpperCase()}</div>
                      <div className="member-info">
                        <div className="member-name">{p.name}</div>
                        <div className="member-loc">📍 {p.location}</div>
                        <span className="badge" style={{ background: level.bg, color: level.color }}>
                          {level.label}
                        </span>
                      </div>
                      <div className="member-score">
                        <div className="member-score-val">{p.rigidStyleScore ?? 70}</div>
                        <div className="member-score-label">Eco Score</div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
