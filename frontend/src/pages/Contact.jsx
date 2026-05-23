import { useState } from 'react'
import { sendContactMessage } from '../services/api'
import SectionHeader from '../components/SectionHeader'

function Contact() {
  var [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: '',
    message: '',
  })
  var [loading, setLoading] = useState(false)
  var [success, setSuccess] = useState(null)
  var [error, setError] = useState(null)

  var handleChange = function(e) {
    var field = e.target.name
    var value = e.target.value
    setFormData(function(prev) {
      var updated = {}
      for (var key in prev) { updated[key] = prev[key] }
      updated[field] = value
      return updated
    })
  }

  var handleSubmit = async function(e) {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)
      setSuccess(null)
      var res = await sendContactMessage(formData)
      setSuccess(res.data.message || 'Message sent successfully! I will get back to you within 24 hours.')
      setFormData({ name: '', email: '', phone: '', subject: '', service: '', message: '' })
    } catch(err) {
      if (err.response && err.response.data) {
        var errData = err.response.data
        if (errData.errors) {
          var msgs = []
          for (var key in errData.errors) {
            msgs.push(errData.errors[key])
          }
          setError(msgs.join(' '))
        } else {
          setError(errData.message || 'Failed to send message. Please try again.')
        }
      } else {
        setError('Failed to send message. Please check your connection and try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  var contactCards = [
    {
      color: '#2563eb',
      bgColor: 'rgba(37,99,235,0.1)',
      borderColor: 'rgba(37,99,235,0.2)',
      icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z',
      label: 'Phone',
      value: '+91-9948447501',
      sub: 'Mon to Sat, 9AM to 6PM IST',
      href: 'tel:+919948447501',
    },
    {
      color: '#7c3aed',
      bgColor: 'rgba(124,58,237,0.1)',
      borderColor: 'rgba(124,58,237,0.2)',
      icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
      label: 'Email',
      value: 'muzammilknl1@gmail.com',
      sub: 'Reply within 24 hours',
      href: 'mailto:muzammilknl1@gmail.com',
    },
    {
      color: '#f59e0b',
      bgColor: 'rgba(245,158,11,0.1)',
      borderColor: 'rgba(245,158,11,0.2)',
      icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z',
      label: 'Location',
      value: 'Hyderabad, India',
      sub: 'Chandrayangutta, 500005',
      href: null,
    },
    {
      color: '#10b981',
      bgColor: 'rgba(16,185,129,0.1)',
      borderColor: 'rgba(16,185,129,0.2)',
      icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z',
      label: 'WhatsApp',
      value: '+91-9948447501',
      sub: 'Chat Now',
      href: 'https://wa.me/919948447501',
    },
  ]

  var services = [
    'Select a service...',
    'Python Training',
    'Django Web Development',
    'Data Analysis',
    'Web Scraping',
    'Code Review and Mentorship',
    'Other',
  ]

  var offerings = [
    'Python Training Sessions',
    'Django Web Development',
    'Data Analysis Projects',
    'Web Scraping Solutions',
    'Code Review and Mentorship',
    'Online and Offline Training',
  ]

  var socialLinks = [
    { href: 'https://github.com/Mohammedknl', label: 'GitHub', color: '#24292e', hoverColor: '#374151', icon: 'M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z', fill: true },
    { href: 'https://www.linkedin.com/in/muzammilknl/', label: 'LinkedIn', color: '#0077b5', hoverColor: '#005e8b', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z', fill: true },
    { href: 'https://wa.me/919948447501', label: 'WhatsApp', color: '#25d366', hoverColor: '#1da851', icon: 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z', fill: true },
    { href: 'mailto:muzammilknl1@gmail.com', label: 'Email', color: '#2563eb', hoverColor: '#1d4ed8', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', fill: false },
  ]

  var inputStyle = {
    width: '100%',
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '12px',
    padding: '0.75rem 1rem',
    color: '#e2e8f0',
    fontSize: '0.875rem',
    outline: 'none',
    fontFamily: 'Inter, sans-serif',
    transition: 'all 0.3s ease',
  }

  var labelStyle = {
    display: 'block',
    fontSize: '0.75rem',
    fontWeight: '700',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.1em',
    marginBottom: '0.5rem',
  }

  return (
    <div>

      {/* PAGE HERO */}
      <section className="pt-32 pb-16 relative overflow-hidden grid-bg">
        <div className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 pointer-events-none" style={{ background: 'radial-gradient(circle, #2563eb, transparent)', filter: 'blur(60px)' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center">
            <span className="section-tag">Get In Touch</span>
            <h1 className="section-title">
              Contact <span className="gradient-text">Me</span>
            </h1>
            <div className="section-divider"></div>
            <p className="section-subtitle">
              Have a project in mind or want to book a training session? I would love to hear from you!
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="py-12 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactCards.map(function(card) {
              var content = (
                <div
                  key={card.label}
                  className="text-center p-6 rounded-2xl transition-all duration-300"
                  style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}
                  onMouseEnter={function(e) {
                    e.currentTarget.style.borderColor = card.color + '50'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 20px 40px ' + card.color + '20'
                  }}
                  onMouseLeave={function(e) {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: card.bgColor, border: '1px solid ' + card.borderColor }}>
                    <svg width="22" height="22" fill="none" stroke={card.color} strokeWidth="2" viewBox="0 0 24 24">
                      <path d={card.icon} />
                    </svg>
                  </div>
                  <div className="text-slate-500 text-xs uppercase tracking-wider mb-1">{card.label}</div>
                  <div className="text-white font-bold text-sm mb-1" style={{ wordBreak: 'break-all' }}>{card.value}</div>
                  <div className="text-slate-500 text-xs">{card.sub}</div>
                </div>
              )
              if (card.href) {
                return (
                  <a key={card.label} href={card.href} target={card.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="block">
                    {content}
                  </a>
                )
              }
              return content
            })}
          </div>
        </div>
      </section>

      {/* MAIN CONTACT SECTION */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">

            {/* Left - Info */}
            <div className="lg:col-span-2">

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6" style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', color: '#22c55e' }}>
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                Available for new opportunities
              </div>

              <h3 className="text-3xl font-black text-white mb-3 leading-tight">
                Let us Build Something
                <span className="gradient-text"> Amazing Together</span>
              </h3>

              <p className="text-slate-400 leading-relaxed mb-8 text-sm">
                Whether you are looking for a skilled Python Developer, need professional Python Training
                for your team, or want to discuss a Django project, I am just a message away!
              </p>

              {/* What I Can Help With */}
              <div className="mb-8">
                <h6 className="text-white font-bold text-xs uppercase tracking-widest mb-4">What I Can Help With</h6>
                <div className="space-y-2">
                  {offerings.map(function(item) {
                    return (
                      <div key={item} className="flex items-center gap-3 text-slate-400 text-sm py-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <svg width="16" height="16" fill="none" stroke="#22c55e" strokeWidth="2" viewBox="0 0 24 24">
                          <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {item}
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Social Links */}
              <h6 className="text-white font-bold text-xs uppercase tracking-widest mb-4">Connect With Me</h6>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map(function(social) {
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-xl text-white text-sm font-semibold transition-all duration-300"
                      style={{ background: social.color, border: '1px solid rgba(255,255,255,0.1)' }}
                      onMouseEnter={function(e) {
                        e.currentTarget.style.background = social.hoverColor
                        e.currentTarget.style.transform = 'translateY(-2px)'
                      }}
                      onMouseLeave={function(e) {
                        e.currentTarget.style.background = social.color
                        e.currentTarget.style.transform = 'translateY(0)'
                      }}
                    >
                      <svg width="14" height="14" fill={social.fill ? 'currentColor' : 'none'} stroke={social.fill ? 'none' : 'currentColor'} strokeWidth="2" viewBox="0 0 24 24">
                        <path d={social.icon} />
                      </svg>
                      {social.label}
                    </a>
                  )
                })}
              </div>

            </div>

            {/* Right - Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl p-8" style={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.06)' }}>

                <h4 className="text-white font-black text-xl mb-2">Send Me a Message</h4>
                <p className="text-slate-400 text-sm mb-6">Fill in the form below and I will get back to you within 24 hours</p>

                {/* Success Message */}
                {success && (
                  <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.3)' }}>
                    <svg width="20" height="20" fill="none" stroke="#22c55e" strokeWidth="2" viewBox="0 0 24 24" className="flex-shrink-0 mt-0.5">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <p className="text-green-400 text-sm font-semibold">{success}</p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="flex items-start gap-3 p-4 rounded-xl mb-6" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}>
                    <svg width="20" height="20" fill="none" stroke="#ef4444" strokeWidth="2" viewBox="0 0 24 24" className="flex-shrink-0 mt-0.5">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <p className="text-red-400 text-sm font-semibold">{error}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit}>

                  {/* Name + Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label style={labelStyle}>Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        required
                        style={inputStyle}
                        onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                        onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        required
                        style={inputStyle}
                        onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                        onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                      />
                    </div>
                  </div>

                  {/* Phone + Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label style={labelStyle}>Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91-XXXXXXXXXX"
                        style={inputStyle}
                        onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                        onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Subject *</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="e.g. Python Training"
                        required
                        style={inputStyle}
                        onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                        onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div className="mb-4">
                    <label style={labelStyle}>Service Required</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      style={Object.assign({}, inputStyle, { cursor: 'pointer' })}
                      onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                      onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                    >
                      {services.map(function(s) {
                        return <option key={s} value={s === 'Select a service...' ? '' : s} style={{ background: '#1e293b' }}>{s}</option>
                      })}
                    </select>
                  </div>

                  {/* Message */}
                  <div className="mb-6">
                    <label style={labelStyle}>Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or training requirements..."
                      required
                      rows={5}
                      style={Object.assign({}, inputStyle, { resize: 'vertical', minHeight: '120px' })}
                      onFocus={function(e) { e.target.style.borderColor = 'rgba(37,99,235,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(37,99,235,0.1)' }}
                      onBlur={function(e) { e.target.style.borderColor = '#334155'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white transition-all duration-300"
                    style={{
                      background: loading ? '#334155' : 'linear-gradient(135deg, #2563eb, #7c3aed)',
                      border: 'none',
                      cursor: loading ? 'not-allowed' : 'pointer',
                      boxShadow: loading ? 'none' : '0 4px 15px rgba(37,99,235,0.4)',
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '1rem',
                    }}
                  >
                    {loading ? (
                      <div>
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" style={{ animation: 'spin 1s linear infinite', display: 'inline-block', marginRight: '8px' }}>
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <line x1="22" y1="2" x2="11" y2="13" />
                          <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                        Send Message
                      </div>
                    )}
                  </button>

                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="py-16 bg-slate-800/30 border-t border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionHeader
            tag="Location"
            title="Find Me"
            highlight="Here"
            subtitle="Based in Hyderabad, India. Available for online and offline training"
          />
          <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.06)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.4997!2d78.4744!3d17.3324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sChandrayangutta%2C+Hyderabad!5e0!3m2!1sen!2sin!4v1"
              width="100%"
              height="380"
              style={{ border: 0, display: 'block', filter: 'grayscale(30%) invert(90%) hue-rotate(180deg)' }}
              allowFullScreen
              loading="lazy"
              title="Hyderabad Location"
            />
          </div>
        </div>
      </section>

    </div>
  )
}

export default Contact
