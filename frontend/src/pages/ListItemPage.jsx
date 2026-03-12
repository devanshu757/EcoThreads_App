import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createItem } from '../services/api'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './ListItemPage.css'

const CONDITIONS = ['New', 'Good', 'Fair']
const CATEGORIES = ['Shirt', 'Jeans', 'Jacket', 'Dress', 'Skirt', 'Pants', 'Accessories', 'Misc']

export default function ListItemPage() {
  const [form, setForm] = useState({
    title: '', condition: 'New', description: '', category: 'Shirt', imageUrl: ''
  })
  const [loading, setLoading] = useState(false)
  const { toasts, addToast, removeToast } = useToast()
  const navigate = useNavigate()

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const submit = async e => {
    e.preventDefault()
    if (!form.title.trim()) { addToast('Item title is required.', 'error'); return }
    setLoading(true)
    try {
      await createItem(form)
      addToast(`"${form.title}" listed successfully! 🎉`, 'success')
      setTimeout(() => navigate('/marketplace'), 1500)
    } catch {
      addToast('Failed to list item. Is the backend running?', 'error')
    } finally { setLoading(false) }
  }

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>➕ List an Item</h2>
          <p>Share your pre-loved clothing with the EcoThreads community.</p>
        </div>

        <div className="list-form-wrap">
          <form className="list-form card" onSubmit={submit} id="list-item-form">
            <div className="form-group">
              <label className="form-label" htmlFor="title">Item Title *</label>
              <input
                id="title" name="title" className="form-input"
                placeholder="e.g. Blue Denim Jacket"
                value={form.title} onChange={handle} required
              />
            </div>

            <div className="list-form__row">
              <div className="form-group">
                <label className="form-label" htmlFor="condition">Condition</label>
                <select id="condition" name="condition" className="form-select" value={form.condition} onChange={handle}>
                  {CONDITIONS.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="category">Category</label>
                <select id="category" name="category" className="form-select" value={form.category} onChange={handle}>
                  {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Description</label>
              <textarea
                id="description" name="description" className="form-textarea"
                placeholder="Describe the item — brand, size, any wear signs…"
                value={form.description} onChange={handle}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="imageUrl">Image URL (optional)</label>
              <input
                id="imageUrl" name="imageUrl" className="form-input"
                placeholder="https://example.com/image.jpg"
                value={form.imageUrl} onChange={handle}
              />
            </div>

            {form.imageUrl && (
              <div className="list-form__preview">
                <img src={form.imageUrl} alt="Preview" onError={e => e.target.style.display='none'} />
              </div>
            )}

            <div className="list-form__info badge badge-green">
              🌱 Price is auto-suggested by our AI Price Advisor based on condition
            </div>

            <button type="submit" id="submit-item" className="btn btn-primary btn-lg" disabled={loading}>
              {loading ? '⏳ Listing…' : '🚀 List Item'}
            </button>
          </form>
        </div>
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
