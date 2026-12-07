import React from 'react'

const impactCards = [
  {
    number: '01',
    title: 'Smart Farm Transformation',
    gradient: 'linear-gradient(135deg, rgba(6, 38, 22, 0.97) 0%, rgba(11, 52, 26, 0.96) 100%)',
    points: ['25% Increase Yield', '30% Less Water Usage', 'AI Monitoring'],
    top: 120,
    zIndex: 10,
  },
  {
    number: '02',
    title: 'Farmer Network Program',
    gradient: 'linear-gradient(135deg, rgba(16, 46, 18, 0.97) 0%, rgba(44, 54, 14, 0.96) 100%)',
    points: ['1,200+ Farmers', 'Multi-State Operations', 'Digital Procurement'],
    top: 148,
    zIndex: 11,
  },
  {
    number: '03',
    title: 'Integrated Supply Chain',
    gradient: 'linear-gradient(135deg, rgba(46, 48, 14, 0.97) 0%, rgba(8, 38, 22, 0.97) 100%)',
    points: ['Warehousing', 'Cold Storage', 'Distribution Network'],
    top: 176,
    zIndex: 12,
  },
]

export default function ImpactSection() {
  return (
    <section id="impact-section" className="relative z-10 py-14 sm:py-20 px-6 bg-[#070a08] text-white">
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-3 block">
            Sustainability Index
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
            Our Impact
          </h2>
          <p className="text-zinc-400 mt-4 font-medium text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Integrated agriculture that builds resilient supply chains from local communities to global markets.
          </p>
        </div>

        <div className="space-y-8 max-w-5xl mx-auto py-4 pb-10">
          {impactCards.map((card) => (
            <div
              key={card.number}
              className="sticky rounded-[36px] sm:rounded-[40px] border border-white/10 p-8 sm:p-12 backdrop-blur-xl shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8 min-h-[300px] sm:min-h-[320px] transition-transform duration-300"
              style={{
                top: `${card.top}px`,
                zIndex: card.zIndex,
                background: card.gradient,
              }}
            >
              <div>
                <span className="text-primary text-sm font-black tracking-widest">{card.number}</span>
                <h3 className="text-2xl sm:text-3xl font-black text-white mt-2 mb-6">{card.title}</h3>
                <ul className="space-y-3">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-zinc-200 font-medium text-base sm:text-lg">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary animate-pulse shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="text-white/10 text-7xl sm:text-8xl md:text-9xl font-black select-none pointer-events-none self-end md:self-center leading-none">
                {card.number}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

