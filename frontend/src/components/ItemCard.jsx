import { Link } from 'react-router-dom'
import './ItemCard.css'

const CONDITION_COLOR = {
  new:  'badge-green',
  good: 'badge-gold',
  fair: 'badge-gray',
}

const PLACEHOLDER_IMGS = [
  'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&q=80',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80',
  'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400&q=80',
  'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80',
]

function getImg(item, idx) {
  if (item.imageUrl && item.imageUrl.startsWith('http')) return item.imageUrl
  return PLACEHOLDER_IMGS[idx % PLACEHOLDER_IMGS.length]
}

export default function ItemCard({ item, index = 0, onBuy, onSwap }) {
  const condKey = (item.condition || '').toLowerCase()
  const badgeClass = CONDITION_COLOR[condKey] || 'badge-gray'
  const score = item.ecoScore ?? 50

  return (
    <div className="item-card card">
      <div className="item-card__img-wrap">
        <img
          src={getImg(item, index)}
          alt={item.title}
          className="item-card__img"
          onError={e => { e.target.src = PLACEHOLDER_IMGS[0] }}
        />
        <span className={`badge ${badgeClass} item-card__condition`}>
          {item.condition || 'Unknown'}
        </span>
        {item.availableForSwap !== false && (
          <span className="item-card__swap-tag">🔄 Swappable</span>
        )}
      </div>

      <div className="item-card__body">
        <h3 className="item-card__title">{item.title}</h3>
        {item.category && (
          <p className="item-card__category">📂 {item.category}</p>
        )}
        {item.description && (
          <p className="item-card__desc">{item.description}</p>
        )}

        <div className="item-card__eco">
          <span className="item-card__eco-label">🌱 Eco Score</span>
          <span className="item-card__eco-val">{score}/100</span>
        </div>
        <div className="eco-bar">
          <div className="eco-bar-fill" style={{ width: `${score}%` }} />
        </div>

        <div className="item-card__price">
          ₹{item.price > 0 ? item.price.toLocaleString() : '—'}
        </div>

        <div className="item-card__actions">
          {onBuy && (
            <button className="btn btn-primary btn-sm" id={`buy-${item.id}`} onClick={() => onBuy(item)}>
              🛒 Buy Now
            </button>
          )}
          {onSwap && (
            <button className="btn btn-secondary btn-sm" id={`swap-${item.id}`} onClick={() => onSwap(item)}>
              🔄 Swap
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
