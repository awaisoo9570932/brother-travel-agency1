import { useState } from 'react'
import {
  MapPin,
  Compass,
  MoonStar,
  FileCheck2,
  Plane,
  Car,
  PhoneCall,
  Menu,
  X,
  ArrowUpRight
} from 'lucide-react'
import { BUSINESS_INFO } from '../data/agencyData.js'

const NAV_ITEMS = [
  { id: 'tours', label: 'TOURS', icon: Compass },
  { id: 'umrah', label: 'UMRAH', icon: MoonStar },
  { id: 'visas', label: 'VISAS', icon: FileCheck2 },
  { id: 'ticketing', label: 'TICKETS', icon: Plane },
  { id: 'fleet', label: 'RENT-A-CAR', icon: Car },
  { id: 'contact', label: 'CONTACT', icon: PhoneCall }
]

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  function handleNav(id) {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          href="#top"
          className="brand-block"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <span className="brand-badge" aria-hidden="true">
            <MapPin size={15} />
          </span>
          <span className="brand-text">
            <strong>{BUSINESS_INFO.shortName}</strong>
            <small>DUBAI TOWN · LAHORE</small>
          </span>
        </a>

        <nav className="nav-pills" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                type="button"
                className="nav-pill"
                onClick={() => handleNav(item.id)}
              >
                <Icon size={13} />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="btn-dark-pill btn-header-cta"
            onClick={() => onBookClick('General Travel Inquiry')}
          >
            <span className="btn-icon-circle">
              <ArrowUpRight size={13} />
            </span>
            <span>PLAN WITH US</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer__grid">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  type="button"
                  className="mobile-drawer__item"
                  onClick={() => handleNav(item.id)}
                >
                  <Icon size={15} />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </div>
          <div className="mobile-drawer__footer">
            <a href={BUSINESS_INFO.phoneHref} className="btn-soft-pill">
              <PhoneCall size={14} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              className="btn-dark-pill"
              onClick={() => {
                setMobileOpen(false)
                onBookClick('Custom Package')
              }}
            >
              <span>BOOK NOW</span>
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
