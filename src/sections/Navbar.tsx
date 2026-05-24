import { useEffect, useState } from 'react'
import { Sun, Moon, X, Phone } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'
import { useTheme } from '@/hooks/useTheme'

interface NavbarProps { scrollTo: (target: string) => void }

export default function Navbar({ scrollTo }: NavbarProps) {
  const { lang, setLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const langs = [
    { code: 'ro' as const, label: 'RO' },
    { code: 'en' as const, label: 'EN' },
    { code: 'ru' as const, label: 'RU' },
  ]

  const navLinks = [
    { target: '#fleet', label: t('nav.fleet') },
    { target: '#whychooseus', label: t('nav.why') },
    { target: '#testimonials', label: t('nav.testimonials') },
    { target: '#contact', label: t('nav.contact') },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 flex items-center ${scrolled ? 'border-b' : 'border-b border-transparent'}`}
        style={{ height: 72, background: scrolled ? 'var(--app-bg)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', borderColor: 'var(--app-border)' }}>
        <div className="container-custom flex items-center justify-between w-full">
          <button onClick={() => scrollTo('#top')} className="flex flex-col items-start" style={{ fontFamily: 'Inter, sans-serif', background: 'none', border: 'none', cursor: 'pointer' }}>
            <div className="flex items-center">
              <span className="font-semibold text-xl" style={{ color: '#C1121F' }}>DC</span>
              <span className="font-normal text-xl" style={{ color: 'var(--app-text)' }}>AutoHire</span>
              <span className="mx-1.5 w-[1px] h-4" style={{ background: 'var(--app-text-muted)' }} />
              <span className="text-[11px] tracking-wide" style={{ color: 'var(--app-text-secondary)' }}>Chirie Auto</span>
            </div>
            <a href="tel:+37360079007" onClick={e => e.stopPropagation()} className="flex items-center gap-1 mt-0.5 text-[11px] transition-colors duration-300 hover:text-[#C1121F]"
              style={{ color: 'var(--app-text-muted)', textDecoration: 'none' }}>
              <Phone size={10} /><span>+373 600 79 007</span>
            </a>
          </button>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <button key={link.target} onClick={() => scrollTo(link.target)}
                className="group relative text-sm tracking-[0.05em] transition-colors duration-300 hover:text-[var(--app-text)]"
                style={{ color: 'var(--app-text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}>
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C1121F] transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
            <button onClick={toggleTheme} className="flex items-center justify-center w-8 h-8 rounded-full transition-all duration-200 hover:text-[#C1121F]"
              style={{ color: 'var(--app-text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <div className="flex items-center gap-1 ml-3 pl-3" style={{ borderLeft: '1px solid var(--app-border)' }}>
              {langs.map(l => (
                <button key={l.code} onClick={() => setLang(l.code)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all duration-200 ${lang === l.code ? 'text-white' : 'hover:text-[var(--app-text)]'}`}
                  style={lang === l.code ? { background: '#C1121F' } : { color: 'var(--app-text-muted)' }}>
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden flex items-center gap-3">
            <button onClick={toggleTheme} className="flex items-center justify-center w-8 h-8 rounded-full transition-all"
              style={{ color: 'var(--app-text-muted)', background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Toggle theme">
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <div className="flex items-center gap-1">
              {langs.map(l => (
                <button key={l.code} onClick={() => setLang(l.code)}
                  className={`px-2 py-0.5 rounded text-[10px] font-medium transition-all ${lang === l.code ? 'text-white' : ''}`}
                  style={lang === l.code ? { background: '#C1121F' } : { color: 'var(--app-text-muted)' }}>
                  {l.label}
                </button>
              ))}
            </div>
            <button className="flex flex-col gap-[5px] p-2" onClick={() => setMobileOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer' }} aria-label="Open menu">
              <span className="w-5 h-[2px] bg-[#C1121F]" /><span className="w-5 h-[2px] bg-[#C1121F]" /><span className="w-5 h-[2px] bg-[#C1121F]" />
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6" style={{ background: 'var(--app-bg)' }}>
          <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6" style={{ color: 'var(--app-text)', background: 'none', border: 'none', cursor: 'pointer' }}>
            <X size={28} />
          </button>
          <button onClick={() => { scrollTo('#top'); setMobileOpen(false) }} className="font-display text-2xl hover:text-[#C1121F] transition-colors"
            style={{ color: 'var(--app-text)', background: 'none', border: 'none', cursor: 'pointer' }}>DC AutoHire</button>
          {navLinks.map(link => (
            <button key={link.target} onClick={() => { scrollTo(link.target); setMobileOpen(false) }}
              className="font-display text-2xl hover:text-[#C1121F] transition-colors"
              style={{ color: 'var(--app-text)', background: 'none', border: 'none', cursor: 'pointer' }}>{link.label}</button>
          ))}
          <div className="flex items-center gap-3 mt-4">
            {langs.map(l => (
              <button key={l.code} onClick={() => setLang(l.code)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${lang === l.code ? 'text-white' : ''}`}
                style={lang === l.code ? { background: '#C1121F' } : { color: 'var(--app-text-muted)', border: '1px solid var(--app-border)' }}>
                {l.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
