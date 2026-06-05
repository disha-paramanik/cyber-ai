import React, { useState, useEffect, useRef } from 'react'
import './App.css'

function scrollToSection(id) {
  var el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

function Navbar() {
  var scrolled = useState(false)
  var setScrolled = scrolled[1]
  scrolled = scrolled[0]
  var menuState = useState(false)
  var menuOpen = menuState[0]
  var setMenuOpen = menuState[1]
  var activeState = useState('home')
  var active = activeState[0]
  var setActive = activeState[1]

  useEffect(function() {
    function onScroll() {
      setScrolled(window.scrollY > 30)
      var sections = ['home','about','services','how-it-works','contact']
      for (var i = sections.length - 1; i >= 0; i--) {
        var el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return function() { window.removeEventListener('scroll', onScroll) }
  }, [])

  var links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'How it works', id: 'how-it-works' },
    { label: 'Contact us', id: 'contact' },
  ]

  function handleNav(id) {
    scrollToSection(id)
    setMenuOpen(false)
  }

  return (
    <nav className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={function() { handleNav('home') }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L4 6v6c0 5.25 3.5 10.15 8 11.35C16.5 22.15 20 17.25 20 12V6L12 2z" fill="#0d1f4a" stroke="rgba(0,212,255,0.7)" strokeWidth="1"/>
            <path d="M9 12l2 2 4-4" stroke="#00d4ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="logo-text">Cyber Ai</span>
        </div>
        <ul className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {links.map(function(l) {
            return (
              <li key={l.id}>
  <a
    href={'#' + l.id}
    className={active === l.id ? 'active' : ''}
    onClick={function(e) { e.preventDefault(); handleNav(l.id) }}
  >
    {l.label}
  </a>
</li>
            )
          })}
        </ul>
        <button className="btn-nav-cta" onClick={function() { handleNav('services') }}>Get Started</button>
        <button className="menu-toggle" onClick={function() { setMenuOpen(function(o) { return !o }) }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <line x1="3" y1="6" x2="21" y2="6" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"/>
            <line x1="3" y1="12" x2="21" y2="12" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"/>
            <line x1="3" y1="18" x2="21" y2="18" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
     </div>
    </nav>
  )
}

function RobotSVG() {
  return (
    <svg viewBox="0 0 340 500" xmlns="http://www.w3.org/2000/svg" className="robot-svg">
      <defs>
        <radialGradient id="bodyG" cx="50%" cy="40%" r="55%">
          <stop offset="0%" stopColor="#1e3a6e"/>
          <stop offset="100%" stopColor="#050e2a"/>
        </radialGradient>
        <radialGradient id="headG" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#253a7e"/>
          <stop offset="100%" stopColor="#080f2e"/>
        </radialGradient>
        <linearGradient id="armG" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a3060"/>
          <stop offset="100%" stopColor="#0a1530"/>
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="b"/>
          <feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
        <filter id="glowS">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feComposite in="SourceGraphic" in2="b" operator="over"/>
        </filter>
      </defs>
      <ellipse cx="170" cy="450" rx="90" ry="16" fill="rgba(0,212,255,0.1)" filter="url(#glow)"/>
      <rect x="118" y="360" width="42" height="82" rx="9" fill="url(#bodyG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="180" y="360" width="42" height="82" rx="9" fill="url(#bodyG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="120" y="378" width="38" height="8" rx="4" fill="rgba(0,212,255,0.15)" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5"/>
      <rect x="182" y="378" width="38" height="8" rx="4" fill="rgba(0,212,255,0.15)" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5"/>
      <rect x="108" y="430" width="58" height="14" rx="7" fill="url(#armG)" stroke="rgba(0,212,255,0.4)" strokeWidth="1"/>
      <rect x="174" y="430" width="58" height="14" rx="7" fill="url(#armG)" stroke="rgba(0,212,255,0.4)" strokeWidth="1"/>
      <rect x="104" y="338" width="132" height="32" rx="11" fill="url(#headG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="148" y="344" width="44" height="20" rx="6" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.35)" strokeWidth="0.5"/>
      <rect x="96" y="188" width="148" height="160" rx="18" fill="url(#bodyG)" stroke="rgba(0,212,255,0.35)" strokeWidth="1.5"/>
      <rect x="106" y="202" width="62" height="42" rx="7" fill="url(#headG)" stroke="rgba(0,212,255,0.25)" strokeWidth="0.5"/>
      <rect x="172" y="202" width="62" height="42" rx="7" fill="url(#headG)" stroke="rgba(0,212,255,0.25)" strokeWidth="0.5"/>
      <circle cx="170" cy="278" r="36" fill="#050e2a" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"/>
      <circle cx="170" cy="278" r="27" fill="#030a1e" stroke="rgba(0,212,255,0.35)" strokeWidth="1"/>
      <circle cx="170" cy="278" r="18" fill="rgba(0,212,255,0.07)"/>
      <circle cx="170" cy="278" r="12" fill="rgba(0,212,255,0.55)" filter="url(#glowS)"/>
      <circle cx="170" cy="278" r="7" fill="#00d4ff"/>
      <circle cx="170" cy="278" r="24" fill="none" stroke="rgba(0,212,255,0.18)" strokeWidth="0.5" strokeDasharray="4 4"/>
      <rect x="54" y="188" width="52" height="62" rx="15" fill="url(#bodyG)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
      <rect x="234" y="188" width="52" height="62" rx="15" fill="url(#bodyG)" stroke="rgba(139,92,246,0.4)" strokeWidth="1.5"/>
      <rect x="58" y="243" width="46" height="98" rx="13" fill="url(#armG)" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
      <rect x="236" y="243" width="46" height="98" rx="13" fill="url(#armG)" stroke="rgba(0,212,255,0.25)" strokeWidth="1"/>
      <rect x="63" y="265" width="36" height="7" rx="3" fill="rgba(0,212,255,0.2)" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5"/>
      <rect x="241" y="265" width="36" height="7" rx="3" fill="rgba(0,212,255,0.2)" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5"/>
      <rect x="63" y="296" width="36" height="7" rx="3" fill="rgba(139,92,246,0.22)" stroke="rgba(139,92,246,0.4)" strokeWidth="0.5"/>
      <rect x="241" y="296" width="36" height="7" rx="3" fill="rgba(139,92,246,0.22)" stroke="rgba(139,92,246,0.4)" strokeWidth="0.5"/>
      <rect x="56" y="334" width="50" height="30" rx="11" fill="url(#armG)" stroke="rgba(0,212,255,0.35)" strokeWidth="1"/>
      <rect x="234" y="334" width="50" height="30" rx="11" fill="url(#armG)" stroke="rgba(0,212,255,0.35)" strokeWidth="1"/>
      <circle cx="81" cy="328" r="8" fill="rgba(255,45,120,0.65)" filter="url(#glow)"/>
      <circle cx="81" cy="328" r="4" fill="#ff2d78"/>
      <circle cx="259" cy="328" r="8" fill="rgba(139,92,246,0.65)" filter="url(#glow)"/>
      <circle cx="259" cy="328" r="4" fill="#8b5cf6"/>
      <rect x="146" y="160" width="48" height="36" rx="9" fill="url(#armG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="153" y="167" width="34" height="5" rx="2" fill="rgba(0,212,255,0.3)"/>
      <rect x="153" y="177" width="34" height="5" rx="2" fill="rgba(0,212,255,0.3)"/>
      <rect x="98" y="72" width="144" height="98" rx="24" fill="url(#headG)" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"/>
      <rect x="80" y="90" width="22" height="62" rx="9" fill="url(#armG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="238" y="90" width="22" height="62" rx="9" fill="url(#armG)" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
      <rect x="82" y="105" width="18" height="4" rx="2" fill="rgba(0,212,255,0.4)"/>
      <rect x="82" y="115" width="18" height="4" rx="2" fill="rgba(0,212,255,0.25)"/>
      <rect x="240" y="105" width="18" height="4" rx="2" fill="rgba(0,212,255,0.4)"/>
      <rect x="240" y="115" width="18" height="4" rx="2" fill="rgba(0,212,255,0.25)"/>
      <rect x="110" y="96" width="120" height="40" rx="11" fill="#020818" stroke="rgba(0,212,255,0.6)" strokeWidth="1"/>
      <ellipse cx="138" cy="116" rx="15" ry="11" fill="rgba(0,212,255,0.65)" filter="url(#glow)"/>
      <ellipse cx="138" cy="116" rx="9" ry="7" fill="#00d4ff"/>
      <ellipse cx="138" cy="116" rx="4" ry="3" fill="white"/>
      <ellipse cx="202" cy="116" rx="15" ry="11" fill="rgba(0,212,255,0.65)" filter="url(#glow)"/>
      <ellipse cx="202" cy="116" rx="9" ry="7" fill="#00d4ff"/>
      <ellipse cx="202" cy="116" rx="4" ry="3" fill="white"/>
      <rect x="128" y="148" width="84" height="14" rx="7" fill="#0a1530" stroke="rgba(0,212,255,0.4)" strokeWidth="0.5"/>
      <rect x="136" y="152" width="10" height="6" rx="3" fill="rgba(0,212,255,0.5)"/>
      <rect x="150" y="152" width="10" height="6" rx="3" fill="rgba(0,212,255,0.25)"/>
      <rect x="164" y="152" width="10" height="6" rx="3" fill="rgba(0,212,255,0.5)"/>
      <rect x="178" y="152" width="10" height="6" rx="3" fill="rgba(0,212,255,0.25)"/>
      <rect x="192" y="152" width="10" height="6" rx="3" fill="rgba(0,212,255,0.5)"/>
      <rect x="138" y="68" width="64" height="10" rx="5" fill="url(#armG)" stroke="rgba(0,212,255,0.35)" strokeWidth="0.5"/>
      <circle cx="153" cy="62" r="6" fill="#0a1830" stroke="rgba(139,92,246,0.7)" strokeWidth="1"/>
      <circle cx="153" cy="62" r="3" fill="rgba(139,92,246,0.85)" filter="url(#glow)"/>
      <circle cx="170" cy="57" r="8" fill="#0a1830" stroke="rgba(0,212,255,0.9)" strokeWidth="1"/>
      <circle cx="170" cy="57" r="5" fill="#00d4ff" filter="url(#glowS)"/>
      <circle cx="187" cy="62" r="6" fill="#0a1830" stroke="rgba(255,45,120,0.7)" strokeWidth="1"/>
      <circle cx="187" cy="62" r="3" fill="rgba(255,45,120,0.85)" filter="url(#glow)"/>
      <circle cx="113" cy="250" r="5" fill="rgba(0,212,255,0.6)" filter="url(#glow)"/>
      <circle cx="227" cy="250" r="5" fill="rgba(139,92,246,0.6)" filter="url(#glow)"/>
      <circle cx="113" cy="316" r="4" fill="rgba(255,45,120,0.5)" filter="url(#glow)"/>
      <circle cx="227" cy="316" r="4" fill="rgba(0,212,255,0.5)" filter="url(#glow)"/>
    </svg>
  )
}

function Hero() {
  var canvasRef = useRef(null)
  useEffect(function() {
    var canvas = canvasRef.current
    if (!canvas) return
    var ctx = canvas.getContext('2d')
    function resize() { canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight }
    resize()
    window.addEventListener('resize', resize)
    var pts = []
    for (var i = 0; i < 70; i++) {
      pts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        a: Math.random() * 0.6 + 0.15,
        c: Math.random() > 0.5 ? '0,212,255' : '139,92,246',
      })
    }
    var animId
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      for (var j = 0; j < pts.length; j++) {
        var p = pts[j]
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')'
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return function() { cancelAnimationFrame(animId); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section className="hero" id="home">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="glow-l" />
      <div className="glow-r" />
      <div className="hero-body">
        <h1 className="hero-title">
          <span>Cyber</span>
          <div className="robot-wrap"><RobotSVG /></div>
          <span>Ai rot</span>
        </h1>
        <div className="hero-tag tag-l">
          <span className="tag-dot" />
          <div>
            <p className="tag-name">Robot Power</p>
            <p className="tag-desc">Explore the incredible potential of robotic hands.</p>
          </div>
        </div>
        <div className="hero-tag tag-r">
          <div>
            <p className="tag-name">Ai Power</p>
            <p className="tag-desc">Explore the incredible potential of robotic hands.</p>
          </div>
          <span className="tag-dot" />
        </div>
      </div>
      <div className="scanlines" />
    </section>
  )
}

function About() {
  var dots = [
    { c: '#00d4ff', t: 'AI-Driven Operations' },
    { c: '#8b5cf6', t: 'Blockchain Technology: Ethereum Network' },
    { c: '#ff2d78', t: 'OTC Token Valuation: $0.10' },
  ]
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <div className="about-text">
          <h2 className="about-h">
            Engineered into the<br />
            Intelligence <span className="cyan">Designed</span><br />
            <span className="cyan">for the Future.</span>
          </h2>
          <ul className="feat-list">
            {dots.map(function(d) {
              return (
                <li key={d.t}>
                  <span className="feat-dot" style={{ background: d.c, boxShadow: '0 0 8px ' + d.c }} />
                  {d.t}
                </li>
              )
            })}
          </ul>
          <p className="about-p">Step into a world where cutting-edge technology collides with a dystopian landscape. Our site serves as your portal to a vibrant universe filled with neon glow, rough streets, and cybernetic upgrades.</p>
          <p className="about-p" style={{ marginTop: '.7rem' }}>Discover the high-tech, low-life environment where the boundaries between human and machine fade away.</p>
          <div className="about-btns">
            <button className="btn-p" onClick={function() { scrollToSection('services') }}>Get Started</button>
            <button className="btn-s" onClick={function() { scrollToSection('services') }}>View Services</button>
          </div>
        </div>
        <div className="about-vis">
          <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" style={{width:'100%',height:'auto'}}>
            <rect width="360" height="220" rx="14" fill="#060f28"/>
            <rect width="360" height="220" rx="14" fill="none" stroke="rgba(0,212,255,0.18)" strokeWidth="1"/>
            <g transform="translate(28,40)">
              <rect x="10" y="40" width="44" height="52" rx="7" fill="#0a1530" stroke="rgba(0,212,255,0.3)" strokeWidth="1"/>
              <rect x="6" y="22" width="52" height="26" rx="9" fill="#0d1c40" stroke="rgba(0,212,255,0.45)" strokeWidth="1"/>
              <rect x="14" y="28" width="36" height="16" rx="4" fill="#020818"/>
              <ellipse cx="23" cy="36" rx="7" ry="5.5" fill="rgba(0,212,255,0.6)"/>
              <ellipse cx="41" cy="36" rx="7" ry="5.5" fill="rgba(0,212,255,0.6)"/>
              <circle cx="32" cy="18" r="4" fill="rgba(0,212,255,0.7)"/>
            </g>
            <g transform="translate(128,10)">
              <path d="M50 110 Q38 80 50 50 Q62 80 50 110Z" fill="rgba(60,120,255,0.55)"/>
              <path d="M50 100 Q44 83 50 70 Q56 83 50 100Z" fill="rgba(140,190,255,0.8)"/>
              <rect x="18" y="52" width="64" height="64" rx="10" fill="#0d1c40" stroke="rgba(0,212,255,0.5)" strokeWidth="1.5"/>
              <rect x="22" y="28" width="56" height="30" rx="9" fill="#0f2050" stroke="rgba(0,212,255,0.6)" strokeWidth="1"/>
              <rect x="28" y="33" width="44" height="20" rx="5" fill="#020818"/>
              <ellipse cx="39" cy="43" rx="8" ry="7" fill="rgba(0,212,255,0.85)"/>
              <ellipse cx="61" cy="43" rx="8" ry="7" fill="rgba(0,212,255,0.85)"/>
              <circle cx="50" cy="80" r="6" fill="#00d4ff"/>
            </g>
            <g transform="translate(245,35)">
              <rect x="12" y="44" width="54" height="68" rx="9" fill="#0a1530" stroke="rgba(139,92,246,0.4)" strokeWidth="1"/>
              <rect x="8" y="22" width="62" height="30" rx="10" fill="#0d1c40" stroke="rgba(139,92,246,0.55)" strokeWidth="1.5"/>
              <rect x="15" y="27" width="48" height="20" rx="5" fill="#020818"/>
              <ellipse cx="29" cy="37" rx="9" ry="7" fill="rgba(139,92,246,0.75)"/>
              <ellipse cx="49" cy="37" rx="9" ry="7" fill="rgba(139,92,246,0.75)"/>
              <circle cx="39" cy="66" r="6" fill="rgba(139,92,246,0.75)"/>
            </g>
            <ellipse cx="180" cy="195" rx="130" ry="12" fill="rgba(0,212,255,0.07)"/>
          </svg>
        </div>
      </div>
    </section>
  )
}

var SERVICES = [
  { icon: '🤖', title: 'Autonomous Robotics', desc: 'Self-learning robots that adapt to complex environments using deep neural networks.', c: '#00d4ff' },
  { icon: '🧠', title: 'Neural AI Core', desc: 'Cognitive AI frameworks that mimic human thought patterns for real-time decision making.', c: '#8b5cf6' },
  { icon: '🔗', title: 'Blockchain Integration', desc: 'Decentralized AI on Ethereum — transparent, secure, and unstoppable.', c: '#ff2d78' },
  { icon: '⚡', title: 'Cybernetic Upgrades', desc: 'Human-machine interface systems that blur the line between biology and technology.', c: '#00d4ff' },
  { icon: '🌐', title: 'Global Neural Net', desc: 'A planet-wide distributed intelligence network — always online, always evolving.', c: '#8b5cf6' },
  { icon: '🛡️', title: 'Cyber Defense', desc: 'AI-powered threat detection and autonomous defense for critical infrastructure.', c: '#ff2d78' },
]

function Services() {
  return (
    <section className="services" id="services">
      <div className="svc-inner">
        <p className="sec-label">SERVICES</p>
        <h2 className="svc-h">Advanced <span className="cyan">Robotic</span> Intelligence Framework</h2>
        <p className="svc-sub">Next-generation AI services engineered for the cyberpunk era.</p>
        <div className="svc-grid">
          {SERVICES.map(function(s) {
            return (
              <div className="svc-card" key={s.title}>
                <div className="svc-icon">{s.icon}</div>
                <div className="svc-line" style={{ background: s.c }} />
                <h3 className="svc-title">{s.title}</h3>
                <p className="svc-desc">{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

var STEPS = [
  { n: '01', title: 'Connect', desc: 'Link your systems to the Cyber AI neural network via secure API.' },
  { n: '02', title: 'Configure', desc: 'Customize AI behavior, permissions and automation rules.' },
  { n: '03', title: 'Deploy', desc: 'Launch your AI-powered robots into production environments.' },
  { n: '04', title: 'Evolve', desc: 'AI continuously learns and improves from every interaction.' },
]

function HowItWorks() {
  return (
    <section className="how" id="how-it-works">
      <div className="how-inner">
        <p className="sec-label">PROCESS</p>
        <h2 className="how-h">How It <span className="cyan">Works</span></h2>
        <p className="how-sub">Four simple steps to integrate advanced AI into your operations.</p>
        <div className="how-steps">
          {STEPS.map(function(s) {
            return (
              <div className="step" key={s.n}>
                <div className="step-num">{s.n}</div>
                <p className="step-title">{s.title}</p>
                <p className="step-desc">{s.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  var formState = useState({ name: '', email: '', subject: '', message: '' })
  var form = formState[0]
  var setForm = formState[1]
  var sentState = useState(false)
  var sent = sentState[0]
  var setSent = sentState[1]
  var loadingState = useState(false)
  var loading = loadingState[0]
  var setLoading = loadingState[1]

  function handle(e) {
    var key = e.target.name
    var val = e.target.value
    setForm(function(f) {
      var next = { name: f.name, email: f.email, subject: f.subject, message: f.message }
      next[key] = val
      return next
    })
  }

  function submit(e) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    setTimeout(function() { setLoading(false); setSent(true) }, 1500)
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <p className="sec-label">CONTACT</p>
        <h2 className="contact-h">Get In <span className="cyan">Touch</span></h2>
        <p className="contact-sub">Ready to join the future? Send us a message and we will get back to you.</p>
        {sent ? (
          <div className="form-success">
            Message sent! We will contact you within 24 hours.
          </div>
        ) : (
          <form className="contact-form" onSubmit={submit}>
            <div className="form-row">
              <div className="form-field">
                <label>NAME</label>
                <input name="name" placeholder="John Doe" value={form.name} onChange={handle} required />
              </div>
              <div className="form-field">
                <label>EMAIL</label>
                <input name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handle} required />
              </div>
            </div>
            <div className="form-field">
              <label>SUBJECT</label>
              <input name="subject" placeholder="How can we help?" value={form.subject} onChange={handle} />
            </div>
            <div className="form-field">
              <label>MESSAGE</label>
              <textarea name="message" rows="5" placeholder="Tell us about your project..." value={form.message} onChange={handle} required />
            </div>
            <button className="form-submit" type="submit" disabled={loading}>
              {loading ? 'SENDING...' : 'SEND MESSAGE'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

var STATS = [
  { v: '98%', l: 'Uptime Guarantee' },
  { v: '50ms', l: 'Response Latency' },
  { v: '10M+', l: 'Operations/sec' },
  { v: '256-bit', l: 'Encryption' },
]

function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map(function(s) {
        return (
          <div className="stat" key={s.l}>
            <div className="stat-v">{s.v}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        )
      })}
    </div>
  )
}

function Footer() {
  var links = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'How it works', id: 'how-it-works' },
    { label: 'Contact', id: 'contact' },
  ]
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <p className="footer-brand">Cyber Ai</p>
          <p className="footer-tag">Engineered into the Intelligence Designed for the Future.</p>
        </div>
        <div className="footer-links">
          {links.map(function(l) {
            return (
              <a key={l.id} href={'#' + l.id} onClick={function(e) { e.preventDefault(); scrollToSection(l.id) }}>
                {l.label}
              </a>
            )
          })}
        </div>
        <p className="footer-copy">2026 Cyber AI. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <React.Fragment>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Contact />
      <StatsBar />
      <Footer />
    </React.Fragment>
  )
}