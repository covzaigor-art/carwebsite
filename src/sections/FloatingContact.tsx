import { useState } from 'react'
import { Phone, X } from 'lucide-react'

const linkItems = [
  { label: 'WhatsApp', href: 'https://wa.me/37360079007', bg: '#25D366' },
  { label: 'Telegram', href: 'https://t.me/+37360079007', bg: '#0088CC' },
  { label: 'Instagram', href: 'https://instagram.com/dc.autohire', bg: 'linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' },
  { label: 'Phone', href: 'tel:+37360079007', bg: '#C1121F' },
]

function ViberIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12.016 0C5.37 0 .004 5.367.004 11.985c0 2.13.558 4.21 1.614 6.04L.989 22.862c-.075.267.003.554.204.755.15.15.352.233.561.233.05 0 .101-.006.15-.018l4.984-1.258a11.93 11.93 0 0 0 5.128 1.153c6.646 0 12.012-5.366 12.012-11.985C24.028 5.367 18.662 0 12.016 0zm7.152 16.76c-.45 1.373-2.288 2.492-3.35 2.64a.67.67 0 0 1-.18.012c-.612-.06-1.24-.228-1.955-.5-.756-.289-1.62-.691-2.604-1.228a12.8 12.8 0 0 1-2.195-1.55 9.808 9.808 0 0 1-1.684-1.893 8.098 8.098 0 0 1-.937-1.525c-.47-.96-.723-1.75-.777-2.416a.65.65 0 0 1 .012-.183c.15-1.063 1.268-2.9 2.64-3.35.183-.06.373-.043.544.048.564.303 1.09.97 1.355 1.608.14.324.192.66.142.95-.04.23-.156.44-.324.585l-.424.36c-.24.203-.35.53-.25.827.14.42.48.916.924 1.36.444.443.94.783 1.36.923.297.1.624-.01.827-.25l.36-.424c.145-.168.355-.284.585-.324.29-.05.626.002.95.142.638.265 1.305.79 1.608 1.355.091.17.108.36.048.543z"/></svg>
  )
}

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 99999 }}>
      <div className="absolute bottom-[calc(100%+12px)] right-0 flex flex-col items-end gap-3 transition-opacity duration-250"
        style={{ opacity: isOpen ? 1 : 0, pointerEvents: isOpen ? 'auto' : 'none' }}>
        {linkItems.map((item, i) => (
          <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined}
            rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="flex items-center gap-3 no-underline"
            style={{ opacity: isOpen ? 1 : 0, transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.8)', transition: `all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) ${i * 0.04}s` }}
            onClick={() => setIsOpen(false)}>
            <span className="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap hidden sm:block" style={{ background: 'var(--app-card)', border: '1px solid var(--app-border)', color: 'var(--app-text)' }}>{item.label}</span>
            <span className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0"
              style={{ background: item.bg, boxShadow: `0 4px 14px ${item.bg}60` }}>
              {item.label === 'WhatsApp' && <MessageCircleIcon />}
              {item.label === 'Telegram' && <SendIcon />}
              {item.label === 'Instagram' && <InstagramIcon />}
              {item.label === 'Phone' && <Phone size={20} />}
            </span>
          </a>
        ))}
        <button onClick={() => { window.location.href = 'viber://chat?number=%2B37360946000'; setIsOpen(false) }}
          className="flex items-center gap-3 cursor-pointer" style={{ background: 'none', border: 'none', opacity: isOpen ? 1 : 0, transform: isOpen ? 'translateY(0) scale(1)' : 'translateY(16px) scale(0.8)', transition: `all 0.25s cubic-bezier(0.34, 1.56, 0.64, 1) ${linkItems.length * 0.04}s` }}>
          <span className="px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap hidden sm:block" style={{ background: 'var(--app-card)', border: '1px solid var(--app-border)', color: 'var(--app-text)' }}>Viber</span>
          <span className="w-12 h-12 rounded-full flex items-center justify-center text-white shrink-0" style={{ background: '#7360F2', boxShadow: '0 4px 14px #7360F260' }}>
            <ViberIcon />
          </span>
        </button>
      </div>

      <button onClick={() => setIsOpen(!isOpen)}
        className="relative w-14 h-14 rounded-full flex items-center justify-center text-white select-none cursor-pointer"
        style={{ background: isOpen ? '#2A2A2A' : '#C1121F', boxShadow: isOpen ? '0 4px 16px rgba(0,0,0,0.4)' : '0 4px 16px rgba(193,18,31,0.5)' }}>
        {!isOpen && <span className="absolute inset-[-4px] rounded-full pointer-events-none" style={{ border: '2px solid #C1121F', animation: 'fabPulse 2.2s ease-out infinite' }} />}
        <span className="transition-transform duration-300" style={{ transform: isOpen ? 'rotate(135deg)' : 'rotate(0deg)' }}>{isOpen ? <X size={22} /> : <Phone size={22} />}</span>
      </button>
      <style>{`@keyframes fabPulse { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.5); opacity: 0; } }`}</style>
    </div>
  )
}

function MessageCircleIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg> }
function SendIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg> }
function InstagramIcon() { return <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg> }
