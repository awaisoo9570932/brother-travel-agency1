import { useState } from 'react'
import {
  Compass,
  Hotel,
  Car,
  CheckCircle2,
  ArrowUpRight,
  MoonStar,
  Plane,
  ShieldCheck,
  FileCheck2,
  Clock,
  CalendarCheck2,
  Users,
  Briefcase
} from 'lucide-react'
import {
  NORTHERN_DESTINATIONS,
  UMRAH_PACKAGES,
  VISA_COUNTRIES,
  FLEET_VEHICLES,
  TICKETING_PERKS
} from '../data/agencyData.js'

export default function ServicesShowcase({ onBookService }) {
  const [activeDestId, setActiveDestId] = useState('hunza')
  const [tripCategory, setTripCategory] = useState('Family')
  const [umrahTier, setUmrahTier] = useState('fiveStar')
  const [activeVisaId, setActiveVisaId] = useState('uae')
  const [activeVehicleId, setActiveVehicleId] = useState('prado')

  const activeDest =
    NORTHERN_DESTINATIONS.find((d) => d.id === activeDestId) || NORTHERN_DESTINATIONS[0]
  const activeUmrah = UMRAH_PACKAGES[umrahTier]
  const activeVisa = VISA_COUNTRIES.find((v) => v.id === activeVisaId) || VISA_COUNTRIES[0]
  const activeVehicle = FLEET_VEHICLES.find((f) => f.id === activeVehicleId) || FLEET_VEHICLES[0]

  return (
    <div className="services-stack">
      {/* 1. DOMESTIC & NORTHERN AREAS TOURS */}
      <section id="tours" className="bento-section">
        <div className="section-head">
          <div>
            <span className="section-kicker">01 · DOMESTIC &amp; NORTHERN AREAS TOURS</span>
            <h2>Curated Alpine Expeditions Across Pakistan</h2>
          </div>
          <div className="trip-type-pills" role="group" aria-label="Trip category">
            {['Family', 'Honeymoon', 'Group', 'Corporate'].map((type) => (
              <button
                key={type}
                type="button"
                className={`mini-pill ${tripCategory === type ? 'is-active' : ''}`}
                onClick={() => setTripCategory(type)}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="destination-tabs" role="tablist" aria-label="Northern destinations">
          {NORTHERN_DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              role="tab"
              aria-selected={activeDestId === dest.id}
              className={`dest-tab ${activeDestId === dest.id ? 'is-active' : ''}`}
              onClick={() => setActiveDestId(dest.id)}
            >
              <Compass size={14} />
              <span>{dest.name}</span>
              <small>{dest.temp}</small>
            </button>
          ))}
        </div>

        <div className="tours-bento">
          <div className="tours-bento__media">
            <img src={activeDest.image} alt={activeDest.name} />
            <div className="media-glass-badge">
              <span>{tripCategory} Edition</span>
              <strong>{activeDest.days}</strong>
            </div>
          </div>

          <div className="tours-bento__details">
            <div className="detail-top">
              <span className="detail-tag">{activeDest.subtitle}</span>
              <h3>{activeDest.name}</h3>
            </div>

            <div className="spec-pair">
              <div className="spec-box">
                <Car size={15} />
                <div>
                  <small>Luxury Transport</small>
                  <strong>{activeDest.transport}</strong>
                </div>
              </div>
              <div className="spec-box">
                <Hotel size={15} />
                <div>
                  <small>Top Hotels</small>
                  <strong>{activeDest.hotel}</strong>
                </div>
              </div>
            </div>

            <ul className="check-list">
              {activeDest.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="detail-actions">
              <button
                type="button"
                className="btn-dark-pill"
                onClick={() =>
                  onBookService({
                    service: 'Northern Areas Tour',
                    destination: activeDest.name,
                    tier: `${tripCategory} Customized Package`
                  })
                }
              >
                <span className="btn-icon-circle">
                  <ArrowUpRight size={13} />
                </span>
                <span>BOOK {activeDest.name.toUpperCase()}</span>
              </button>
              <span className="availability-note">Custom departures from Lahore every week</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. UMRAH & ZIYARAT PACKAGES */}
      <section id="umrah" className="bento-section bento-section--soft">
        <div className="section-head">
          <div>
            <span className="section-kicker">02 · UMRAH &amp; ZIYARAT PACKAGES</span>
            <h2>Peaceful Journeys to Makkah &amp; Madinah</h2>
          </div>

          <div className="segmented-toggle" role="tablist" aria-label="Umrah package tier">
            <button
              type="button"
              role="tab"
              aria-selected={umrahTier === 'economy'}
              className={umrahTier === 'economy' ? 'is-active' : ''}
              onClick={() => setUmrahTier('economy')}
            >
              Economy Umrah
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={umrahTier === 'fiveStar'}
              className={umrahTier === 'fiveStar' ? 'is-active' : ''}
              onClick={() => setUmrahTier('fiveStar')}
            >
              5-Star Haram-View
            </button>
          </div>
        </div>

        <div className="umrah-bento">
          <div className="umrah-bento__info">
            <div className="umrah-badge">
              <MoonStar size={14} />
              <span>{activeUmrah.badge}</span>
            </div>
            <h3>{activeUmrah.tier}</h3>
            <p className="umrah-duration">Flexible Stays: {activeUmrah.duration}</p>

            <div className="umrah-specs">
              <div className="umrah-spec-card">
                <small>Makkah Stay</small>
                <strong>{activeUmrah.makkahHotel}</strong>
              </div>
              <div className="umrah-spec-card">
                <small>Madinah Stay</small>
                <strong>{activeUmrah.madinahHotel}</strong>
              </div>
              <div className="umrah-spec-card">
                <small>Flight Allocation</small>
                <strong>{activeUmrah.flights}</strong>
              </div>
              <div className="umrah-spec-card">
                <small>Ziyarat &amp; Transfers</small>
                <strong>{activeUmrah.transport}</strong>
              </div>
            </div>

            <ul className="check-list">
              {activeUmrah.includes.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={15} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn-dark-pill"
              onClick={() =>
                onBookService({
                  service: 'Umrah & Ziyarat Package',
                  destination: 'Makkah & Madinah',
                  tier: activeUmrah.tier
                })
              }
            >
              <span className="btn-icon-circle">
                <ArrowUpRight size={13} />
              </span>
              <span>REQUEST {umrahTier === 'fiveStar' ? '5-STAR' : 'ECONOMY'} QUOTE</span>
            </button>
          </div>

          <div className="umrah-bento__media">
            <img src="/images/umrah-makkah.jpg" alt="Masjid al-Haram Makkah Haram-view hotel" />
            <div className="umrah-media-caption">
              <span>All-Inclusive Care</span>
              <strong>Visa + Flights + Haram-View Hotels + Ziyarat</strong>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISA CONSULTANCY & FILE PROCESSING */}
      <section id="visas" className="bento-section">
        <div className="section-head">
          <div>
            <span className="section-kicker">03 · VISA CONSULTANCY &amp; FILE PROCESSING</span>
            <h2>Complete Documentation &amp; Appointment Desk</h2>
          </div>
          <p className="section-subcopy">
            Select a country below to inspect tourist/visit visa timelines and document requirements.
          </p>
        </div>

        <div className="visa-grid">
          <div className="visa-country-list" role="tablist" aria-label="Visa destinations">
            {VISA_COUNTRIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={activeVisaId === item.id}
                className={`visa-country-btn ${activeVisaId === item.id ? 'is-active' : ''}`}
                onClick={() => setActiveVisaId(item.id)}
              >
                <span className="visa-code">{item.code}</span>
                <span className="visa-name">{item.country}</span>
                <ArrowUpRight size={14} className="visa-arrow" />
              </button>
            ))}
          </div>

          <div className="visa-detail-card">
            <div className="visa-detail-card__head">
              <div>
                <span className="visa-pill-code">{activeVisa.code} · TOURIST &amp; VISIT</span>
                <h3>{activeVisa.country}</h3>
                <p>{activeVisa.types}</p>
              </div>
              <div className="visa-badges-stack">
                <div className="visa-stat-chip">
                  <Clock size={14} />
                  <div>
                    <small>Est. Processing</small>
                    <strong>{activeVisa.processing}</strong>
                  </div>
                </div>
                <div className="visa-stat-chip">
                  <CalendarCheck2 size={14} />
                  <div>
                    <small>Filing &amp; Slots</small>
                    <strong>{activeVisa.appointment}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="visa-docs-box">
              <h4>
                <FileCheck2 size={16} />
                <span>Core File Checklist</span>
              </h4>
              <ul className="check-list check-list--two-col">
                {activeVisa.docs.map((doc) => (
                  <li key={doc}>
                    <CheckCircle2 size={15} />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-actions">
              <button
                type="button"
                className="btn-dark-pill"
                onClick={() =>
                  onBookService({
                    service: 'Visa Consultancy & File Processing',
                    destination: activeVisa.country,
                    tier: activeVisa.types
                  })
                }
              >
                <span className="btn-icon-circle">
                  <ArrowUpRight size={13} />
                </span>
                <span>START {activeVisa.code} VISA FILE</span>
              </button>
              <span className="availability-note">
                In-person consultation available at Dubai Town, Lahore
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. AIR TICKETING, HOTELS & INSURANCE + 5. RENT-A-CAR & AIRPORT TRANSFERS */}
      <div className="dual-service-row">
        <section id="ticketing" className="bento-section bento-section--compact">
          <div className="section-head">
            <div>
              <span className="section-kicker">04 · AIR TICKETING &amp; HOTELS</span>
              <h2>Instant Flights, Hotels &amp; Insurance</h2>
            </div>
          </div>

          <div className="ticketing-cards">
            {TICKETING_PERKS.map((perk, idx) => {
              const Icon = idx === 0 ? Plane : idx === 1 ? Hotel : ShieldCheck
              return (
                <article key={perk.title} className="ticketing-card">
                  <span className="ticketing-card__icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3>{perk.title}</h3>
                    <p>{perk.detail}</p>
                  </div>
                </article>
              )
            })}
          </div>

          <div className="ticketing-cta-bar">
            <div>
              <strong>Need today’s lowest fare or hotel voucher?</strong>
              <span>Instant E-Tickets &amp; Embassy-ready reservations</span>
            </div>
            <button
              type="button"
              className="btn-dark-pill"
              onClick={() =>
                onBookService({
                  service: 'Air Ticketing & Hotel Bookings',
                  destination: 'Domestic / International Flight & Hotel',
                  tier: 'Best Available Fare + Insurance'
                })
              }
            >
              <span className="btn-icon-circle">
                <Plane size={13} />
              </span>
              <span>GET FARE QUOTE</span>
            </button>
          </div>
        </section>

        <section id="fleet" className="bento-section bento-section--compact">
          <div className="section-head">
            <div>
              <span className="section-kicker">05 · RENT-A-CAR &amp; AIRPORT TRANSFERS</span>
              <h2>Lahore Airport &amp; Intercity Fleet</h2>
            </div>
          </div>

          <div className="fleet-selector" role="tablist" aria-label="Vehicle classes">
            {FLEET_VEHICLES.map((car) => (
              <button
                key={car.id}
                type="button"
                role="tab"
                aria-selected={activeVehicleId === car.id}
                className={`fleet-tab ${activeVehicleId === car.id ? 'is-active' : ''}`}
                onClick={() => setActiveVehicleId(car.id)}
              >
                {car.name}
              </button>
            ))}
          </div>

          <div className="fleet-card">
            <div className="fleet-card__img-wrap">
              <img src="/images/luxury-transfer.jpg" alt={activeVehicle.models} />
            </div>
            <div className="fleet-card__body">
              <div className="fleet-meta-row">
                <span className="fleet-pill">
                  <Users size={13} /> {activeVehicle.seats}
                </span>
                <span className="fleet-pill">
                  <Briefcase size={13} /> {activeVehicle.luggage}
                </span>
              </div>
              <h3>{activeVehicle.models}</h3>
              <p className="fleet-best">{activeVehicle.bestFor}</p>
              <ul className="check-list">
                {activeVehicle.features.map((feat) => (
                  <li key={feat}>
                    <CheckCircle2 size={14} />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn-dark-pill btn-full-mobile"
                onClick={() =>
                  onBookService({
                    service: 'Rent-a-Car & Airport Transfer',
                    destination: 'Lahore Airport / Intercity Pakistan',
                    tier: activeVehicle.models
                  })
                }
              >
                <span className="btn-icon-circle">
                  <Car size={13} />
                </span>
                <span>RESERVE {activeVehicle.name.toUpperCase()}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
