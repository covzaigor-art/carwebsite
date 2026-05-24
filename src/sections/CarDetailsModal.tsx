import { useEffect, useState } from 'react'
import { X, Check, CalendarDays } from 'lucide-react'
import type { Car } from '@/data/cars'

interface Props { car: Car | null; onClose: () => void }

export default function CarDetailsModal({ car, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<'pricing' | 'specs'>('pricing')
  const [isClosing, setIsClosing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    if (car) { setIsClosing(false); setIsVisible(true); setActiveTab('pricing') }
  }, [car])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  if (!car || !isVisible) return null

  function handleClose() {
    setIsClosing(true)
    setTimeout(() => { setIsVisible(false); onClose() }, 300)
  }

  const transmission = car.specs.find(s => s.label === 'Transmisie')?.value || ''
  const highlights = [
    { label: 'An', value: String(car.year) },
    { label: 'Putere', value: car.power },
    { label: 'Transmisie', value: transmission },
    { label: 'Combustibil', value: car.specs.find(s => s.label === 'Combustibil')?.value || '' },
  ]

  return (
    <div className="fixed inset-0" style={{ zIndex: 99998, animation: isClosing ? 'modalFadeOut 0.3s ease-out forwards' : 'modalFadeIn 0.3s ease-out forwards' }}>
      <div className="absolute inset-0" style={{ background: 'var(--app-text)', opacity: 0.85, backdropFilter: 'blur(12px)' }} onClick={handleClose} />
      <div className="relative z-10 w-full h-full flex items-center justify-center p-4">
        <div className="rounded-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col" style={{ background: 'var(--app-card)', border: '1px solid var(--app-border)', boxShadow: '0 25px 80px rgba(0,0,0,0.2)' }}>

          <div className="relative h-48 shrink-0 overflow-hidden">
            <img src={car.image} alt={car.name} className="w-full h-full object-contain p-4" style={{ background: 'linear-gradient(145deg, var(--app-card-alt), var(--app-card))' }} />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, var(--app-card) 0%, transparent 40%)' }} />
            <button onClick={handleClose} className="absolute top-3 right-3 p-2 rounded-full z-10 transition-colors hover:bg-[#C1121F]" style={{ background: 'rgba(0,0,0,0.5)', color: 'white' }}>
              <X size={18} />
            </button>
            <div className="absolute bottom-3 left-5">
              <h2 className="text-xl font-display font-semibold" style={{ color: 'var(--app-text)' }}>{car.name}</h2>
              <p className="text-sm" style={{ color: 'var(--app-text-secondary)' }}>{car.year} &middot; {car.power}</p>
            </div>
            <span className="absolute top-3 left-3 px-3 py-1 text-xs font-medium rounded-full" style={{ background: 'rgba(193,18,31,0.2)', border: '1px solid rgba(193,18,31,0.4)', color: '#C1121F' }}>{car.power}</span>
          </div>

          <div className="grid grid-cols-4 gap-2 px-5 py-3" style={{ background: 'var(--app-card-alt)', borderBottom: '1px solid var(--app-border)' }}>
            {highlights.map((h, i) => (
              <div key={i} className="text-center">
                <p className="text-[10px] uppercase tracking-wider" style={{ color: 'var(--app-text-muted)' }}>{h.label}</p>
                <p className="text-xs font-medium mt-0.5" style={{ color: 'var(--app-text)' }}>{h.value}</p>
              </div>
            ))}
          </div>

          <div className="flex px-5" style={{ borderBottom: '1px solid var(--app-border)' }}>
            <button onClick={() => setActiveTab('pricing')} className={`flex-1 py-3 text-xs font-medium uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'pricing' ? 'border-[#C1121F] text-[#C1121F]' : 'border-transparent'}`}
              style={{ color: activeTab === 'pricing' ? '#C1121F' : 'var(--app-text-muted)' }}>Tarife</button>
            <button onClick={() => setActiveTab('specs')} className={`flex-1 py-3 text-xs font-medium uppercase tracking-wider transition-colors border-b-2 ${activeTab === 'specs' ? 'border-[#C1121F] text-[#C1121F]' : 'border-transparent'}`}
              style={{ color: activeTab === 'specs' ? '#C1121F' : 'var(--app-text-muted)' }}>Specificatii</button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {activeTab === 'pricing' ? (
              <div>
                <p className="text-[11px] uppercase tracking-wider mb-3" style={{ color: 'var(--app-text-muted)' }}>Pret perioade</p>
                <div className="space-y-2">
                  {car.pricing.map((row, i) => (
                    <div key={i} className="flex items-center justify-between py-2.5 px-3 rounded-lg" style={{ background: i === car.pricing.length - 1 ? 'rgba(193,18,31,0.08)' : 'var(--app-card-alt)' }}>
                      <div className="flex items-center gap-2">
                        <CalendarDays size={13} style={{ color: 'var(--app-text-muted)' }} />
                        <span className="text-sm" style={{ color: 'var(--app-text)' }}>{row.period}</span>
                      </div>
                      <span className="text-base font-bold" style={{ color: 'var(--app-text)' }}>{row.price}<span className="text-xs ml-0.5" style={{ color: 'var(--app-text-secondary)' }}>&euro;/zi</span></span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-center mt-3" style={{ color: 'var(--app-text-muted)' }}>{car.pricing[car.pricing.length - 1].price}&euro; - cel mai bun pret pentru perioade lungi</p>
              </div>
            ) : (
              <div className="space-y-2">
                {car.specs.map((spec, i) => (
                  <div key={i} className="flex items-center justify-between py-2" style={{ borderBottom: '1px solid var(--app-border)' }}>
                    <span className="text-sm" style={{ color: 'var(--app-text-secondary)' }}>{spec.label}</span>
                    <span className="text-sm font-medium" style={{ color: 'var(--app-text)' }}>{spec.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-5 py-4 shrink-0" style={{ borderTop: '1px solid var(--app-border)' }}>
            <a href="https://wa.me/37360079007" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 text-sm font-medium rounded-full transition-all hover:bg-[#D41825]"
              style={{ background: '#C1121F', color: '#F5F5F5' }}>
              <Check size={16} />Rezerva prin WhatsApp
            </a>
          </div>
        </div>
      </div>
      <style>{`@keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } } @keyframes modalFadeOut { from { opacity: 1; } to { opacity: 0; } }`}</style>
    </div>
  )
}
