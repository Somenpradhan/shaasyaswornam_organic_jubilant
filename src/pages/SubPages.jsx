import React, { useState } from 'react'
import { allProducts, divisions } from '../data/catalog.js'
import ImpactSection from '../ImpactSection.jsx'
import ContactSection from '../ContactSection.jsx'

function PageHero({ eyebrow, title, subtitle, ctaLabel = 'Request a Sample', ctaHref = '/contact', onNavigate }) {
  return (
    <section
      className="relative overflow-hidden text-white px-6"
      style={{
        background: 'linear-gradient(135deg, #02130a 0%, #062515 55%, #03170d 100%)',
        paddingTop: 'clamp(124px, 8.5vw, 150px)',
        paddingBottom: '76px',
      }}
    >
      <div className="mx-auto max-w-7xl relative z-10">
        <span
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-[0.2em] mb-5"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.35)',
            border: '1px solid rgba(167, 243, 208, 0.3)',
            color: '#a7f3d0',
          }}
        >
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#D4A017' }} />
          {eyebrow}
        </span>
        <h1
          className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight max-w-4xl leading-tight mb-5 text-white"
          style={{ fontFamily: 'var(--font-kanit), sans-serif', color: '#ffffff' }}
        >
          {title}
        </h1>
        <p className="text-base sm:text-lg max-w-2xl leading-relaxed font-medium mb-8" style={{ color: '#e2efe6' }}>
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href={ctaHref}
            onClick={(e) => onNavigate(e, ctaHref)}
            className="inline-flex items-center gap-2 text-white rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-all shadow-lg"
            style={{ backgroundColor: '#166e14', color: '#ffffff' }}
          >
            {ctaLabel}
          </a>
          <a
            href="/"
            onClick={(e) => onNavigate(e, '/')}
            className="inline-flex items-center gap-2 text-white rounded-full px-7 py-3.5 text-xs font-bold uppercase tracking-wider transition-all"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.32)',
              border: '1px solid rgba(255, 255, 255, 0.32)',
              color: '#ffffff',
            }}
          >
            Back to Home
          </a>
        </div>
      </div>
    </section>
  )
}

function MissionVisionPage() {
  const principles = [
    {
      title: 'Our Mission',
      icon: 'target',
      text: 'To revolutionize farming practices by integrating state-of-the-art soil-less hydroponic systems, ensuring high nutrient value and resource protection.',
    },
    {
      title: 'Our Vision',
      icon: 'eye',
      text: 'To build a carbon-neutral agritech future where fresh, pesticide-free vegetables and fruits are accessible in every city year-round.',
    },
  ]

  return (
    <main
      className="mission-vision-page min-h-screen px-4 sm:px-6 pb-16"
      style={{
        paddingTop: 'clamp(112px, 9vw, 150px)',
        background: 'linear-gradient(180deg, #f4f6f4 0%, #f8faf8 100%)',
      }}
    >
      <section className="mx-auto max-w-5xl text-center">
        <h1
          className="text-[clamp(2.25rem,5vw,4.25rem)] font-black uppercase leading-none tracking-[-0.055em]"
          style={{ color: '#111827', fontFamily: 'Kanit, sans-serif' }}
        >
          <span style={{ color: '#111827' }}>Mission</span>
          <span style={{ color: '#111827' }}> &amp; </span>
          <span style={{ color: '#78a96e' }}>Vision</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg font-medium text-slate-500">
          Discover our core purpose, corporate values, and global food secure objectives.
        </p>
        <div className="mt-10 h-px w-full bg-slate-300/70" />
      </section>

      <section className="mx-auto mt-8 max-w-[965px] space-y-7">
        {principles.map((principle) => (
          <article
            key={principle.title}
            className="mission-vision-card flex flex-col items-center gap-7 rounded-[42px] border border-slate-200 bg-white px-7 py-9 text-center sm:flex-row sm:px-10 sm:py-10 sm:text-left"
            style={{ boxShadow: '0 28px 38px rgba(15, 23, 42, 0.12), 0 8px 15px rgba(15, 23, 42, 0.08)' }}
          >
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl"
              style={{ background: 'linear-gradient(135deg, #f3f7f2 0%, #dfeadc 100%)' }}
              aria-hidden="true"
            >
              {principle.icon === 'target' ? (
                <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
                  <circle cx="27" cy="27" r="18" stroke="#43b05c" strokeWidth="4" />
                  <circle cx="27" cy="27" r="10" stroke="#43b05c" strokeWidth="4" />
                  <circle cx="27" cy="27" r="3" fill="#43b05c" />
                </svg>
              ) : (
                <svg width="54" height="54" viewBox="0 0 54 54" fill="none">
                  <path d="M7 27s7.5-12 20-12 20 12 20 12-7.5 12-20 12S7 27 7 27Z" stroke="#43b05c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="27" cy="27" r="5" stroke="#43b05c" strokeWidth="4" />
                </svg>
              )}
            </div>
            <div className="text-left">
              <h2
                className="text-2xl sm:text-3xl font-black uppercase tracking-tight"
                style={{ color: '#111827', fontFamily: 'Kanit, sans-serif', textShadow: '1px 1px 0 #111827' }}
              >
                {principle.title}
              </h2>
              <p className="mt-5 text-base sm:text-lg font-bold leading-relaxed text-slate-800">
                {principle.text}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

function QualityBanner() {
  const cards = [
    ['FSSAI Compliant', 'Food safety aligned processing standards'],
    ['Organic Sourcing', 'Pesticide-free tribal farm contracts'],
    ['Single-Origin Koraput', 'Highland tribal farm heritage (900m+ ASL)'],
    ['HPLC Lab Tested', 'Curcumin, heavy metals & residue verified'],
  ]
  return (
    <section className="relative z-10 py-14 px-6 bg-white border-y border-zinc-200/60">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 text-[10px] font-black uppercase tracking-[0.2em] mb-4">
            Quality &amp; Transparency
          </span>
          <h2 className="text-3xl md:text-4xl font-black text-zinc-900 tracking-tight">
            Trusted by Export Buyers Worldwide
          </h2>
          <p className="text-zinc-700 mt-3 font-medium max-w-2xl mx-auto">
            Quality checks aligned with food safety standards, with farm-to-gate traceability for every batch.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {cards.map(([title, desc]) => (
            <div key={title} className="flex flex-col items-center text-center p-6 rounded-3xl bg-zinc-50 border border-zinc-200/60 shadow-sm">
              <div className="h-12 w-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-black text-xs mb-4">
                ✓
              </div>
              <h3 className="text-sm font-bold text-zinc-900 mb-1">{title}</h3>
              <p className="text-xs text-zinc-600 font-medium">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CompanyOverviewPage({ onNavigate }) {
  const milestones = [
    [
      '2019 Sowing',
      'Founded with the mission to optimize farm outputs in regional zones, starting with Turmeric crop trials.',
      <path key="m" d="M12 13v8M12 3v3M18.172 6a2 2 0 0 1 1.414.586l2.06 2.06a1.207 1.207 0 0 1 0 1.708l-2.06 2.06a2 2 0 0 1-1.414.586H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1z" />,
    ],
    [
      'CEA Expansion',
      'Constructed our first 15-acre precision hydroponic greenhouse, producing pesticide-free exotic vegetables.',
      <><path key="f1" d="M12 16h.01M16 16h.01M8 16h.01" /><path key="f2" d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z" /></>,
    ],
    [
      'Farmer Network',
      'Sourced and scaled a community of 1,200+ partner growers across open farming contract programs.',
      <><path key="s1" d="M14 9.536V7a4 4 0 0 1 4-4h1.5a.5.5 0 0 1 .5.5V5a4 4 0 0 1-4 4 4 4 0 0 0-4 4c0 2 1 3 1 5a5 5 0 0 1-1 3" /><path key="s2" d="M4 9a5 5 0 0 1 8 4 5 5 0 0 1-8-4" /><path key="s3" d="M5 21h14" /></>,
    ],
    [
      'Compound Refining',
      'Launched B2B industrial extraction labs producing standardized Curcumin and active phyto-compounds.',
      <><path key="l1" d="M10 18v-7M14 18v-7M18 18v-7M6 18v-7M3 22h18" /><path key="l2" d="M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z" /></>,
    ],
  ]

  return (
    <div className="relative min-h-screen bg-background pb-14">
      <PageHero
        eyebrow="Corporate Structure"
        title="Company Overview"
        subtitle="Our history, vision, and operational scale. Leading the transition to tech-integrated climate-smart cultivation."
        ctaLabel="Get in Touch"
        ctaHref="/contact"
        onNavigate={onNavigate}
      />
      <div className="mx-auto max-w-4xl px-6 relative z-10 py-14">
        <div className="bg-white border border-zinc-200 rounded-[3rem] p-8 sm:p-10 shadow-xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-black text-zinc-900 leading-tight uppercase">
              An Integrated Agribusiness Leader
            </h2>
            <p className="text-sm leading-relaxed font-medium" style={{ color: '#27352c' }}>
              Shaasya Swornam represents a diversified agritech enterprise, structuring operations under specialized divisions that span agricultural R&amp;D, closed-loop hydroponics, spice processing, and standardized compound extraction.
            </p>
            <p className="text-sm leading-relaxed font-medium" style={{ color: '#27352c' }}>
              By controlling every node of the value chain from seed selection to active compound solvent extraction (such as standardized Curcumin and Oleoresin), we ensure complete transparency, superior quality standards, and certified ethical practices across all domestic and export channels.
            </p>
          </div>

          <div className="space-y-6 pt-8 border-t border-zinc-200">
            <h3 className="text-lg font-black uppercase tracking-tight text-zinc-950">
              Our Journey &amp; Milestones
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {milestones.map(([title, body, icon]) => (
                <div
                  key={title}
                  className="p-6 rounded-2xl border border-zinc-200 transition-all flex gap-4"
                  style={{ backgroundColor: '#eef3ef' }}
                >
                  <div className="h-10 w-10 shrink-0 rounded-xl flex items-center justify-center" style={{ backgroundColor: '#0f5132', color: '#ffffff' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                      {icon}
                    </svg>
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-zinc-950">{title}</h4>
                    <p className="text-xs leading-relaxed font-medium" style={{ color: '#2b3b31' }}>{body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="p-8 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-6"
            style={{ background: 'linear-gradient(135deg, #062816 0%, #0d4426 100%)', color: '#ffffff' }}
          >
            <div className="space-y-1">
              <h4 className="text-base font-bold text-white">Interested in Partnering?</h4>
              <p className="text-xs font-medium" style={{ color: '#d4e6da' }}>Explore wholesale distribution options or join our contract network.</p>
            </div>
            <a
              href="/contact"
              onClick={(e) => onNavigate(e, '/contact')}
              className="h-12 px-6 rounded-full text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 shadow-md"
              style={{ backgroundColor: '#1d7f1b', color: '#ffffff' }}
            >
              Get in Touch
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function LeadershipTeamPage({ onNavigate }) {
  const leaders = [
    {
      name: 'Biswajit Matia',
      role: 'Director',
      image: '/biswajit-matia.png',
      quote:
        '"Building disciplined operations and sustainable growth across the organisation."',
      story:
        'Biswajit Matia provides strategic direction for the team, bringing operational focus and a strong commitment to building reliable agribusiness partnerships.',
      vision:
        'To strengthen sustainable agriculture through accountable leadership and measurable execution.',
      experience:
        'Business operations, organisational leadership and agriculture-focused project delivery.',
    },
    {
      name: 'Soumya Ranjan Choudhury',
      role: 'Director',
      image: '/soumya-ranjan-choudhury.png',
      quote:
        '"Turning farmer-first strategies into resilient and scalable agricultural systems."',
      story:
        'Soumya Ranjan Choudhury leads with a clear focus on responsible growth, community partnerships and the long-term future of sustainable farming.',
      vision:
        'To create transparent farm-to-market systems that deliver value for producers and buyers.',
      experience:
        'Strategic planning, stakeholder coordination and agricultural value-chain development.',
    },
  ]

  return (
    <div
      className="relative min-h-screen pb-14 bg-gradient-to-b from-zinc-50 via-white to-zinc-50 overflow-x-clip"
      style={{ paddingTop: 'clamp(112px, 8vw, 138px)' }}
    >
      {/* Subtle botanical SVG line-art background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-[1] opacity-[0.06] select-none">
        <svg className="absolute top-10 left-[-10%] w-[50%] max-w-[600px] h-auto text-zinc-900" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 250 C120 220, 200 320, 300 240 C380 180, 420 300, 480 270" stroke="currentColor" strokeWidth="1" strokeDasharray="5 5" />
          <path d="M30 200 C100 170, 180 270, 280 190 C360 130, 400 250, 460 220" stroke="currentColor" strokeWidth="1" />
          <path d="M70 300 C140 270, 220 370, 320 290 C400 230, 440 350, 500 320" stroke="currentColor" strokeWidth="1" />
          <path d="M10 150 C80 120, 160 220, 260 140 C340 80, 380 200, 440 170" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
        </svg>
        <svg className="absolute top-[40%] right-[-5%] w-[35%] max-w-[400px] h-auto text-zinc-900 animate-float" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M80 60 C50 60, 40 90, 50 120 C60 150, 90 160, 120 150 C150 140, 160 110, 150 80 C140 50, 110 60, 80 60 Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M50 100 C30 90, 20 110, 15 130 C10 140, 25 150, 40 135" stroke="currentColor" strokeWidth="1" />
          <path d="M140 90 C160 80, 180 95, 190 115 C195 125, 185 135, 160 120" stroke="currentColor" strokeWidth="1" />
          <path d="M100 150 C110 170, 125 185, 140 190 C150 192, 155 180, 130 165" stroke="currentColor" strokeWidth="1" />
        </svg>
        <svg className="absolute bottom-[20%] left-[-2%] w-[30%] max-w-[350px] h-auto text-zinc-900 animate-float-delayed" viewBox="0 0 200 300" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ transform: 'rotate(25deg)' }}>
          <path d="M100 270 C100 200, 100 100, 100 30" stroke="currentColor" strokeWidth="1.5" />
          <path d="M100 30 C50 60, 20 110, 30 180 C40 230, 80 260, 100 270" stroke="currentColor" strokeWidth="1.2" />
          <path d="M100 30 C150 60, 180 110, 170 180 C160 230, 120 260, 100 270" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <svg className="absolute bottom-5 right-[5%] w-[40%] max-w-[500px] h-auto text-zinc-900" viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="150" cy="150" r="140" stroke="currentColor" strokeWidth="0.8" strokeDasharray="4 6" />
          <circle cx="150" cy="150" r="100" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="150" cy="150" r="60" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" />
          <circle cx="150" cy="150" r="30" stroke="currentColor" strokeWidth="0.8" />
        </svg>
      </div>

      {/* Ambient blurred glows */}
      <div className="absolute inset-0 pointer-events-none opacity-30 overflow-hidden z-[0]">
        <div className="absolute top-1/6 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 left-1/5 w-[450px] h-[450px] bg-amber-500/15 rounded-full blur-[140px] animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[160px] animate-pulse-slow" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 shadow-sm mb-6">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Corporate Governance &amp; Structure
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight leading-[0.95]">
            <span className="block text-zinc-900">Leadership</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-emerald-500 to-amber-500">
              Architecture
            </span>
          </h1>
          <p className="mt-8 text-base sm:text-lg text-zinc-600 font-medium leading-relaxed max-w-3xl mx-auto">
            Directing high-altitude precision agriculture, automated hydroponic polyhouses, and ethical contract farming across Odisha’s highland valleys.
          </p>
          <div className="mt-10 flex flex-col items-center">
            <span className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-3">Scroll to explore</span>
            <span className="w-6 h-6 rounded-full border border-zinc-300 flex items-center justify-center" aria-hidden="true">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            </span>
          </div>
        </div>

        <section aria-labelledby="team-members-heading" className="pt-4">
          <h2
            id="team-members-heading"
            className="text-center text-5xl sm:text-6xl font-black tracking-tight text-zinc-900 mb-16"
          >
            Team Members
          </h2>

        <div className="w-full max-w-6xl mx-auto px-4 md:px-8 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
            {leaders.map((leader) => (
              <div key={leader.name} className="h-full">
                <div className="relative group overflow-hidden rounded-3xl bg-white/95 border border-zinc-200 shadow-xl p-6 sm:p-8 flex flex-col h-full">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-8">
                    <div className="relative w-48 h-48 shrink-0 rounded-2xl overflow-hidden border-4 border-emerald-50 shadow-inner bg-zinc-100">
                      <img
                        alt={leader.name}
                        className="object-cover transition-transform duration-700 group-hover:scale-105 w-full h-full"
                        src={leader.image}
                      />
                    </div>
                    <div className="text-center sm:text-left pt-2 sm:pt-5">
                      <h3 className="text-2xl sm:text-3xl font-black mb-4" style={{ color: '#49b932' }}>{leader.name}</h3>
                      <div className="inline-flex items-center px-4 py-2 rounded-full bg-emerald-100/70 text-slate-700 text-sm font-bold tracking-wide uppercase">
                        {leader.role}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5 text-sm sm:text-base text-zinc-700 flex-1">
                    <p className="font-medium text-zinc-900 italic border-l-2 border-emerald-500 pl-4">
                      {leader.quote}
                    </p>
                    <div>
                      <strong className="block text-zinc-900 uppercase text-xs tracking-wider mb-1 opacity-75">Story</strong>
                      <p>{leader.story}</p>
                    </div>
                    <div>
                      <strong className="block text-zinc-900 uppercase text-xs tracking-wider mb-1 opacity-75">Vision</strong>
                      <p>{leader.vision}</p>
                    </div>
                    <div>
                      <strong className="block text-zinc-900 uppercase text-xs tracking-wider mb-1 opacity-75">Experience</strong>
                      <p>{leader.experience}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        </section>

        <div className="mt-8 text-center max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-4">Join the mission</p>
          <a
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white text-sm font-bold uppercase tracking-wider transition-all shadow-lg"
            style={{ backgroundColor: '#166e14' }}
            href="/careers"
            onClick={(e) => onNavigate(e, '/careers')}
          >
            View Open Roles
          </a>
        </div>
      </div>
    </div>
  )
}

function ProductsCatalogPage({ search, onNavigate }) {
  const params = new URLSearchParams(search)
  const initialCrop = params.get('crop') || 'all'
  const [filter, setFilter] = useState(initialCrop)

  const tabs = [
    ['all', 'All Products'],
    ['commercial', 'Commercial Products'],
    ['advanced', 'Advanced Herbal Extracts'],
    ['exotic-solution', 'Exotic Vegetables'],
  ]

  const filtered = filter === 'all' ? allProducts : allProducts.filter((p) => p.category === filter)

  return (
    <div>
      <PageHero
        eyebrow="B2B Product Catalog"
        title="Find the Right Ingredient for Your Business"
        subtitle="Standardized Koraput curcumin extracts, oleoresins, essential oils, whole spices, and pesticide-free CEA greens."
        ctaLabel="Request B2B Quote"
        ctaHref="/contact"
        onNavigate={onNavigate}
      />
      <section className="py-14 px-6 bg-zinc-50">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap gap-3 mb-10">
            {tabs.map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setFilter(id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === id
                    ? 'bg-[#0F5132] text-white shadow-md'
                    : 'bg-white text-zinc-800 border border-zinc-200 hover:border-emerald-400'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((product) => (
              <a
                key={product.slug}
                href={`/products/${product.slug}`}
                onClick={(e) => onNavigate(e, `/products/${product.slug}`)}
                className="group bg-white rounded-3xl border border-zinc-200 p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-20 h-20 rounded-2xl bg-zinc-50 border border-zinc-100 overflow-hidden shrink-0">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700">
                      {product.categoryLabel}
                    </span>
                    <h2 className="text-lg font-bold text-zinc-900 leading-snug mt-1 group-hover:text-emerald-800">
                      {product.name}
                    </h2>
                    <p className="text-xs font-semibold text-amber-700 mt-1">{product.spec}</p>
                  </div>
                </div>
                <p className="text-sm text-zinc-700 leading-relaxed mb-5 flex-1">{product.desc}</p>
                <span className="text-xs font-bold text-[#0F5132] uppercase tracking-wider">
                  View Specifications →
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  )
}

function ProductDetailPage({ slug, onNavigate }) {
  const product = allProducts.find((p) => p.slug === slug) || allProducts[0]
  return (
    <div>
      <PageHero
        eyebrow={product.categoryLabel}
        title={product.name}
        subtitle={product.desc}
        ctaLabel="Request Sample & COA"
        ctaHref="/contact"
        onNavigate={onNavigate}
      />
      <section className="py-14 px-6 bg-white">
        <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-[2.5rem] bg-zinc-50 border border-zinc-200 p-8 flex items-center justify-center">
            <img src={product.image} alt={product.name} className="w-full max-w-md h-80 object-contain rounded-2xl" />
          </div>
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-black uppercase tracking-widest mb-4">
              {product.spec}
            </span>
            <h2 className="text-3xl font-black text-zinc-900 mb-4">Technical Specifications</h2>
            <p className="text-zinc-700 mb-6 leading-relaxed">{product.desc}</p>
            <ul className="space-y-3 mb-8">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-start gap-3 text-sm font-semibold text-zinc-800 bg-zinc-50 rounded-2xl p-4 border border-zinc-200">
                  <span className="text-emerald-700 font-black">✓</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4">
              <a
                href="/contact"
                onClick={(e) => onNavigate(e, '/contact')}
                className="bg-[#0F5132] hover:bg-[#0a3822] text-white rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
              >
                Request Export Quote
              </a>
              <a
                href="/products"
                onClick={(e) => onNavigate(e, '/products')}
                className="bg-zinc-100 hover:bg-zinc-200 text-zinc-900 rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-wider"
              >
                All Products
              </a>
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </div>
  )
}

export default function SubPages({ pathname, search, onNavigate }) {
  if (pathname === '/mission-vision') {
    return <MissionVisionPage />
  }
  if (pathname === '/company-overview') {
    return <CompanyOverviewPage onNavigate={onNavigate} />
  }
  if (pathname === '/leadership-team') {
    return <LeadershipTeamPage onNavigate={onNavigate} />
  }
  if (pathname === '/products') {
    return <ProductsCatalogPage search={search} onNavigate={onNavigate} />
  }
  if (pathname.startsWith('/products/')) {
    const slug = pathname.replace('/products/', '')
    return <ProductDetailPage slug={slug} onNavigate={onNavigate} />
  }

  const division = divisions.find((d) => `/${d.slug}` === pathname)
  if (division) {
    return (
      <div>
        <PageHero
          eyebrow={division.tag}
          title={division.title}
          subtitle={division.summary}
          onNavigate={onNavigate}
        />
        <section className="py-14 px-6 bg-white">
          <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
            {division.metrics.map((m) => (
              <div key={m} className="p-8 rounded-3xl bg-zinc-50 border border-zinc-200 text-center">
                <p className="text-2xl font-black text-[#0F5132]">{m}</p>
              </div>
            ))}
          </div>
        </section>
        <ImpactSection />
        <ContactSection />
      </div>
    )
  }

  if (pathname === '/ecosystem') {
    return (
      <div>
        <PageHero
          eyebrow="Our Ecosystem"
          title="Integrated Agribusiness Ecosystem"
          subtitle="Controlling every node from R&D and precision hydroponics to industrial processing, compound extraction, and global trade."
          onNavigate={onNavigate}
        />
        <section className="py-14 px-6 bg-zinc-50">
          <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((div) => (
              <a
                key={div.slug}
                href={`/${div.slug}`}
                onClick={(e) => onNavigate(e, `/${div.slug}`)}
                className="bg-white rounded-3xl p-7 border border-zinc-200 shadow-sm hover:shadow-xl transition-all"
              >
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700">{div.tag}</span>
                <h2 className="text-xl font-black text-zinc-900 mt-2 mb-3">{div.title}</h2>
                <p className="text-sm text-zinc-700 leading-relaxed mb-4">{div.summary}</p>
                <span className="text-xs font-bold text-[#0F5132]">Explore Division →</span>
              </a>
            ))}
          </div>
        </section>
        <ImpactSection />
        <QualityBanner />
        <ContactSection />
      </div>
    )
  }

  if (pathname === '/contact') {
    return (
      <div>
        <PageHero
          eyebrow="Connect With Us"
          title="Let's Grow Together"
          subtitle="Request samples, HPLC lab reports, or bulk export quotes directly from our team in Bhubaneswar."
          ctaLabel="View Product Catalog"
          ctaHref="/products"
          onNavigate={onNavigate}
        />
        <ContactSection />
      </div>
    )
  }

  const pageMeta = {
    '/about': {
      eyebrow: 'About Us',
      title: 'Export-Ready Koraput Turmeric, Built on Tribal Partnerships',
      subtitle: 'Integrated herbal extraction and phyto-ingredient sourcing connecting 1,200+ tribal growers in Odisha with global B2B industries.',
      cards: [
        ['1 Ton/Day', 'Live Commercial Processing Plant'],
        ['4 Ton/Day', 'Solvent Extraction Expansion'],
        ['600+ Acres', 'Traceable Tribal Farm Network'],
      ],
    },
    '/leadership-team': {
      eyebrow: 'Leadership Team',
      title: 'Leadership Architecture',
      subtitle: 'Led by agricultural technologists, extraction specialists, and rural supply-chain builders headquartered in Bhubaneswar, Odisha.',
      cards: [
        ['Swadhin Nayak', 'Founder & CEO — Strategy & B2B Export Scale'],
        ['Goutam Patro', 'Co-Founder — Tribal Procurement & FPC Operations'],
        ['QA & Extraction Lab', 'HPLC Standardization & Compliance Team'],
      ],
    },
    '/mission-vision': {
      eyebrow: 'Mission & Vision',
      title: 'Science-Backed Botanicals with Ethical Rural Impact',
      subtitle: 'Elevating indigenous Indian botanicals into globally trusted, lab-verified phyto-ingredients while securing guaranteed farmer livelihoods.',
      cards: [
        ['Traceability', '100% farm-to-gate batch tracking'],
        ['Sustainability', '90% water savings via closed-loop hydroponics'],
        ['Fair Buy-Back', 'Guaranteed procurement contracts for 1,200+ families'],
      ],
    },
    '/our-story': {
      eyebrow: 'From Seed to Science',
      title: 'Rooted in Koraput. Empowering Tribal Farmers.',
      subtitle: 'How high-altitude mineral-rich Koraput turmeric (5.5%–7.5%+ curcumin) travels from tribal farms to standardized pharmaceutical extracts.',
      cards: [
        ['Stage 01', 'Cultivation & Tribal Buy-Back Sourcing in Koraput'],
        ['Stage 02', 'Hygienic Steam Boiling, Solar Polishing & Cold Milling'],
        ['Stage 03', 'Standardized 95% Curcumin, Oleoresin & Turmerone Oil'],
      ],
    },
    '/services': {
      eyebrow: 'Our Business Divisions',
      title: 'Pioneering the Future of Agriculture',
      subtitle: 'End-to-end capabilities across contract farming, botanical extraction, industrial spice processing, and hydroponic CEA.',
      cards: [
        ['Agro Farming', '600+ acres ethical contract farming network'],
        ['Herbal Extraction', 'Curcumin 95%, Oleoresin & Essential Oils'],
        ['Hydroponics & CEA', 'Automated pesticide-free exotic greens'],
      ],
    },
    '/manufacturing': {
      eyebrow: 'Our Technology Backbone',
      title: 'Sustainable Sourcing & Botanical Manufacturing',
      subtitle: 'Hygienic processing, solvent extraction, cold milling, and HPLC batch verification at industrial scale.',
      cards: [
        ['100% Pesticide Free', 'Biological insect shields and cleanrooms'],
        ['Hydroponic Node Array', 'Up to 90% water savings via mineral recycling'],
        ['HPLC & GC-MS Lab', 'Every batch tested for potency & heavy metals'],
      ],
    },
    '/farmer-network': {
      eyebrow: 'Farmer Network',
      title: '1,200+ Tribal & Smallholder Farmers',
      subtitle: 'Ethical buy-back contracts, agronomy support, and transparent digital procurement across Koraput and Kandhamal.',
      cards: [
        ['1,200+ Families', 'Direct contract farming partnerships'],
        ['Multi-State Scale', 'Expanding sustainable sourcing clusters'],
        ['Guaranteed Offtake', 'Fair farm-gate pricing with zero middlemen'],
      ],
    },
    '/sustainability': {
      eyebrow: 'Sustainability Index',
      title: 'Carbon-Neutral Farming & Ecological Stewardship',
      subtitle: 'Water-efficient NFT hydroponics, zero synthetic pesticides, solar-assisted processing, and resilient tribal livelihoods.',
      cards: [
        ['30% Less Water', 'In open-field precision irrigation'],
        ['90% Water Saved', 'In closed-loop CEA hydroponic chambers'],
        ['25% Higher Yield', 'Guided by multispectral drone telemetry'],
      ],
    },
    '/gallery': {
      eyebrow: 'Gallery & Produce',
      title: 'Farms, Greenhouses & Exotic Greens',
      subtitle: 'Explore our Koraput turmeric harvests, processing facilities, and automated NFT hydroponic produce.',
      cards: [
        ['Turmeric Processing', 'High-pressure washing, solar polishing & cold milling'],
        ['CEA Greenhouses', 'Lollo Bionda, Romaine, Italian Basil, Mint, Thyme'],
        ['Extraction Lab', 'Standardized Curcumin 95% & Turmerone Oil'],
      ],
    },
    '/awards-recognition': {
      eyebrow: 'Recognition',
      title: 'Awards & Industry Recognition',
      subtitle: 'Recognized for integrating tribal farmer empowerment with deep-tech agronomy and export-grade botanical extraction.',
      cards: [
        ['Export Ready', 'FSSAI aligned & HPLC batch verified'],
        ['Agritech Pioneer', 'Drone scouting & IoT hydroponic telemetry'],
        ['Social Impact', '1,200+ tribal farming households supported'],
      ],
    },
    '/partnerships': {
      eyebrow: 'B2B Partnerships',
      title: 'Corporate & Industrial Partnerships',
      subtitle: 'Reliable bulk supply, custom curcuminoid specifications, private-label ingredients, and multi-year contract sourcing.',
      cards: [
        ['Custom Assays', 'Tailored oleoresin & curcuminoid specs'],
        ['Export Docs', 'COA, MSDS, Phytosanitary & origin traceability'],
        ['Flexible Packing', '25kg bags, HDPE drums & bulk containers'],
      ],
    },
    '/revenue-growth': {
      eyebrow: 'Growth Profile',
      title: 'Revenue Profile & Industrial Growth',
      subtitle: 'Scaling from ₹20+ Crore existing annual revenue with a 4 Ton/Day integrated botanical extraction expansion.',
      cards: [
        ['₹20+ Crore', 'Existing Annual Revenue'],
        ['1 → 4 Ton/Day', '4x Processing & Extraction Expansion'],
        ['Global Reach', 'Serving food, pharma, wellness & cosmetic buyers'],
      ],
    },
    '/store': {
      eyebrow: 'Direct Ordering — Bhubaneswar',
      title: 'Fresh High-Curcumin Koraput Turmeric & Greens',
      subtitle: 'Affordable prices, convenient ordering, and pesticide-free quality available across Bhubaneswar.',
      cards: [
        ['Koraput Turmeric Powder', 'Cold-milled 5.5%–7.5% curcumin'],
        ['Fresh Exotic Greens', 'Hydroponic lettuce, basil, mint & spinach'],
        ['Direct Dispatch', 'Order via +91 9348354248 or inquiry form below'],
      ],
    },
    '/blog': {
      eyebrow: 'News & Editorial',
      title: 'Turmeric & Agritech Insights',
      subtitle: 'Updates on Koraput GI turmeric harvests, HPLC curcumin testing standards, and precision CEA agriculture.',
      cards: [
        ['Koraput Curcumin Edge', 'Why high-altitude soil yields 5.5%–7.5%+ curcumin'],
        ['Farm-to-Gate Traceability', 'How digital procurement ensures export compliance'],
        ['CEA Hydroponics', 'Growing pesticide-free Mediterranean greens year-round'],
      ],
    },
    '/careers': {
      eyebrow: 'Careers',
      title: 'Grow Your Career With Us',
      subtitle: 'Join our agronomy, botanical extraction, quality assurance, and B2B export teams in Bhubaneswar and Koraput.',
      cards: [
        ['Agronomy & CEA', 'Hydroponics engineers & field extension leads'],
        ['QA & Extraction Lab', 'HPLC chemists & food-safety specialists'],
        ['B2B Export Sales', 'Global nutraceutical & spice account managers'],
      ],
    },
    '/privacy-policy': {
      eyebrow: 'Legal',
      title: 'Privacy Policy',
      subtitle: 'We respect your privacy and use inquiry details solely to respond to B2B sample, specification, and sourcing requests.',
      cards: [
        ['Inquiry Data', 'Used strictly for quote & sample communication'],
        ['No Third-Party Sale', 'Contact information is never sold or rented'],
        ['Contact', 'Email shaasyaswornam@gmail.com for any data request'],
      ],
    },
    '/terms-of-service': {
      eyebrow: 'Legal',
      title: 'Terms of Service',
      subtitle: 'B2B supply terms, specification verification, and commercial documentation standards for domestic and export buyers.',
      cards: [
        ['Specifications', 'Confirmed per batch via Certificate of Analysis'],
        ['Shipping & Incoterms', 'FOB, CIF & domestic freight agreed per PO'],
        ['Support', 'Call +91 9348354248 for order assistance'],
      ],
    },
    '/terms-of-use': {
      eyebrow: 'Legal',
      title: 'Terms of Use',
      subtitle: 'Guidelines for accessing product specifications, technical sheets, and inquiry services on this website.',
      cards: [
        ['Content Accuracy', 'Product data reflects standard batch ranges'],
        ['B2B Quotes', 'Final pricing and MOQ confirmed via formal proforma'],
        ['Office', 'Shailashree Vihar, Bhubaneswar'],
      ],
    },
  }

  const meta = pageMeta[pathname] || {
    eyebrow: 'Shaasya Swornam',
    title: 'Integrated Botanical Ingredients & Smart Agriculture',
    subtitle: 'High-curcumin Koraput turmeric, botanical extracts, and pesticide-free hydroponic produce.',
    cards: [
      ['5.5%–7.5%+ Curcumin', 'HPLC batch verified'],
      ['1,200+ Farmers', 'Traceable Koraput network'],
      ['B2B Export Ready', 'Shailashree Vihar, Bhubaneswar'],
    ],
  }

  return (
    <div>
      <PageHero eyebrow={meta.eyebrow} title={meta.title} subtitle={meta.subtitle} onNavigate={onNavigate} />
      <section className="py-14 px-6" style={{ backgroundColor: '#f3f6f4' }}>
        <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-6">
          {meta.cards.map(([heading, body]) => (
            <div
              key={heading}
              className="p-8 rounded-3xl shadow-md"
              style={{ backgroundColor: '#072213', border: '1px solid rgba(167, 243, 208, 0.18)' }}
            >
              <h2 className="text-xl font-black mb-2" style={{ color: '#D4A017' }}>{heading}</h2>
              <p className="text-sm leading-relaxed font-medium" style={{ color: '#e2efe6' }}>{body}</p>
            </div>
          ))}
        </div>
      </section>
      <ImpactSection />
      <QualityBanner />
      <ContactSection />
    </div>
  )
}
