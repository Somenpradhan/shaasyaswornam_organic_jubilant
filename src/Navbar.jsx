import React, { useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#top', active: true },
  { label: 'Our Story', href: '#our-story-section' },
  { label: 'About Us', href: '#about-section' },
]

const pagesMenu = [
  { label: 'Our Story', href: '#our-story-section' },
  { label: 'Products', href: '#products-section' },
  { label: 'Gallery', href: '#gallery-section' },
  { label: 'Services', href: '#services-section' },
  { label: 'Expert Farmers', href: '#impact-section' },
  { label: 'Latest News & Blog', href: 'https://www.tfarms.in/blog', external: true },
  { label: 'Careers', href: 'https://www.tfarms.in/careers', external: true },
  { label: 'Contact Us', href: '#contact-section' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pagesOpen, setPagesOpen] = useState(false)

  const handleAnchor = (event, href, external) => {
    if (external) return
    event.preventDefault()
    setMobileOpen(false)
    setPagesOpen(false)
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full flex flex-col items-center transition-all duration-500 pointer-events-none font-inter pt-4 sm:pt-6 px-3 sm:px-4">
      <div className="relative flex items-center justify-between transition-all duration-500 pointer-events-auto bg-white border border-neutral-200 rounded-full shadow-sm pl-4 pr-2 py-2 w-full max-w-[760px]">
        <a
          className="flex items-center shrink-0 cursor-pointer group relative"
          href="#top"
          onClick={(e) => handleAnchor(e, '#top')}
        >
          <div className="relative" style={{ height: '44px', width: '147px' }}>
            <img
              alt="TFarms Logo"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
              style={{ position: 'absolute', height: '100%', width: '100%', left: 0, top: 0, right: 0, bottom: 0, color: 'transparent' }}
              src="https://www.tfarms.in/logo.png"
            />
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 h-full transition-all duration-300">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleAnchor(e, item.href)}
              className="text-[14px] font-medium text-neutral-700 hover:text-[#ef4d23] flex items-center gap-1 cursor-pointer py-1 transition-colors"
            >
              {item.label}
              {item.active && <span className="w-[2.5px] h-[2.5px] bg-black rounded-full inline-block ml-0.5" />}
            </a>
          ))}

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
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-3.5 w-3.5" aria-hidden="true">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div className={`absolute top-[80%] left-1/2 -translate-x-1/2 mt-2 w-44 bg-white border border-neutral-200 rounded-2xl shadow-xl py-2 z-50 ${pagesOpen ? 'block' : 'hidden group-hover:block'}`}>
              {pagesMenu.map((item) => (
                <a
                  key={item.label}
                  className="block px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-[#ef4d23] transition-colors"
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  onClick={(e) => handleAnchor(e, item.href, item.external)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3.5">
          <a
            className="group relative inline-flex items-center gap-2 text-white rounded-full transition-all cursor-pointer overflow-hidden whitespace-nowrap bg-brand-green-pill hover:bg-brand-green-pill-hover pl-4 pr-1.5 py-1.5 sm:pl-5 sm:pr-2 sm:py-2 text-xs font-semibold shadow-sm"
            href="#contact-section"
            onClick={(e) => handleAnchor(e, '#contact-section')}
          >
            <span className="hidden sm:inline">Contact us</span>
            <span className="inline sm:hidden">Contact</span>
            <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-3.5 w-3.5 sm:h-4 sm:w-4 text-white transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </div>
          </a>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu-panel"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-3 text-neutral-700 dark:text-neutral-300 hover:text-[#ef4d23] transition-colors cursor-pointer rounded-full hover:bg-neutral-50 dark:hover:bg-zinc-800"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-6 w-6" aria-hidden="true">
              {mobileOpen ? (
                <>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </>
              ) : (
                <>
                  <path d="M4 5h16" />
                  <path d="M4 12h16" />
                  <path d="M4 19h16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu-panel"
          className="lg:hidden pointer-events-auto mt-2 w-full max-w-[760px] bg-white border border-neutral-200 rounded-3xl shadow-xl p-4 grid grid-cols-2 gap-1.5"
        >
          {[{ label: 'Home', href: '#top' }, ...pagesMenu].map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              onClick={(e) => handleAnchor(e, item.href, item.external)}
              className="px-3.5 py-2.5 rounded-xl text-sm font-semibold text-neutral-700 hover:bg-neutral-50 hover:text-[#ef4d23] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}
