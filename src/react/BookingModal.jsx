import { useState, useEffect } from 'react'
import { X, MessageCircle, Mail, PhoneCall, CheckCircle2 } from 'lucide-react'
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/agencyData.js'

export default function BookingModal({ isOpen, initialData, onClose }) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [service, setService] = useState('Northern Areas Tour')
  const [destination, setDestination] = useState('Hunza Valley')
  const [tier, setTier] = useState('Family Customized Package')
  const [travelers, setTravelers] = useState(2)
  const [notes, setNotes] = useState('')

  useEffect(() => {
    if (initialData) {
      if (initialData.service) setService(initialData.service)
      if (initialData.destination) setDestination(initialData.destination)
      if (initialData.tier) setTier(initialData.tier)
      if (initialData.travelers) setTravelers(initialData.travelers)
      if (initialData.notes) setNotes(initialData.notes)
      else setNotes('')
    }
  }, [initialData])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const formattedMsg =
    `Assalam-o-Alaikum Brother Travel Agency!\n` +
    `Name: ${name || 'Guest'}\n` +
    `Phone: ${phone || 'Not provided'}\n` +
    `Service: ${service}\n` +
    `Destination / Focus: ${destination}\n` +
    `Package / Class: ${tier}\n` +
    `Travelers: ${travelers}\n` +
    (notes ? `Notes: ${notes}\n` : '') +
    `Please contact me with details.`

  const waHref = buildWhatsAppUrl(formattedMsg)
  const mailHref = `mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
    `Booking Inquiry: ${service} - ${destination}`
  )}&body=${encodeURIComponent(formattedMsg)}`

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <div className="modal-head">
          <div>
            <span className="section-kicker">BROTHER TRAVEL AGENCY · DUBAI TOWN, LAHORE</span>
            <h3 id="modal-title">Confirm Your Travel Brief</h3>
          </div>
          <button type="button" className="modal-close" aria-label="Close modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-summary-pill">
          <CheckCircle2 size={15} />
          <span>
            {service} · <strong>{destination}</strong> ({tier})
          </span>
        </div>

        <div className="modal-fields">
          <div className="form-row-two">
            <div>
              <label htmlFor="m-name" className="field-label">
                Your Name
              </label>
              <input
                id="m-name"
                type="text"
                className="bento-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Usman Ali"
              />
            </div>
            <div>
              <label htmlFor="m-phone" className="field-label">
                WhatsApp / Mobile Number
              </label>
              <input
                id="m-phone"
                type="tel"
                className="bento-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="03xx xxxxxxx"
              />
            </div>
          </div>

          <div className="form-row-two">
            <div>
              <label htmlFor="m-service" className="field-label">
                Service
              </label>
              <input
                id="m-service"
                type="text"
                className="bento-input"
                value={service}
                onChange={(e) => setService(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="m-travelers" className="field-label">
                Travelers
              </label>
              <input
                id="m-travelers"
                type="number"
                min="1"
                max="60"
                className="bento-input"
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value) || 1)}
              />
            </div>
          </div>

          <div>
            <label htmlFor="m-notes" className="field-label">
              Preferred Dates / Special Notes
            </label>
            <textarea
              id="m-notes"
              rows={3}
              className="bento-input bento-textarea"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share preferred travel dates, hotel star preference, pickup address, or visa country..."
            />
          </div>
        </div>

        <div className="modal-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark-pill"
          >
            <span className="btn-icon-circle">
              <MessageCircle size={13} />
            </span>
            <span>SEND ON WHATSAPP · {BUSINESS_INFO.whatsappDisplay}</span>
          </a>
          <a href={mailHref} className="btn-soft-pill">
            <Mail size={14} />
            <span>Email {BUSINESS_INFO.email}</span>
          </a>
          <a href={BUSINESS_INFO.phoneHref} className="btn-soft-pill">
            <PhoneCall size={14} />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
