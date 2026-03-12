import { useState, useEffect } from 'react'
import { getAllOrders } from '../services/api'
import Spinner from '../components/Spinner'
import { useToast } from '../hooks/useToast'
import Toast from '../components/Toast'
import './OrdersPage.css'

const STATUS_BADGE = {
  CREATED:   'badge-gold',
  VALIDATED: 'badge-green',
  SOLD:      'badge-gray',
  CANCELLED: 'badge-gray',
}

export default function OrdersPage() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const { toasts, addToast, removeToast } = useToast()

  useEffect(() => {
    getAllOrders()
      .then(res => {
        const data = res.data
        setOrders(Array.isArray(data) ? data : Object.values(data))
      })
      .catch(() => addToast('Could not load orders.', 'error'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="page">
      <div className="container">
        <div className="page-header">
          <h2>📦 Orders</h2>
          <p>Track all purchase orders made on EcoThreads.</p>
        </div>

        {loading ? <Spinner /> : orders.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📦</div>
            <p>No orders yet. Browse the marketplace and buy an item!</p>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(o => (
              <div className="order-card card" key={o.id}>
                <div className="order-card__left">
                  <div className="order-card__icon">🛒</div>
                  <div>
                    <div className="order-card__id">Order #{o.id?.slice(0, 8)}</div>
                    <div className="order-card__item">Item: <strong>{o.itemId?.slice(0, 12)}…</strong></div>
                  </div>
                </div>
                <div className="order-card__right">
                  <div className="order-card__price">₹{o.price?.toLocaleString()}</div>
                  <span className={`badge ${STATUS_BADGE[o.status] || 'badge-gray'}`}>
                    {o.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  )
}
