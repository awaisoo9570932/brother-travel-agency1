import { useState } from 'react'
import { MapPin, PhoneCall, Mail, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react'
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/agencyData.js'

export default function ContactFooter() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  const quickWaHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum Brother Travel Agency!\nName: ${name || 'Client'}\nPhone: ${phone || 'N/A'}\nInquiry: ${message || 'I would like to discuss a travel package.'}`
  )

  return (
    <footer id="contact" className="bento-section contact-footer">
      <div className="contact-grid">
        <div className="contact-info-col">
          <span className="section-kicker">VISIT OR REACH US DIRECTLY</span>
          <h2>Brother Travel Agency</h2>
          <p className="contact-lead">
            Your trusted travel partner in Dubai Town, Lahore for domestic &amp; northern Pakistan
            tours, Umrah &amp; Ziyarat, global visas, air tickets, and reliable airport transfers.
          </p>

          <div className="contact-cards">
            <div className="contact-card">
              <span className="contact-icon">
                <MapPin size={17} />
              </span>
              <div>
                <small>Office Location</small>
                <strong>{BUSINESS_INFO.address}</strong>
              </div>
            </div>

            <a href={BUSINESS_INFO.phoneHref} className="contact-card contact-card--link">
              <span className="contact-icon">
                <PhoneCall size={17} />
              </span>
              <div>
                <small>Call &amp; WhatsApp Desk</small>
                <strong>{BUSINESS_INFO.phoneDisplay}</strong>
              </div>
            </a>

            <a href={`mailto:${BUSINESS_INFO.email}`} className="contact-card contact-card--link">
              <span className="contact-icon">
                <Mail size={17} />
              </span>
              <div>
                <small>Official Email</small>
                <strong>{BUSINESS_INFO.email}</strong>
              </div>
            </a>

            <div className="contact-card">
              <span className="contact-icon">
                <Clock size={17} />
              </span>
              <div>
                <small>Office Hours</small>
                <strong>{BUSINESS_INFO.hours}</strong>
              </div>
            </div>
          </div>

          <div className="contact-direct-btns">
            <a
              href={buildWhatsAppUrl('Assalam-o-Alaikum Brother Travel Agency! I need travel assistance.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dark-pill"
            >
              <span className="btn-icon-circle">
                <MessageCircle size={13} />
              </span>
              <span>WHATSAPP {BUSINESS_INFO.whatsappDisplay}</span>
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="btn-soft-pill">
              <PhoneCall size={14} />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        <div className="contact-form-col">
          <h3>Quick Callback Request</h3>
          <p>Share your destination or service need and our Lahore desk will respond promptly.</p>

          {submitted ? (
            <div className="form-success-box">
              <CheckCircle2 size={24} />
              <div>
                <strong>Inquiry Ready to Send</strong>
                <p>
                  Thank you{name ? `, ${name}` : ''}. Click below to open your message directly in
                  WhatsApp or Email so our team at {BUSINESS_INFO.address} can assist immediately.
                </p>
              </div>
              <div className="form-success-actions">
                <a
                  href={quickWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark-pill"
                >
                  <span className="btn-icon-circle">
                    <MessageCircle size={13} />
                  </span>
                  <span>OPEN IN WHATSAPP</span>
                </a>
                <button
                  type="button"
                  className="btn-soft-pill"
                  onClick={() => setSubmitted(false)}
                >
                  Edit Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row-two">
                <div>
                  <label htmlFor="contact-name" className="field-label">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bento-input"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="field-label">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bento-input"
                    placeholder="0300 0000000"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-msg" className="field-label">
                  Trip, Visa, Umrah, or Car Details
                </label>
                <textarea
                  id="contact-msg"
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="bento-input bento-textarea"
                  placeholder="Tell us your destination, travel dates, and number of travelers..."
                />
              </div>
              <button type="submit" className="btn-dark-pill">
                <span className="btn-icon-circle">
                  <Send size={13} />
                </span>
                <span>PREPARE INQUIRY</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {BUSINESS_INFO.name} · {BUSINESS_INFO.address}
        </span>
        <span>
          Phone &amp; WhatsApp: {BUSINESS_INFO.phoneDisplay} · Email: {BUSINESS_INFO.email}
        </span>
      </div>
    </footer>
  )
}
