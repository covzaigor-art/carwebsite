import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

const data = [
  { quote: 'Am inchiriat Golf-ul pentru o saptamana. Masina a fost impecabila, procesul a fost rapid si pretul foarte bun. Recomand cu incredere!', author: 'Andrei M.', location: 'Chisinau' },
  { quote: 'Cel mai bun serviciu de rent a car din Moldova. Am folosit DC AutoHire de cateva ori si de fiecare data a fost o experienta placuta.', author: 'Maria K.', location: 'Cimislia' },
  { quote: 'Ford Fusion a fost perfect pentru excursia noastra in familie. Spatios, confortabil si economic. Multumesc DC AutoHire!', author: 'Sergiu D.', location: 'Chisinau' },
  { quote: 'Rezervare facuta in 5 minute pe WhatsApp, masina livrata la aeroport. Super serviciu!', author: 'Elena B.', location: 'Iasi, Romania' },
]

export default function Testimonials() {
  const { t } = useLanguage()
  const [active, setActive] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])

  const next = () => setActive(a => (a + 1) % data.length)
  const prev = () => setActive(a => (a - 1 + data.length) % data.length)

  return (
    <section id="testimonials" style={{ background: 'var(--app-card)', padding: 'clamp(80px, 10vh, 140px) 0' }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.08em] uppercase" style={{ color: '#C1121F' }}>{t('testimonials.eyebrow')}</p>
          <h2 className="mt-3 font-display font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, color: 'var(--app-text)' }}>{t('testimonials.title')}</h2>
          <p className="mt-4 text-[15px] max-w-[500px] mx-auto" style={{ color: 'var(--app-text-secondary)' }}>{t('testimonials.desc')}</p>
        </div>
        <div className="relative">
          <button onClick={prev} className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full items-center justify-center hover:scale-105 transition-transform"
            style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', color: 'var(--app-text)' }}><ChevronLeft size={20} /></button>
          <button onClick={next} className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full items-center justify-center hover:scale-105 transition-transform"
            style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', color: 'var(--app-text)' }}><ChevronRight size={20} /></button>
          <div className="overflow-hidden">
            <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * (isMobile ? 100 : 50)}%)` }}>
              {data.map((td, i) => (
                <div key={i} className="w-full md:w-1/2 flex-shrink-0 px-3">
                  <div className="relative p-10 rounded-2xl h-full transition-transform duration-300 hover:-translate-y-1" style={{ background: 'var(--app-card-alt)', border: '1px solid var(--app-border)' }}>
                    <span className="absolute top-5 left-5 font-display text-[4rem] leading-none" style={{ color: 'rgba(193,18,31,0.2)' }}>&#x275D;</span>
                    <p className="mt-8 text-base italic leading-relaxed" style={{ color: 'var(--app-text)' }}>&ldquo;{td.quote}&rdquo;</p>
                    <div className="mt-5 w-10 h-[1px]" style={{ background: 'rgba(193,18,31,0.4)' }} />
                    <p className="mt-4 font-semibold" style={{ color: 'var(--app-text)' }}>{td.author}</p>
                    <p className="text-[13px]" style={{ color: 'var(--app-text-secondary)' }}>{td.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex lg:hidden justify-center gap-2 mt-8">
            {data.map((_, i) => (
              <button key={i} onClick={() => setActive(i)} className="w-2 h-2 rounded-full transition-all duration-300"
                style={{ background: i === active ? '#C1121F' : 'var(--app-border)', transform: i === active ? 'scale(1.2)' : 'scale(1)' }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
