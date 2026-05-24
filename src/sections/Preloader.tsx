import { useEffect, useState } from 'react'

export default function Preloader() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => { const t = setTimeout(() => setHidden(true), 1800); return () => clearTimeout(t) }, [])
  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center transition-all duration-600 ${hidden ? 'opacity-0 invisible pointer-events-none' : ''}`}
      style={{ background: 'var(--app-bg)' }}>
      <div className="font-display" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}>
        <span className="font-semibold" style={{ color: '#C1121F' }}>DC</span>
        <span className="inline-block overflow-hidden align-bottom" style={{ color: 'var(--app-text)' }}>
          <span className="inline-block animate-[slideIn_0.8s_ease-out_0.6s_both]">AutoHire</span>
        </span>
      </div>
      <div className="mt-8 w-[120px] h-[1px] relative overflow-hidden" style={{ background: 'var(--app-border)' }}>
        <div className="absolute inset-0 animate-[loadBar_1.5s_ease-in_forwards]" style={{ background: '#C1121F', transform: 'translateX(-100%)' }} />
      </div>
      <style>{`
        @keyframes slideIn { to { transform: translateX(0); } from { transform: translateX(-100%); } }
        @keyframes loadBar { to { transform: translateX(0); } }
      `}</style>
    </div>
  )
}
