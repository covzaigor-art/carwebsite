import { useState, useEffect, useRef, useCallback } from 'react'
import { ChevronDown, Shield, Clock, MapPin, ChevronLeft, ChevronRight, Phone } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { featuredCars } from '@/data/cars'

interface HeroProps { scrollTo: (target: string) => void; onOpenGallery: (carId: string) => void }

export default function Hero({ scrollTo, onOpenGallery }: HeroProps) {
  const { t } = useLanguage()
  const [currentCarIdx, setCurrentCarIdx] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)

  const currentCar = featuredCars[currentCarIdx]

  const goNext = useCallback(() => setCurrentCarIdx(i => (i + 1) % featuredCars.length), [])
  const goPrev = useCallback(() => setCurrentCarIdx(i => (i - 1 + featuredCars.length) % featuredCars.length), [])
  const goToSlide = useCallback((i: number) => { setCurrentCarIdx(i); resetInterval() }, [])

  function resetInterval() {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = setInterval(goNext, 5000)
  }

  useEffect(() => { intervalRef.current = setInterval(goNext, 5000); return () => clearInterval(intervalRef.current) }, [goNext])

  const stats = [
    { number: '6+', label: t('hero.stat1') },
    { number: '2015', label: t('hero.stat2') },
    { number: '4.9\u2605', label: t('hero.stat3') },
    { number: '100%', label: t('hero.stat4') },
  ]

  return (
    <section id="top" className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden" style={{ background: 'var(--app-bg)' }}>
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center" style={{ paddingTop: 100 }}>
          <div>
            <div className="hero-fade">
              <div className="flex items-center gap-3 mb-6">
                <img src="/images/logo.jpg" alt="DC AutoHire" className="w-14 h-14 rounded-full object-cover" />
                <div className="font-display font-semibold" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', lineHeight: 1.1 }}>
                  <span style={{ color: '#C1121F' }}>DC</span><span style={{ color: 'var(--app-text)' }}>AutoHire</span>
                  <span className="block text-[0.5em] mt-1" style={{ color: 'var(--app-text-secondary)' }} data-t="hero.slogan2">{t('hero.slogan2')}</span>
                </div>
              </div>
            </div>
            <h1 className="hero-fade font-display font-semibold leading-tight" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', letterSpacing: '-0.01em', color: 'var(--app-text)' }}>
              <span data-t="hero.slogan1">{t('hero.slogan1')}</span><br />
              <span className="font-normal" style={{ color: 'var(--app-text-secondary)' }} data-t="hero.slogan2">{t('hero.slogan2')}</span>
            </h1>
            <p className="hero-fade mt-5 text-base lg:text-lg leading-relaxed max-w-[480px]" style={{ color: 'var(--app-text-secondary)' }} data-t="hero.desc">{t('hero.desc')}</p>

            <div className="hero-fade flex flex-wrap gap-4 mt-8">
              <button onClick={() => scrollTo('#fleet')} className="px-8 py-3.5 text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:-translate-y-0.5"
                style={{ background: '#C1121F', color: '#F5F5F5' }}>{t('hero.btn.cars')}</button>
              <button onClick={() => scrollTo('#contact')} className="px-8 py-3.5 text-sm font-medium tracking-wide rounded-full transition-all duration-300 hover:border-[#C1121F] hover:text-[#C1121F]"
                style={{ color: 'var(--app-text)', border: '1px solid var(--app-border)', background: 'none' }}>{t('hero.btn.contact')}</button>
            </div>

            <div className="hero-fade flex flex-wrap items-center gap-5 mt-8 text-xs" style={{ color: 'var(--app-text-muted)' }}>
              <span className="flex items-center gap-1.5"><Shield size={13} style={{ color: '#C1121F' }} /> {t('hero.trust1')}</span>
              <span className="flex items-center gap-1.5"><Clock size={13} style={{ color: '#C1121F' }} /> {t('hero.trust2')}</span>
              <span className="flex items-center gap-1.5"><MapPin size={13} style={{ color: '#C1121F' }} /> {t('hero.trust3')}</span>
            </div>

            <a href="tel:+37360079007" className="hero-fade inline-flex items-center gap-2.5 mt-6 px-5 py-3 rounded-full transition-all duration-300 group"
              style={{ border: '1px solid var(--app-border)', background: 'var(--app-card-alt)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'rgba(193,18,31,0.15)' }}>
                <Phone size={16} style={{ color: '#C1121F' }} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--app-text-muted)' }}>{t('hero.callUs')}</p>
                <p className="text-base font-display font-semibold" style={{ color: 'var(--app-text)' }}>+373 600 79 007</p>
              </div>
            </a>

            <div className="hero-fade mt-4 text-xs" style={{ color: 'var(--app-text-muted)' }}>
              <MapPin size={12} className="inline mr-1" />
              <span>Chisinau &middot; Cimislia &middot; Livrare la Aeroport</span>
            </div>
          </div>

          <div className="hero-fade" style={{ animationDelay: '0.5s' }}>
            <div className="relative max-w-[500px] mx-auto w-full group">
              <div className="relative rounded-[20px] overflow-hidden cursor-pointer aspect-[4/3]"
                style={{ background: 'linear-gradient(145deg, var(--app-card-alt), var(--app-card))', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
                onClick={() => onOpenGallery(currentCar.id)}>
                <img src={currentCar.image} alt={currentCar.name} className="absolute inset-0 w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 50%, var(--app-bg) 100%)' }} />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-3 py-1 rounded-full text-xs"
                  style={{ background: 'var(--app-card-alt)', color: 'var(--app-text-secondary)', backdropFilter: 'blur(8px)' }}>{t('fleet.clickGallery')}</div>
              </div>

              <div className="absolute -bottom-4 left-4 right-4 flex items-center justify-between px-4 py-3 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)' }}>
                <div>
                  <p className="text-sm font-medium" style={{ color: 'var(--app-text)' }}>{currentCar.name}</p>
                  <p className="text-xs" style={{ color: 'var(--app-text-secondary)' }}>{currentCar.subtitle}</p>
                </div>
                <div className="flex gap-1.5">
                  {featuredCars.map((_, i) => (
                    <button key={i} onClick={e => { e.stopPropagation(); goToSlide(i) }}
                      className="transition-all duration-300 rounded-full" style={{ width: i === currentCarIdx ? 20 : 8, height: 8, background: i === currentCarIdx ? '#C1121F' : 'var(--app-border)', minWidth: 8 }} />
                  ))}
                </div>
              </div>

              <button onClick={e => { e.stopPropagation(); goPrev() }} className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                style={{ background: 'var(--app-card-alt)', backdropFilter: 'blur(8px)', color: 'var(--app-text)' }}>
                <ChevronLeft size={18} />
              </button>
              <button onClick={e => { e.stopPropagation(); goNext() }} className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all"
                style={{ background: 'var(--app-card-alt)', backdropFilter: 'blur(8px)', color: 'var(--app-text)' }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6" style={{ borderTop: '1px solid var(--app-border)' }}>
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <p className="text-2xl lg:text-3xl font-display font-bold" style={{ color: 'var(--app-text)' }}>{stat.number}</p>
              <p className="text-sm mt-1" style={{ color: 'var(--app-text-secondary)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10">
        <button onClick={() => scrollTo('#whychooseus')} className="flex flex-col items-center gap-2 transition-colors hover:text-[var(--app-text)]" style={{ color: 'var(--app-text-muted)' }}>
          <span className="text-[10px] uppercase tracking-[0.15em]">{t('hero.scroll')}</span>
          <ChevronDown size={16} className="animate-bounce" />
        </button>
      </div>
    </section>
  )
}
