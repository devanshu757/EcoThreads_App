import { useState, useEffect } from 'react'
import { getAllItems, scheduleDonation } from '../services/api'
import Spinner from '../components/Spinner'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './DonatePage.css'

const NGOS = [
  'Goonj', 'Smile Foundation', 'CRY India',
  'United Way India', 'Helping Hands', 'Local NGO'
]

export default function DonatePage() {
  const [items, setItems]     = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm]       = useState({ itemId: '', ngo: NGOS[0], ownerId: '' })
  const [submitting, setSubmitting] = useState(false)
  const { toasts, addToast, removeToast } = useToast()

  useEffect(() => {
    getAllItems()
      .then(res => {
        const data = res.data
        const arr = Array.isArray(data) ? data : Object.values(data)
        setItems(arr.filter(i => !i.donated))
      })
      .catch(() => addToast('Could not load items.', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.itemId || !form.ownerId) { addToast('All fields required.', 'error'); return }
    setSubmitting(true)
    try {
      await scheduleDonation(form)
      addToast('Pickup scheduled! 🎁 Thank you for donating.', 'success')
      setForm(f => ({ ...f, itemId: '', ownerId: '' }))
    } catch (err) {
      addToast(err.response?.data || 'Donation failed. Try again.', 'error')
    } finally { setSubmitting(false) }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>🎁 Donate Clothes</h2>
          <p>Schedule a free pickup and donate your garments to a verified NGO near you.</p>
        </div>

        <div className="donate-layout">
          <div className="donate-form-wrap">
            <form className="card donate-form" onSubmit={submit} id="donate-form">
              <h3>📅 Schedule a Pickup</h3>

              {loading ? <Spinner /> : (
                <div className="form-group">
                  <label className="form-label" htmlFor="donate-item">Select Item to Donate *</label>
                  <select id="donate-item" name="itemId" className="form-select" value={form.itemId} onChange={handle} required>
                    <option value="">— Choose an item —</option>
                    {items.map(i => <option key={i.id} value={i.id}>{i.title} ({i.condition})</option>)}
                  </select>
                </div>
              )}

              <div className="form-group">
                <label className="form-label" htmlFor="donate-ngo">Select NGO *</label>
                <select id="donate-ngo" name="ngo" className="form-select" value={form.ngo} onChange={handle}>
                  {NGOS.map(n => <option key={n}>{n}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="donate-owner">Your User ID *</label>
                <input
                  id="donate-owner" name="ownerId" className="form-input"
                  placeholder="e.g. user-456"
                  value={form.ownerId} onChange={handle} required
                />
              </div>

              <div className="donate-impact badge badge-green">
                🌱 Donating 1 item saves ~2.7kg CO₂ and 2,700L of water
              </div>

              <button type="submit" id="submit-donate" className="btn btn-primary btn-lg" disabled={submitting}>
                {submitting ? '⏳ Scheduling…' : '📦 Schedule Pickup'}
              </button>
            </form>
          </div>

          <div className="donate-info">
            <h3>Why Donate?</h3>
            <div className="donate-why-list">
              {[
                { icon: '🌍', t: 'Reduce Fashion Waste', d: 'Fashion is one of the world\'s largest polluters. Every item donated avoids landfill.' },
                { icon: '🤝', t: 'Help Communities',     d: 'Your clothes reach people who need them most through our verified NGO partners.' },
                { icon: '🌱', t: 'Earn Eco Points',      d: 'Every donation boosts your eco score and earns rewards on EcoThreads.' },
                { icon: '📦', t: 'Free Pickup',          d: 'We arrange a doorstep pickup — absolutely free of charge.' },
              ].map(w => (
                <div className="donate-why-item" key={w.t}>
                  <span className="donate-why-icon">{w.icon}</span>
                  <div>
                    <strong>{w.t}</strong>
                    <p>{w.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
