import { useState, useRef } from 'react'
import { useLanguage } from '@/hooks/useLanguage'
import { cars } from '@/data/cars'
import CarDetailsModal from './CarDetailsModal'

interface FleetProps { onOpenGallery: (carId: string) => void }

function ExpandableDesc({ text }: { text: string }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div>
      <p onClick={() => setExpanded(!expanded)} className={`text-sm leading-relaxed cursor-pointer transition-all duration-300 ${expanded ? '' : 'line-clamp-2'}`}
        style={{ color: 'var(--app-text-secondary)' }}>{text}</p>
      {!expanded && <button onClick={() => setExpanded(true)} className="text-xs mt-0.5 transition-colors hover:text-[#D41825]" style={{ color: '#C1121F' }}>...mai mult</button>}
      {expanded && <button onClick={() => setExpanded(false)} className="text-xs mt-1 transition-colors" style={{ color: 'var(--app-text-muted)' }}>...mai putin</button>}
    </div>
  )
}

function CarCard({ car, onOpenGallery, onOpenDetails }: { car: typeof cars[0]; onOpenGallery: (id: string) => void; onOpenDetails: (car: typeof cars[0]) => void }) {
  const { t } = useLanguage()
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePos({ x: ((e.clientX - rect.left) / rect.width - 0.5) * 2, y: ((e.clientY - rect.top) / rect.height - 0.5) * 2 })
  }

  const transform = isHovered ? `perspective(800px) rotateX(${mousePos.y * -3}deg) rotateY(${mousePos.x * 3}deg) scale3d(1.01,1.01,1.01)` : 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)'
  const transition = isHovered ? 'transform 0.1s ease-out' : 'transform 0.5s cubic-bezier(0.175,0.885,0.32,1.275)'

  return (
    <div ref={cardRef} className="group rounded-2xl overflow-hidden" style={{ background: 'var(--app-card)', border: '1px solid var(--app-border)', transform, transition, boxShadow: isHovered ? '0 12px 48px rgba(0,0,0,0.15)' : '0 4px 32px rgba(0,0,0,0.08)' }}
      onMouseMove={handleMouseMove} onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => { setIsHovered(false); setMousePos({ x: 0, y: 0 }) }}>

      <div className="relative overflow-hidden cursor-pointer" style={{ height: 'clamp(220px, 30vw, 260px)' }} onClick={() => onOpenGallery(car.id)}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, var(--app-card-alt), var(--app-card))' }} />
        <img src={car.image} alt={car.name} className="absolute inset-0 w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-110" loading="lazy" />
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, transparent 55%, var(--app-bg) 100%)' }} />
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%)', backgroundSize: '200% 100%', animation: 'shineMove 0.8s ease-out forwards' }} />
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <span className="text-[10px] px-2.5 py-1 rounded-full" style={{ background: 'var(--app-card-alt)', color: 'var(--app-text)' }}>{car.gallery.length} {t('fleet.galleryHint')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between px-4 py-2.5" style={{ background: 'var(--app-card-alt)', borderBottom: '1px solid var(--app-border)' }}>
        {car.specsBar.map((s, i) => <div key={i} className="flex items-center gap-1"><span className="text-[10px]">{s.icon}</span><span className="text-[10px] tracking-wide" style={{ color: 'var(--app-text-secondary)' }}>{s.label}</span></div>)}
      </div>

      <div className="px-5 pt-4 pb-4">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-lg font-semibold" style={{ color: 'var(--app-text)' }}>{car.name}</h3>
          <span className="shrink-0 ml-2 px-2.5 py-0.5 text-[11px] font-semibold rounded-full" style={{ background: 'rgba(193,18,31,0.15)', border: '1px solid rgba(193,18,31,0.3)', color: '#C1121F' }}>{car.power}</span>
        </div>
        <p className="text-xs mb-1" style={{ color: 'var(--app-text-secondary)' }}>{car.year} &middot; {car.specs.find(s => s.label === 'Transmisie')?.value}</p>
        <ExpandableDesc text={t(car.descKey)} />

        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--app-text-muted)' }}>de la</span>
          <span className="text-lg font-display font-bold" style={{ color: 'var(--app-text)' }}>{car.pricing[car.pricing.length - 1].price}&euro;</span>
          <span className="text-[11px]" style={{ color: 'var(--app-text-muted)' }}>/zi</span>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <button onClick={() => onOpenDetails(car)} className="py-2.5 text-xs font-medium rounded-full transition-all duration-200 hover:border-[#C1121F] hover:text-[#C1121F]"
            style={{ color: 'var(--app-text)', border: '1px solid var(--app-border)' }}>Detalii</button>
          <button onClick={() => onOpenGallery(car.id)} className="py-2.5 text-xs font-medium rounded-full transition-all duration-200 hover:border-[#C1121F] hover:text-[#C1121F]"
            style={{ color: 'var(--app-text)', border: '1px solid var(--app-border)' }}>Galerie</button>
          <a href="https://wa.me/37360079007" target="_blank" rel="noopener noreferrer" className="py-2.5 text-xs font-medium rounded-full transition-all duration-200 text-center"
            style={{ background: '#C1121F', color: '#F5F5F5' }}>Rezerva</a>
        </div>
      </div>
    </div>
  )
}

export default function Fleet({ onOpenGallery }: FleetProps) {
  const { t } = useLanguage()
  const [detailsCar, setDetailsCar] = useState<typeof cars[0] | null>(null)

  return (
    <section id="fleet" style={{ background: 'var(--app-bg)', padding: 'clamp(80px, 10vh, 140px) 0' }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.08em] uppercase font-sans" style={{ color: '#C1121F' }}>{t('fleet.eyebrow')}</p>
          <h2 className="mt-3 font-display font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, color: 'var(--app-text)' }}>{t('fleet.title')}</h2>
          <p className="mt-6 text-[15px] leading-relaxed max-w-[520px] mx-auto" style={{ color: 'var(--app-text-secondary)' }}>{t('fleet.desc')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map(car => <CarCard key={car.id} car={car} onOpenGallery={onOpenGallery} onOpenDetails={setDetailsCar} />)}
        </div>
      </div>
      <style>{`@keyframes shineMove { from { background-position: 100% 0; } to { background-position: -100% 0; } }`}</style>
      <CarDetailsModal car={detailsCar} onClose={() => setDetailsCar(null)} />
    </section>
  )
}
