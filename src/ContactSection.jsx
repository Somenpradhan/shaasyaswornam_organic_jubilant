import React, { useState } from 'react'

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    event.currentTarget.reset()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section
      id="contact-section"
      className="relative z-10 py-14 px-6 border-t border-zinc-200/50 dark:border-zinc-800/50 bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('https://www.tfarms.in/assets/images/background/cta-bg.webp')" }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#f4f7f4]/98 via-[#f4f7f4]/94 to-[#f4f7f4]/82 dark:from-[#0a120c]/98 dark:via-[#0a120c]/94 dark:to-[#0a120c]/82 pointer-events-none z-0" />
      <div className="absolute top-0 left-0 w-48 h-48 pointer-events-none z-10 select-none transform -translate-y-8 -translate-x-6 rotate-12 opacity-85">
        <img alt="" width="192" height="192" className="w-full h-full object-contain" src="https://www.tfarms.in/assets/images/slider/leaf-1.png" />
      </div>
      <div className="absolute top-0 right-0 w-36 h-36 pointer-events-none z-10 select-none transform -translate-y-4 translate-x-6 rotate-[160deg] opacity-75">
        <img alt="" width="144" height="144" className="w-full h-full object-contain" src="https://www.tfarms.in/assets/images/slider/leaf-2.png" />
      </div>
      <div className="absolute bottom-0 left-0 w-80 h-48 pointer-events-none z-10 select-none flex items-end justify-start p-4 transform translate-y-4 -translate-x-6">
        <div className="w-44 h-auto relative drop-shadow-lg transform rotate-12 -translate-y-2 translate-x-4">
          <img alt="" width="176" height="176" className="w-full h-auto object-contain" src="https://www.tfarms.in/assets/images/products/turmeric-fingers.webp" />
        </div>
        <div className="w-36 h-auto relative drop-shadow-lg transform -translate-x-4">
          <img alt="" width="144" height="144" className="w-full h-auto object-contain" src="https://www.tfarms.in/assets/images/products/turmeric-powder.webp" />
        </div>
      </div>
      <div className="absolute bottom-0 right-0 w-44 h-44 pointer-events-none z-10 select-none transform translate-y-12 translate-x-8 -rotate-12 opacity-90">
        <img alt="" width="176" height="176" className="w-full h-full object-contain" src="https://www.tfarms.in/assets/images/slider/leaf-3.png" />
      </div>

      <div className="mx-auto max-w-7xl relative z-20">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <span className="sub-title">Connect With Us</span>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 dark:text-white tracking-tight leading-none mb-6">
              Let&apos;s Grow Together
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 font-medium mb-10 leading-relaxed max-w-md">
              Get in touch with our sourcing team to request samples, lab reports, or bulk export quotes for Koraput turmeric and extracts.
            </p>
            <div className="space-y-6">
              <a href="tel:+919348354248" className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone h-5 w-5 text-primary" aria-hidden="true">
                    <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Call Us</h4>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5 group-hover:text-primary transition-colors">+91 9348354248</p>
                </div>
              </a>
              <a href="mailto:shaasyaswornam@gmail.com" className="flex items-center gap-4 group">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail h-5 w-5 text-primary" aria-hidden="true">
                    <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Email Us</h4>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5 group-hover:text-primary transition-colors">shaasyaswornam@gmail.com</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin h-5 w-5 text-primary" aria-hidden="true">
                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Office Address</h4>
                  <p className="text-sm font-bold text-zinc-900 dark:text-white mt-0.5">Shailashree Vihar, Bhubaneswar</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-6 rounded-[3rem] bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800/50 shadow-2xl min-h-[400px] flex flex-col justify-center">
            <div>
              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-8">Send a Message</h3>
              <form className="space-y-5" aria-label="Contact form" onSubmit={handleSubmit}>
                <div style={{ display: 'none' }} aria-hidden="true">
                  <input type="text" tabIndex={-1} autoComplete="off" name="honeypot" defaultValue="" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="text"
                    id="home-contact-name"
                    placeholder="Name"
                    aria-label="Full name"
                    aria-required="true"
                    required
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/55 dark:border-zinc-850 rounded-2xl px-5 py-4 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm font-medium focus:border-primary transition-all"
                    name="name"
                  />
                  <input
                    type="text"
                    id="home-contact-company"
                    placeholder="Company"
                    aria-label="Company name"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/55 dark:border-zinc-850 rounded-2xl px-5 py-4 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm font-medium focus:border-primary transition-all"
                    name="company"
                  />
                </div>
                <input
                  type="email"
                  id="home-contact-email"
                  placeholder="Email Address"
                  aria-label="Email address"
                  aria-required="true"
                  required
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/55 dark:border-zinc-850 rounded-2xl px-5 py-4 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm font-medium focus:border-primary transition-all"
                  name="email"
                />
                <input
                  type="text"
                  id="home-contact-phone"
                  placeholder="Phone Number"
                  aria-label="Phone number"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/55 dark:border-zinc-850 rounded-2xl px-5 py-4 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm font-medium focus:border-primary transition-all"
                  name="phone"
                />
                <textarea
                  rows={4}
                  name="message"
                  id="home-contact-message"
                  placeholder="How can we help?"
                  aria-label="Message"
                  required
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border border-zinc-200/55 dark:border-zinc-850 rounded-2xl px-5 py-4 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-400 text-sm font-medium resize-none focus:border-primary transition-all"
                />
                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all shadow-lg shadow-primary/20 cursor-pointer"
                >
                  Send Message
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right h-4 w-4" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </form>
              {submitted && (
                <p role="status" className="mt-4 text-sm font-semibold text-emerald-700">
                  Thank you — your inquiry has been recorded.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

