import React, { useEffect, useRef, useState } from 'react'
import './Navbar.css'

const base = 'https://www.tfarms.in'
const img = (name) => `${base}/assets/images/products/${name}.webp`
const categories = [
  { id: 'commercial', name: 'Existing Commercial Products', desc: 'Premium bulk whole spices, powders, and primary extractions.', image: 'cat-turmeric', banner: 'banner-turmeric', heading: 'Commercial Products', intro: 'High-curcumin bulk supply and value-added primary processing from Koraput, Odisha.', label: 'Our Turmeric Products', tag: 'Commercial Product', products: [['Premium Whole Turmeric', 'turmeric-fingers', 'turmeric-finger'], ['Turmeric Powder', 'turmeric-powder', 'turmeric-powder'], ['Turmeric Oleoresin', 'turmeric-oleoresin-bottle', 'turmeric-oleoresin'], ['Turmeric Oil', 'essential-oils', 'turmeric-oil'], ['Curcumin 95%', 'curcumin-extract', 'curcumin']] },
  { id: 'advanced', name: 'Advanced Herbal Extracts', desc: 'Standardized active botanical extracts, essential oils, and phyto-compounds.', image: 'cat-spices', banner: 'banner-spices', heading: 'Advanced Phyto-Ingredients', intro: 'High-purity botanical extractions and active phytochemicals serving global industries.', label: 'Our Spices & Oils', tag: 'Advanced Extract', products: [['Curcumin — Standardized Extract', 'curcumin-extract', 'curcumin-advanced'], ['Turmerone — Active Fraction', 'essential-oils', 'turmerone-advanced'], ['Turmeric Oil — Essential Oil', 'essential-oils', 'turmeric-oil-advanced'], ['Piperine — Black Pepper', 'black-pepper', 'piperine'], ['Gingerol — Ginger Extract', 'dry-ginger', 'gingerol'], ['Ginger Essential Oil', 'essential-oils', 'ginger-essential-oil']] },
  { id: 'exotic-solution', name: 'Exotic Vegetables', desc: 'Pesticide-free CEA hydroponic greens & herbs.', image: 'cat-exotic', banner: 'banner-exotic', heading: 'Exotic Leafy Vegetables', intro: 'Premium pesticide-free hydroponic produce grown inside computer-controlled environment greenhouses (CEA).', label: 'Our Fresh Produce', tag: 'Leafy Green', products: [['Lollo Bionda', 'lollo-bionda', 'lollo-bionda'], ['Butter Lettuce', 'iceberg', 'butter-lettuce'], ['Romaine Lettuce', 'romaine', 'romaine-lettuce'], ['Lollo Rosso', 'lollo-rosso', 'lollo-rosso'], ['Italian Basil', 'italian-basil', 'italian-basil']] },
]
const aboutGroups = [
  ['Company', [['Company Overview', 'Our history, vision & scale.', '/company-overview'], ['Leadership Team', 'Meet the founding team.', '/leadership-team'], ['Mission & Vision', 'Our core purpose & goals.', '/mission-vision'], ['Services', 'Precision & sustainable agri.', '/services']]],
  ['Impact', [['Expert Farmers', '1,200+ tribal & smallholders.', '/farmer-network'], ['Sustainability', '90% less water, soil-less.', '/sustainability'], ['Certifications', 'FSSAI, ISO, traceable, organic.', '/sustainability'], ['Awards & Recognition', 'Industry accolades & milestones.', '/awards-recognition']]],
  ['Resources', [['News & Blog', 'Agricultural updates & stories.', '/blog'], ['Gallery', 'Greenhouses, drones & farms.', '/gallery'], ['Partnerships', 'B2B & enterprise integrations.', '/partnerships']]],
]
const ecosystem = [['Agro Farming', 'Large-scale open-field contract farming & procurement.', '/tfarms-agro'], ['Herbal Extract', 'High-purity standardized curcumin & oleoresin extraction.', '/tfarms-herbal-extracts'], ['Spices', 'Industrial cleaning, sorting, and polishing of spices.', '/tfarms-spices'], ['Hydroponics', 'Precision controlled environment agriculture (CEA).', '/tfarms-hydroponics'], ['Technology', 'IoT irrigation controllers & crop analytics telemetry.', '/tfarms-technology']]
const contacts = [['Contact Form', 'Send an inquiry or sample request.', '/contact'], ['Certifications & Compliance', 'FSSAI, organic, and HPLC lab-test standards.', '/sustainability'], ['Partnerships', 'B2B sourcing and distribution partners.', '/partnerships'], ['Careers', 'Join our agritech and farm operations team.', '/careers']]
const navItems = [['About Us', 'about', '/about'], ['Products', 'crop', '/products'], ['Our Story', null, '/our-story'], ['Our Ecosystem', 'ecosystem', '/ecosystem'], ['Careers', null, '/careers'], ['Contact Us', 'contact', '/contact']]

const pillLinks = [
  ['Home', '/'],
  ['Our Story', '/our-story'],
  ['About Us', '/about'],
]

const pillPages = [
  ['Our Story', '/our-story'],
  ['Products', '/products'],
  ['Gallery', '/gallery'],
  ['Services', '/services'],
  ['Expert Farmers', '/farmer-network'],
  ['Latest News & Blog', '/blog'],
  ['Careers', '/careers'],
  ['Contact Us', '/contact'],
]

function Svg({ type, size = 18 }) {
  const paths = { down: <path d="m6 9 6 6 6-6" />, right: <path d="m9 5 7 7-7 7" />, arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>, moon: <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />, cart: <><circle cx="9" cy="20" r="1" /><circle cx="19" cy="20" r="1" /><path d="M2 3h2l2.4 11a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6L22 7H5" /></>, menu: <path d="M4 6h16M4 12h16M4 18h16" />, close: <path d="M6 6l12 12M18 6 6 18" /> }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>
}

function LinkGrid({ title, items, onNavigate }) {
  return (
    <div className="tfnav-link-group">
      <span className="tfnav-group-title">{title}</span>
      {items.map(([name, desc, path]) => (
        <a href={path} key={name} onClick={(e) => onNavigate(e, path)}>
          <span className="tfnav-link-icon">↗</span>
          <span><strong>{name}</strong><small>{desc}</small></span>
        </a>
      ))}
    </div>
  )
}

function ProductMenu({ selected, setSelected, onNavigate }) {
  const current = categories.find((category) => category.id === selected) || categories[2]
  const strip = useRef(null)
  return (
    <div className="tfnav-products-menu">
      <div className="tfnav-category-column">
        <div className="tfnav-category-title"><span>B2B Offerings</span><h2>Product Categories</h2></div>
        {categories.map((category) => (
          <button
            type="button"
            key={category.id}
            className={`tfnav-category ${category.id === current.id ? 'selected' : ''} ${category.id}`}
            onMouseEnter={() => setSelected(category.id)}
            onFocus={() => setSelected(category.id)}
            onClick={() => setSelected(category.id)}
          >
            <img src={img(category.image)} alt="" />
            <span><strong>{category.name}</strong><small>{category.desc}</small></span>
            <Svg type="right" />
          </button>
        ))}
        <a className="tfnav-all-products" href="/products" onClick={(e) => onNavigate(e, '/products')}>
          ♧ &nbsp; View all B2B products <Svg type="arrow" size={15} />
        </a>
      </div>
      <div className="tfnav-feature-column">
        <div className="tfnav-feature-banner" style={{ backgroundImage: `linear-gradient(90deg,rgba(250,251,251,.98),rgba(250,251,251,.88) 48%,rgba(250,251,251,.12)),url(${img(current.banner)})` }}>
          <div>
            <span className="tfnav-feature-label">♧ &nbsp; Featured Category</span>
            <h2>{current.heading}</h2>
            <p>{current.intro}</p>
            <div className="tfnav-feature-badges">
              <span>♧ &nbsp; <b>HPLC Verified</b><small>Premium Spec</small></span>
              <span>♧ &nbsp; <b>Ethical Sourcing</b><small>Direct Sourced</small></span>
              <span>♧ &nbsp; <b>Export Standard</b><small>Grade A</small></span>
            </div>
          </div>
        </div>
        <div className="tfnav-products-heading">
          <h3>{current.label}</h3>
          <a href="/products" onClick={(e) => onNavigate(e, '/products')}>View all products <Svg type="right" size={15} /></a>
        </div>
        <div className="tfnav-carousel-wrap">
          <div className="tfnav-product-list" ref={strip}>
            {current.products.map(([name, image, slug]) => (
              <a className="tfnav-product" href={`/products/${slug}`} key={name} onClick={(e) => onNavigate(e, `/products/${slug}`)}>
                <img src={img(image)} alt={name} />
                <strong>{name}</strong>
                <small>● &nbsp; {current.tag}</small>
              </a>
            ))}
          </div>
          <button className="tfnav-carousel-next" type="button" aria-label="Show more products" onClick={() => strip.current?.scrollBy({ left: 240, behavior: 'smooth' })}>
            <Svg type="arrow" size={17} />
          </button>
        </div>
      </div>
    </div>
  )
}

function MegaMenu({ menu, selected, setSelected, onNavigate }) {
  if (menu === 'crop') return <ProductMenu selected={selected} setSelected={setSelected} onNavigate={onNavigate} />
  if (menu === 'about') {
    return (
      <div className="tfnav-info-menu">
        <div className="tfnav-intro-card">
          <span>Get to know us</span>
          <h2>Growing a Better Future</h2>
          <p>From the farms of Koraput to global markets, discover the people, vision and values behind Shaasya Swornam.</p>
          <a href="/about" onClick={(e) => onNavigate(e, '/about')}>Explore Shaasya Swornam <Svg type="arrow" size={15} /></a>
        </div>
        <div className="tfnav-about-columns">
          {aboutGroups.map(([title, items]) => <LinkGrid key={title} title={title} items={items} onNavigate={onNavigate} />)}
        </div>
      </div>
    )
  }
  if (menu === 'ecosystem') {
    return (
      <div className="tfnav-info-menu">
        <div className="tfnav-intro-card">
          <span>Group Ecosystem</span>
          <h2>Integrated Value Chain</h2>
          <p>Controlling every node from R&amp;D and precision hydroponics to industrial processing, compound extraction, and global trade.</p>
          <a href="/ecosystem" onClick={(e) => onNavigate(e, '/ecosystem')}>View Our Ecosystem <Svg type="arrow" size={15} /></a>
        </div>
        <div className="tfnav-ecosystem-links">
          <LinkGrid title="Our Divisions" items={ecosystem} onNavigate={onNavigate} />
        </div>
      </div>
    )
  }
  if (menu === 'contact') {
    return (
      <div className="tfnav-info-menu tfnav-contact-menu">
        <div className="tfnav-intro-card">
          <span>Connect with us</span>
          <h2>Let&apos;s Grow Together</h2>
          <p>Get in touch with our team for product specifications, samples and bulk sourcing.</p>
          <p><b>+91 9348354248</b><br />shaasyaswornam@gmail.com<br />Shailashree Vihar, Bhubaneswar</p>
          <a href="/contact" onClick={(e) => onNavigate(e, '/contact')}>Request a Sample <Svg type="arrow" size={15} /></a>
        </div>
        <LinkGrid title="Quick Links" items={contacts} onNavigate={onNavigate} />
        <div className="tfnav-quote-card">
          “Shaasya Swornam gave us farm-to-gate traceability and a 7.5%+ curcumin batch that passed every EU lab check.”<br /><br />
          <strong>— B2B Buyer, Global Wellness Brand</strong>
        </div>
      </div>
    )
  }
  return null
}

export default function Navbar({ currentPath = '/', onNavigate }) {
  const [open, setOpen] = useState(null)
  const [pagesOpen, setPagesOpen] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [selected, setSelected] = useState('exotic-solution')
  const [dark, setDark] = useState(false)
  const [scrolled, setScrolled] = useState(() => (typeof window !== 'undefined' ? window.scrollY > 40 : false))
  const ref = useRef(null)

  const handleLink = (event, path) => {
    setOpen(null)
    setPagesOpen(false)
    setMobile(false)
    if (onNavigate) onNavigate(event, path)
  }

  useEffect(() => {
    const scroll = () => {
      const isScrolled = window.scrollY > 40
      setScrolled(isScrolled)
      if (!isScrolled) setOpen(null)
    }
    const key = (event) => { if (event.key === 'Escape') { setOpen(null); setPagesOpen(false); setMobile(false) } }
    const outside = (event) => { if (!ref.current?.contains(event.target)) { setOpen(null); setPagesOpen(false); setMobile(false) } }
    scroll()
    window.addEventListener('scroll', scroll, { passive: true })
    document.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('scroll', scroll)
      document.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', outside)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('tfnav-dark-mode', dark)
    return () => document.documentElement.classList.remove('tfnav-dark-mode')
  }, [dark])

  return (
    <div ref={ref}>
      {/* Floating Pill Navbar shown at the top of every page (scrollY <= 40) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full flex flex-col items-center transition-all duration-500 pointer-events-none font-inter pt-4 sm:pt-6 px-3 sm:px-4 ${
          scrolled ? 'opacity-0 -translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
        }`}
        aria-hidden={scrolled}
      >
        <div
          className={`relative flex items-center justify-between transition-all duration-500 bg-white border border-neutral-200 rounded-full shadow-sm pl-4 pr-2 py-2 w-full max-w-[760px] ${
            scrolled ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <a
            className="flex items-center shrink-0 cursor-pointer group relative"
            href="/"
            aria-label="Shaasya Swornam home"
            onClick={(e) => handleLink(e, '/')}
          >
            <img
              alt="Shaasya Swornam Logo"
              src="/logo.png"
              className="h-11 w-11 rounded-full object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </a>

          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 h-full transition-all duration-300" aria-label="Primary pill navigation">
            {pillLinks.map(([label, path]) => {
              const isActive = currentPath === path
              return (
                <a
                  key={label}
                  href={path}
                  onClick={(e) => handleLink(e, path)}
                  className="text-[14px] font-medium text-neutral-700 hover:text-[#ef4d23] flex items-center gap-1 cursor-pointer py-1 transition-colors"
                >
                  {label}
                  {isActive && <span className="bg-black rounded-full inline-block ml-0.5" style={{ width: '4px', height: '4px' }} />}
                </a>
              )
            })}

            <div
              className="relative group flex items-center h-full"
              onMouseEnter={() => setPagesOpen(true)}
              onMouseLeave={() => setPagesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={pagesOpen}
                aria-label="Pages menu"
                onClick={() => setPagesOpen((v) => !v)}
                className="text-[14px] font-medium text-[#ef4d23] hover:text-[#d63f19] flex items-center gap-1 cursor-pointer py-1"
              >
                Pages
                <Svg type="down" size={14} />
              </button>
              <div
                className={`absolute top-[80%] left-1/2 -translate-x-1/2 mt-2 w-44 bg-white border border-neutral-200 rounded-2xl shadow-xl py-2 z-50 ${
                  pagesOpen ? 'block' : 'hidden group-hover:block'
                }`}
              >
                {pillPages.map(([label, path]) => (
                  <a
                    key={label}
                    href={path}
                    onClick={(e) => handleLink(e, path)}
                    className="block px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-[#ef4d23] transition-colors"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3.5">
            <a
              className="group relative inline-flex items-center gap-2 text-white rounded-full transition-all cursor-pointer overflow-hidden whitespace-nowrap bg-brand-green-pill hover:bg-brand-green-pill-hover pl-4 pr-1.5 py-1.5 sm:pl-5 sm:pr-2 sm:py-2 text-xs font-semibold shadow-sm"
              href="/contact"
              onClick={(e) => handleLink(e, '/contact')}
            >
              <span className="hidden sm:inline">Contact us</span>
              <span className="inline sm:hidden">Contact</span>
              <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Svg type="right" size={15} />
              </div>
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobile}
              aria-controls="tfnav-mobile-menu"
              onClick={() => { setMobile(!mobile); setOpen(null) }}
              className="lg:hidden p-3 text-neutral-700 hover:text-[#ef4d23] transition-colors cursor-pointer rounded-full hover:bg-neutral-50"
            >
              <Svg type={mobile ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Width Mega-Menu Navbar shown as soon as user scrolls down (scrollY > 40) */}
      <header
        className={`tfnav-header scrolled ${
          scrolled ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          transform: scrolled ? 'translateY(0)' : 'translateY(-100%)',
          transition: 'transform 0.35s ease, opacity 0.35s ease, box-shadow 0.2s ease',
        }}
        aria-hidden={!scrolled}
        onMouseLeave={() => setOpen(null)}
      >
        <div className="tfnav-bar">
          <a className="tfnav-logo" href="/" aria-label="Shaasya Swornam home" onClick={(e) => handleLink(e, '/')}>
            <img src="/logo.png" alt="Shaasya Swornam" />
          </a>
          <nav className="tfnav-desktop" aria-label="Primary navigation">
            {navItems.map(([name, key, path]) => (
              <div className={`tfnav-navitem ${open === key && key ? 'active' : ''}`} key={name} onMouseEnter={() => setOpen(key)}>
                {key ? (
                  <button type="button" aria-expanded={open === key} aria-controls="tfnav-mega-menu" onClick={() => handleLink({ preventDefault() {} }, path)}>
                    {name}<Svg type="down" size={14} />
                  </button>
                ) : (
                  <a href={path} onClick={(e) => handleLink(e, path)}>{name}</a>
                )}
                {open === key && key && <span className="tfnav-pointer" />}
              </div>
            ))}
          </nav>
          <div className="tfnav-actions">
            <a className="tfnav-icon-button tfnav-store" href="/store" onClick={(e) => handleLink(e, '/store')} aria-label="Store">
              <Svg type="cart" size={23} />
            </a>
            <button className="tfnav-icon-button tfnav-theme" type="button" aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'} aria-pressed={dark} onClick={() => setDark(!dark)}>
              <Svg type="moon" size={22} />
            </button>
            <a className="tfnav-contact-button" href="/contact" onClick={(e) => handleLink(e, '/contact')}>
              <span>Contact us</span><span className="tfnav-contact-arrow"><Svg type="right" size={16} /></span>
            </a>
            <button className="tfnav-mobile-trigger" type="button" aria-label={mobile ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobile} aria-controls="tfnav-mobile-menu" onClick={() => { setMobile(!mobile); setOpen(null) }}>
              <Svg type={mobile ? 'close' : 'menu'} size={24} />
            </button>
          </div>
        </div>

        {open && scrolled && (
          <div className="tfnav-mega" id="tfnav-mega-menu">
            <MegaMenu menu={open} selected={selected} setSelected={setSelected} onNavigate={handleLink} />
          </div>
        )}
      </header>

      {/* Mobile Drawer shared by both states */}
      {mobile && (
        <div
          className="tfnav-mobile-menu fixed left-3 right-3"
          style={{ top: '84px', zIndex: 110 }}
          id="tfnav-mobile-menu"
        >
          <a href="/" onClick={(e) => handleLink(e, '/')}>Home</a>
          {navItems.map(([name, key, path]) => (
            <div key={name}>
              {key ? (
                <>
                  <button type="button" onClick={() => setOpen(open === key ? null : key)} aria-expanded={open === key}>
                    {name}<Svg type="down" size={15} />
                  </button>
                  {open === key && (
                    <div className="tfnav-mobile-submenu">
                      {(key === 'about'
                        ? aboutGroups.flatMap((group) => group[1])
                        : key === 'ecosystem'
                        ? ecosystem
                        : key === 'contact'
                        ? contacts
                        : categories.map((category) => [category.name, category.desc, `/products?crop=${category.id}`])
                      ).map(([item, , destination]) => (
                        <a key={item} href={destination} onClick={(e) => handleLink(e, destination)}>{item}</a>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <a href={path} onClick={(e) => handleLink(e, path)}>{name}</a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
