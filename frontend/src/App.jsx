import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import MarketplacePage from './pages/MarketplacePage'
import ListItemPage from './pages/ListItemPage'
import SwapPage from './pages/SwapPage'
import DonatePage from './pages/DonatePage'
import OrdersPage from './pages/OrdersPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/list-item" element={<ListItemPage />} />
        <Route path="/swap" element={<SwapPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
      <Footer />
    </Router>
  )
}
