import { Link } from 'react-router-dom'
import './HomePage.css'

const STATS = [
  { icon: '👕', value: '12,400+', label: 'Items Reused' },
  { icon: '🌍', value: '48 Tons', label: 'CO₂ Saved' },
  { icon: '💧', value: '2.3M L',  label: 'Water Saved' },
  { icon: '🤝', value: '8,200+',  label: 'Happy Members' },
]

const FEATURES = [
  {
    icon: '🛒',
    title: 'Buy & Sell',
    desc: 'Find pre-loved clothing at great prices or list your own items in minutes.',
    to: '/marketplace',
    cta: 'Browse Marketplace',
    color: 'var(--green-800)',
  },
  {
    icon: '🔄',
    title: 'Swap',
    desc: 'Exchange your clothes for something new without spending a rupee.',
    to: '/swap',
    cta: 'Start Swapping',
    color: 'var(--gold-500)',
  },
  {
    icon: '🎁',
    title: 'Donate',
    desc: 'Schedule a pickup and donate clothes to verified NGOs near you.',
    to: '/donate',
    cta: 'Donate Now',
    color: '#D26B6B',
  },
]

const HOW_IT_WORKS = [
  { step: '01', title: 'List Your Item', desc: 'Upload details about your garment — title, condition, and category.' },
  { step: '02', title: 'Choose Action',  desc: 'Decide to sell, swap, or donate based on your preference.' },
  { step: '03', title: 'Connect',        desc: 'Our platform connects you to buyers, swappers, or NGOs automatically.' },
  { step: '04', title: 'Impact',         desc: 'Track your eco score and see the positive impact you are creating.' },
]

export default function HomePage() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero__bg" />
        <div className="container hero__content">
          <div className="hero__tag badge badge-green">🌱 Sustainable Fashion</div>
          <h1 className="hero__title">
            Give Your Clothes<br />
            <span className="hero__title-accent">A Second Life</span>
          </h1>
          <p className="hero__subtitle">
            EcoThreads is India's circular fashion platform — donate, swap, or resell
            your clothes sustainably and earn eco rewards with every action.
          </p>
          <div className="hero__actions">
            <Link to="/marketplace" id="hero-browse" className="btn btn-primary btn-lg">
              🛒 Browse Marketplace
            </Link>
            <Link to="/list-item" id="hero-list" className="btn btn-secondary btn-lg">
              ➕ List an Item
            </Link>
          </div>
          <div className="hero__wave">
            <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
              <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="var(--cream)" />
            </svg>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="stats section section-alt">
        <div className="container">
          <div className="stats__grid">
            {STATS.map(s => (
              <div className="stats__item" key={s.label}>
                <span className="stats__icon">{s.icon}</span>
                <span className="stats__value">{s.value}</span>
                <span className="stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="container">
          <div className="page-header">
            <h2>What Can You Do?</h2>
            <p>Three powerful ways to participate in the circular fashion economy</p>
          </div>
          <div className="features__grid">
            {FEATURES.map(f => (
              <div className="feature-card card" key={f.title}>
                <div className="feature-card__icon" style={{ background: f.color + '22', color: f.color }}>
                  {f.icon}
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <Link to={f.to} className="btn btn-secondary btn-sm feature-card__cta">
                  {f.cta} →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section section-alt how">
        <div className="container">
          <div className="page-header">
            <h2>How It Works</h2>
            <p>Start your sustainable fashion journey in 4 simple steps</p>
          </div>
          <div className="how__steps">
            {HOW_IT_WORKS.map((h, i) => (
              <div className="how__step" key={h.step}>
                <div className="how__step-num">{h.step}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
                {i < HOW_IT_WORKS.length - 1 && <div className="how__arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner">
        <div className="container cta-banner__content">
          <h2>Ready to Make an Impact?</h2>
          <p>Join thousands of eco-conscious fashion lovers across India.</p>
          <div className="hero__actions" style={{ marginTop: 'var(--space-6)' }}>
            <Link to="/list-item" className="btn btn-gold btn-lg" id="cta-list">
              ➕ List Your First Item
            </Link>
            <Link to="/donate" className="btn" style={{color:'white',borderColor:'rgba(255,255,255,0.5)'}} id="cta-donate">
              🎁 Schedule a Donation
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
