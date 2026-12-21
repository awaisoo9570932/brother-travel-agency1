import { useState } from 'react'
import Navbar from './react/Navbar.jsx'
import HeroSection from './react/HeroSection.jsx'
import VueBridge from './react/VueBridge.jsx'
import TripPlannerWidget from './vue/TripPlannerWidget.vue'
import ServicesShowcase from './react/ServicesShowcase.jsx'
import ContactFooter from './react/ContactFooter.jsx'
import BookingModal from './react/BookingModal.jsx'

export default function App() {
  const [activePreset, setActivePreset] = useState('cold')
  const [modalOpen, setModalOpen] = useState(false)
  const [modalData, setModalData] = useState(null)

  function scrollToId(id) {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  function handleOpenBooking(data) {
    if (typeof data === 'string') {
      setModalData({ service: data, destination: 'Custom Itinerary', tier: 'Tailored Quote' })
    } else {
      setModalData(data)
    }
    setModalOpen(true)
  }

  return (
    <div className="outer-backdrop">
      <div className="app-shell">
        <Navbar onBookClick={handleOpenBooking} />

        <main className="app-main">
          <HeroSection
            activePreset={activePreset}
            onSelectPreset={setActivePreset}
            onExploreClick={() => scrollToId('tours')}
            onOpenPlanner={() => scrollToId('planner')}
            onJumpToService={scrollToId}
          />

          {/* Vue 3 Interactive Trip & Package Configurator */}
          <section id="planner" className="bento-section planner-section">
            <div className="section-head">
              <div>
                <span className="section-kicker">INTERACTIVE ROUTE &amp; PACKAGE BUILDER</span>
                <h2>Plan Your Trip in Seconds</h2>
              </div>
              <p className="section-subcopy">
                Configure your tour, Umrah stay, visa file, flights, or airport transfer and send a
                structured brief straight to our Lahore desk.
              </p>
            </div>

            <VueBridge
              component={TripPlannerWidget}
              props={{ initialService: 'northern' }}
              listeners={{
                'open-booking': (payload) => handleOpenBooking(payload)
              }}
            />
          </section>

          <ServicesShowcase onBookService={handleOpenBooking} />
        </main>

        <ContactFooter />
      </div>

      <BookingModal
        isOpen={modalOpen}
        initialData={modalData}
        onClose={() => setModalOpen(false)}
      />
    </div>
  )
}
