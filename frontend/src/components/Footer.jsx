import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <div className="footer__logo">🌿 Eco<strong>Threads</strong></div>
            <p>A circular fashion platform that makes sustainable clothing choices easy — donate, swap, or resell.</p>
            <div className="footer__eco-badge">
              <span>♻️</span> Certified Circular Fashion Platform
            </div>
          </div>

          <div className="footer__col">
            <h4>Marketplace</h4>
            <ul>
              <li><Link to="/marketplace">Browse Items</Link></li>
              <li><Link to="/list-item">List an Item</Link></li>
              <li><Link to="/orders">My Orders</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Community</h4>
            <ul>
              <li><Link to="/swap">Swap Items</Link></li>
              <li><Link to="/donate">Donate Clothes</Link></li>
              <li><Link to="/profile">My Profile</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Impact</h4>
            <ul>
              <li><span>🌍 CO₂ Saved</span></li>
              <li><span>💧 Water Conserved</span></li>
              <li><span>👕 Items Reused</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} EcoThreads. All rights reserved.</p>
          <p>Built with 💚 for a sustainable future</p>
        </div>
      </div>
    </footer>
  )
}
