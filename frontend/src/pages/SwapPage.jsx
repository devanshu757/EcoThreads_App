import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { getAllItems, requestSwap } from '../services/api'
import ItemCard from '../components/ItemCard'
import Spinner from '../components/Spinner'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './SwapPage.css'

export default function SwapPage() {
  const location = useLocation()
  const preselected = location.state?.item || null

  const [items, setItems]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [selected, setSelected] = useState(preselected)
  const [offered, setOffered]   = useState(null)
  const [reqId, setReqId]       = useState('')
  const { toasts, addToast, removeToast } = useToast()

  useEffect(() => {
    getAllItems()
      .then(res => {
        const data = res.data
        setItems(Array.isArray(data) ? data : Object.values(data))
      })
      .catch(() => addToast('Could not load items.', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const doSwap = async () => {
    if (!selected || !offered) { addToast('Select both items to swap.', 'error'); return }
    if (selected.id === offered.id) { addToast('Cannot swap an item with itself.', 'error'); return }
    if (!reqId.trim()) { addToast('Enter your user ID.', 'error'); return }
    try {
      await requestSwap({ itemId: selected.id, offeredId: offered.id, requesterId: reqId })
      addToast(`Swap request sent! 🔄`, 'success')
      setSelected(null); setOffered(null); setReqId('')
    } catch (err) {
      addToast(err.response?.data || 'Swap failed. Item may not be swapable.', 'error')
    }
  }

  const swappable = items.filter(i => i.availableForSwap !== false)

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>🔄 Swap Items</h2>
          <p>Exchange clothing with other members — free, fair, sustainable.</p>
        </div>

        {/* Swap Panel */}
        <div className="swap-panel card">
          <div className="swap-panel__slot">
            <h4>📌 Item You Want</h4>
            {selected
              ? <div className="swap-slot-selected">
                  <span>{selected.title}</span>
                  <button className="btn btn-sm btn-danger" onClick={() => setSelected(null)}>✕</button>
                </div>
              : <p className="swap-slot-hint">Click an item below to select it</p>
            }
          </div>
          <div className="swap-panel__arrow">⇄</div>
          <div className="swap-panel__slot">
            <h4>🎁 Item You Offer</h4>
            {offered
              ? <div className="swap-slot-selected">
                  <span>{offered.title}</span>
                  <button className="btn btn-sm btn-danger" onClick={() => setOffered(null)}>✕</button>
                </div>
              : <p className="swap-slot-hint">Click another item to offer it</p>
            }
          </div>
        </div>

        <div className="swap-id-row">
          <input
            id="swap-requester-id"
            className="form-input"
            placeholder="Your User ID (e.g. user-123)"
            value={reqId}
            onChange={e => setReqId(e.target.value)}
            style={{ maxWidth: 320 }}
          />
          <button
            id="submit-swap"
            className="btn btn-gold btn-lg"
            onClick={doSwap}
            disabled={!selected || !offered || !reqId}
          >
            🔄 Request Swap
          </button>
        </div>

        <h3 className="swap-grid-label">🛍️ Available Items to Swap</h3>
        {loading ? <Spinner /> : swappable.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔄</div>
            <p>No swappable items yet. List items first!</p>
          </div>
        ) : (
          <div className="grid-3">
            {swappable.map((item, i) => (
              <div
                key={item.id}
                className={`swap-item-wrap ${selected?.id === item.id ? 'swap-item-wrap--want' : ''} ${offered?.id === item.id ? 'swap-item-wrap--offer' : ''}`}
                onClick={() => {
                  if (!selected) setSelected(item)
                  else if (!offered && item.id !== selected.id) setOffered(item)
                }}
              >
                <ItemCard item={item} index={i} />
                {selected?.id === item.id && <div className="swap-item-label swap-item-label--want">WANT</div>}
                {offered?.id === item.id  && <div className="swap-item-label swap-item-label--offer">OFFER</div>}
              </div>
            ))}
          </div>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
