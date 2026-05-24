import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { cars } from '@/data/cars'

interface Props { carId: string | null; onClose: () => void }

export default function CarGallery({ carId, onClose }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0)
  const [isClosing, setIsClosing] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  const car = carId ? cars.find(c => c.id === carId) : null
  const images = car?.gallery || []

  useEffect(() => {
    if (carId) { setIsClosing(false); setIsVisible(true); setCurrentIdx(0) }
  }, [carId])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  const handleClose = useCallback(() => {
    setIsClosing(true)
    setTimeout(() => { setIsVisible(false); onClose() }, 300)
  }, [onClose])

  const goNext = () => setCurrentIdx(i => (i + 1) % images.length)
  const goPrev = () => setCurrentIdx(i => (i - 1 + images.length) % images.length)

  useEffect(() => {
    if (!isVisible) return
    const onTouch = (e: TouchEvent) => {
      const startX = e.changedTouches[0].screenX
      const onEnd = (ev: TouchEvent) => {
        const diff = startX - ev.changedTouches[0].screenX
        if (Math.abs(diff) > 50) diff > 0 ? goNext() : goPrev()
        document.removeEventListener('touchend', onEnd)
      }
      document.addEventListener('touchend', onEnd)
    }
    document.addEventListener('touchstart', onTouch, { passive: true })
    return () => document.removeEventListener('touchstart', onTouch)
  }, [isVisible])

  if (!car || !isVisible) return null

  return (
    <div className="fixed inset-0" style={{ zIndex: 99999, animation: isClosing ? 'gFadeOut 0.3s ease-out forwards' : 'gFadeIn 0.3s ease-out forwards' }}>
      <div className="absolute inset-0" style={{ background: 'var(--app-text)', opacity: 0.92, backdropFilter: 'blur(12px)' }} onClick={handleClose} />
      <div className="relative z-10 w-full h-full flex flex-col">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 shrink-0">
          <div>
            <h3 className="text-base sm:text-lg font-display font-semibold" style={{ color: 'var(--app-text)' }}>{car.name}</h3>
            <p className="text-xs sm:text-sm" style={{ color: 'var(--app-text-secondary)' }}>{currentIdx + 1} / {images.length}</p>
          </div>
          <button onClick={handleClose} className="flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all hover:bg-[#C1121F]"
            style={{ background: 'rgba(193,18,31,0.9)', color: '#F5F5F5' }}>
            <X size={20} strokeWidth={2.5} /><span className="text-sm font-medium hidden sm:inline">Inchide</span>
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center px-4 sm:px-16 relative overflow-hidden min-h-0">
          <button onClick={e => { e.stopPropagation(); goPrev() }} className="absolute left-2 sm:left-6 z-20 p-2.5 sm:p-3 rounded-full transition-all hover:scale-105"
            style={{ background: 'var(--app-card-alt)', color: 'var(--app-text)' }}><ChevronLeft size={22} /></button>
          <img src={images[currentIdx]} alt={`${car.name} - ${currentIdx + 1}`} className="max-h-[55vh] sm:max-h-[62vh] max-w-full object-contain rounded-lg select-none" draggable={false} />
          <button onClick={e => { e.stopPropagation(); goNext() }} className="absolute right-2 sm:right-6 z-20 p-2.5 sm:p-3 rounded-full transition-all hover:scale-105"
            style={{ background: 'var(--app-card-alt)', color: 'var(--app-text)' }}><ChevronRight size={22} /></button>
        </div>
        <div className="flex justify-center gap-2 px-6 py-3 overflow-x-auto shrink-0">
          {images.map((img, i) => (
            <button key={i} onClick={() => setCurrentIdx(i)} className="w-16 h-12 rounded-lg overflow-hidden shrink-0 transition-all"
              style={{ border: i === currentIdx ? '2px solid #C1121F' : '2px solid transparent', opacity: i === currentIdx ? 1 : 0.6 }}>
              <img src={img} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes gFadeIn { from { opacity: 0; } to { opacity: 1; } } @keyframes gFadeOut { from { opacity: 1; } to { opacity: 0; } }`}</style>
    </div>
  )
}
