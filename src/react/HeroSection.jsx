import {
  ChevronsRight,
  Compass,
  MoonStar,
  FileCheck2,
  ArrowDown,
  AlertTriangle,
  Check,
  MapPin
} from 'lucide-react'
import VueBridge from './VueBridge.jsx'
import ClimateDialWidget from '../vue/ClimateDialWidget.vue'
import { BUSINESS_INFO, CLIMATE_PRESETS } from '../data/agencyData.js'

const AVATARS = [
  { initials: 'AK', bg: '#1e293b' },
  { initials: 'ZM', bg: '#0f766e' },
  { initials: 'SR', bg: '#b45309' }
]

export default function HeroSection({
  activePreset,
  onSelectPreset,
  onExploreClick,
  onOpenPlanner,
  onJumpToService
}) {
  const preset = CLIMATE_PRESETS[activePreset] || CLIMATE_PRESETS.cold

  const heroImage =
    activePreset === 'hot'
      ? '/images/umrah-makkah.jpg'
      : activePreset === 'mild'
      ? '/images/northern-hunza.jpg'
      : '/images/hero-karakoram.jpg'

  return (
    <section id="top" className="hero-section">
      {/* Hidden SVG clipPath defining the organic stepped L-cutout from the reference */}
      <svg className="sr-only-svg" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="hero-organic-cutout" clipPathUnits="objectBoundingBox">
            <path
              d="
                M 0.25,0
                L 0.945,0
                Q 1,0 1,0.06
                L 1,0.77
                Q 1,0.83 0.945,0.83
                L 0.68,0.83
                Q 0.625,0.83 0.625,0.89
                L 0.625,0.94
                Q 0.625,1 0.57,1
                L 0.055,1
                Q 0,1 0,0.94
                L 0,0.34
                Q 0,0.28 0.055,0.28
                L 0.145,0.28
                Q 0.20,0.28 0.20,0.22
                L 0.20,0.06
                Q 0.20,0 0.25,0
                Z
              "
            />
          </clipPath>
        </defs>
      </svg>

      <div className="hero-grid">
        {/* Left Column: Headline, Description, Primary CTA & Vue Climate Dial */}
        <div className="hero-left">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <MapPin size={12} />
              <span>{BUSINESS_INFO.address} · Est. Lahore</span>
            </div>
            <h1 className="hero-title">
              YOUR JOURNEY
              <br />
              PERFECTED.
            </h1>
            <p className="hero-desc">
              Brother Travel Agency crafts seamless Northern Pakistan expeditions, Haram-view
              Umrah &amp; Ziyarat packages, global visa files, instant ticketing, and chauffeur-driven
              airport transfers from Lahore.
            </p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-dark-pill btn-hero-primary"
                onClick={onOpenPlanner}
              >
                <span className="btn-icon-circle">
                  <ChevronsRight size={14} />
                </span>
                <span>START PLAN WITH US</span>
              </button>
              <button type="button" className="hero-text-link" onClick={onExploreClick}>
                Explore Packages
              </button>
            </div>
          </div>

          {/* Mounted Vue 3 Interactive Climate & Destination Dial */}
          <div className="hero-vue-slot">
            <VueBridge
              component={ClimateDialWidget}
              props={{ activePreset }}
              listeners={{
                'select-preset': (mode) => onSelectPreset(mode),
                'open-planner': () => onOpenPlanner()
              }}
            />
          </div>
        </div>

        {/* Right Column: Organic Cutout Visual + Interactive Route Pins + Traveler Notch */}
        <div className="hero-right">
          <div className="hero-visual-stage">
            <div className="hero-cutout-frame">
              <img
                src={heroImage}
                alt={`${preset.destination} curated by Brother Travel Agency`}
                className="hero-cutout-img"
              />
              <div className="hero-cutout-scrim" aria-hidden="true" />

              {/* Animated SVG Route Curve matching the reference trekking path */}
              <svg
                className="hero-route-svg"
                viewBox="0 0 600 420"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M 78 278 C 145 232, 238 258, 295 198 C 345 145, 368 92, 412 108 C 446 122, 468 252, 535 288"
                  fill="none"
                  stroke="rgba(255,255,255,0.88)"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />
                <circle cx="78" cy="278" r="6" fill="#ffffff" />
                <circle cx="78" cy="278" r="2.5" fill="#171b1e" />
                <circle cx="535" cy="288" r="6" fill="#14b8a6" stroke="#ffffff" strokeWidth="2" />
              </svg>

              {/* Floating Glass Pins */}
              <div className="route-pin route-pin--top">
                <span className="pin-dot pin-dot--orange">
                  <AlertTriangle size={11} />
                </span>
                <div>
                  <small>{preset.statusTag}</small>
                  <strong>{preset.elevation}</strong>
                </div>
              </div>

              <div className="route-pin route-pin--thumb">
                <img src={heroImage} alt="" className="pin-thumb-img" />
                <div>
                  <small>{preset.routeFrom} → {preset.routeTo}</small>
                  <strong>{preset.distance}</strong>
                </div>
              </div>

              <div className="route-pin route-pin--match">
                <span className="pin-dot pin-dot--green">
                  <Check size={11} />
                </span>
                <div>
                  <small>Curated Route</small>
                  <strong>{preset.matchScore}</strong>
                </div>
              </div>
            </div>

            {/* Bottom-right Organic Cutout Notch: Social Proof Badge */}
            <div className="hero-traveler-notch">
              <div className="avatar-stack" aria-hidden="true">
                {AVATARS.map((av) => (
                  <span key={av.initials} className="avatar-chip" style={{ backgroundColor: av.bg }}>
                    {av.initials}
                  </span>
                ))}
              </div>
              <div className="notch-stat">
                <strong>{BUSINESS_INFO.stats.travelers}</strong>
                <span>{BUSINESS_INFO.stats.travelersLabel}</span>
              </div>
            </div>

            {/* Subtle technical ruler ticks on the right edge like reference */}
            <div className="hero-ruler-ticks" aria-hidden="true">
              {Array.from({ length: 22 }).map((_, idx) => (
                <span key={idx} className={idx % 5 === 0 ? 'tick is-long' : 'tick'} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Quick-Service Pills Row */}
      <div className="hero-bottom-bar">
        <div className="hero-feature-pills">
          <button
            type="button"
            className="feature-pill"
            onClick={() => onJumpToService('tours')}
          >
            <span className="feature-pill__icon icon-teal">
              <Compass size={14} />
            </span>
            <span>Northern Areas Tours</span>
          </button>
          <button
            type="button"
            className="feature-pill"
            onClick={() => onJumpToService('umrah')}
          >
            <span className="feature-pill__icon icon-amber">
              <MoonStar size={14} />
            </span>
            <span>Umrah &amp; Ziyarat</span>
          </button>
          <button
            type="button"
            className="feature-pill"
            onClick={() => onJumpToService('visas')}
          >
            <span className="feature-pill__icon icon-blue">
              <FileCheck2 size={14} />
            </span>
            <span>Global Visa Consultancy</span>
          </button>
        </div>

        <button
          type="button"
          className="scroll-down-circle"
          aria-label="Scroll to services"
          onClick={onExploreClick}
        >
          <ArrowDown size={15} />
        </button>
      </div>
    </section>
  )
}
