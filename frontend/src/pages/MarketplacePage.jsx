import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ItemCard from '../components/ItemCard'
import Spinner from '../components/Spinner'
import { getAllItems, createOrder } from '../services/api'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './MarketplacePage.css'

const CONDITIONS = ['All', 'New', 'Good', 'Fair']

export default function MarketplacePage() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const { toasts, addToast, removeToast } = useToast()
  const navigate = useNavigate()

  useEffect(() => {
    getAllItems()
      .then(res => {
        const data = res.data
        setItems(Array.isArray(data) ? data : Object.values(data))
      })
      .catch(() => addToast('Could not load items — is the backend running?', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const handleBuy = async (item) => {
    try {
      await createOrder({ itemId: item.id, price: item.price || 150 })
      addToast(`Order placed for "${item.title}"! 🛒`, 'success')
    } catch {
      addToast('Failed to place order. Try again.', 'error')
    }
  }

  const handleSwap = (item) => navigate('/swap', { state: { item } })

  const filtered = items.filter(i => {
    const matchCond = filter === 'All' || (i.condition || '').toLowerCase() === filter.toLowerCase()
    const matchSearch = (i.title || '').toLowerCase().includes(search.toLowerCase())
    return matchCond && matchSearch
  })

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>🛍️ Marketplace</h2>
          <p>Discover pre-loved fashion. Every purchase extends a garment's life.</p>
        </div>

        <div className="marketplace__controls">
          <input
            id="search-items"
            className="form-input marketplace__search"
            placeholder="🔍  Search items…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <div className="marketplace__filters">
            {CONDITIONS.map(c => (
              <button
                key={c}
                id={`filter-${c.toLowerCase()}`}
                className={`btn btn-sm ${filter === c ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading ? <Spinner /> : filtered.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">👕</div>
            <p>No items found. {search && 'Try a different search.'}</p>
            <button className="btn btn-primary mt-4" onClick={() => navigate('/list-item')}>
              ➕ List the First Item
            </button>
          </div>
        ) : (
          <div className="grid-3">
            {filtered.map((item, i) => (
              <ItemCard
                key={item.id}
                item={item}
                index={i}
                onBuy={handleBuy}
                onSwap={handleSwap}
              />
            ))}
          </div>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
