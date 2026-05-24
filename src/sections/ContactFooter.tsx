import { Phone, Mail, MapPin, Instagram, MessageCircle, Send } from 'lucide-react'
import { useLanguage } from '@/hooks/useLanguage'

interface Props { scrollTo: (target: string) => void }

export default function ContactFooter({ scrollTo }: Props) {
  const { t } = useLanguage()

  const quickLinks = [
    { target: '#fleet', label: t('nav.fleet') },
    { target: '#whychooseus', label: t('nav.why') },
    { target: '#testimonials', label: t('nav.testimonials') },
    { target: '#contact', label: t('nav.contact') },
  ]

  return (
    <section id="contact" style={{ background: 'var(--app-card-alt)', paddingTop: 'clamp(80px, 10vh, 140px)' }}>
      <div className="container-custom">
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.08em] uppercase" style={{ color: '#C1121F' }}>{t('contact.eyebrow')}</p>
          <h2 className="mt-3 font-display font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, color: 'var(--app-text)' }}>{t('contact.title')}</h2>
          <p className="mt-5 text-[15px] leading-relaxed max-w-[480px] mx-auto" style={{ color: 'var(--app-text-secondary)' }}>{t('contact.desc')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1">
            <a href="tel:+37360079007" className="flex items-center gap-4 mb-5 group">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(193,18,31,0.1)' }}><Phone size={18} style={{ color: '#C1121F' }} /></div>
              <div><p className="text-lg font-medium transition-colors group-hover:text-[#C1121F]" style={{ color: 'var(--app-text)' }}>+373 600 79 007</p><p className="text-[13px]" style={{ color: 'var(--app-text-secondary)' }}>{t('contact.phone')}</p></div>
            </a>
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dcautohire@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 mb-5 group">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(193,18,31,0.1)' }}><Mail size={18} style={{ color: '#C1121F' }} /></div>
              <div><p className="text-lg font-medium transition-colors group-hover:text-[#C1121F]" style={{ color: 'var(--app-text)' }}>dcautohire@gmail.com</p><p className="text-[13px]" style={{ color: 'var(--app-text-secondary)' }}>{t('contact.emailReply')}</p></div>
            </a>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0" style={{ background: 'rgba(193,18,31,0.1)' }}><MapPin size={18} style={{ color: '#C1121F' }} /></div>
              <div><p className="text-lg font-medium" style={{ color: 'var(--app-text)' }}>Chisinau, Republica Moldova</p><p className="text-[13px]" style={{ color: 'var(--app-text-secondary)' }}>{t('contact.delivery')}</p></div>
            </div>
            <div className="flex items-center gap-3 mt-8">
              {[{ icon: Instagram, href: 'https://instagram.com/dc.autohire' }, { icon: MessageCircle, href: 'https://wa.me/37360079007' }, { icon: Phone, href: 'tel:+37360079007' }, { icon: Send, href: 'https://t.me/+37360079007' }].map((s, i) => {
                const Icon = s.icon
                return <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full flex items-center justify-center transition-all hover:text-[#C1121F]"
                  style={{ background: 'rgba(255,255,255,0.08)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.12)', color: 'var(--app-text-secondary)' }}><Icon size={18} /></a>
              })}
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="rounded-2xl p-8" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <h3 className="text-xl font-semibold" style={{ color: 'var(--app-text)' }}>{t('contact.quickActions')}</h3>
              <p className="mt-4 text-sm" style={{ color: 'var(--app-text-secondary)' }}>{t('contact.quickDesc')}</p>
              <div className="flex flex-wrap gap-3 mt-5">
                <a href="https://wa.me/37360079007" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all"
                  style={{ background: '#25D366', color: 'white' }}>WhatsApp</a>
                <a href="tel:+37360079007" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:bg-[#D41825]"
                  style={{ background: '#C1121F', color: 'white' }}>{t('contact.callNow')}</a>
                <a href="https://t.me/+37360079007" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:border-[#C1121F] hover:text-[#C1121F]"
                  style={{ color: 'var(--app-text)', border: '1px solid var(--app-border)' }}>Telegram</a>
                <button onClick={() => { window.location.href = 'viber://chat?number=%2B37360946000' }} className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all hover:border-[#C1121F] hover:text-[#C1121F]"
                  style={{ color: 'var(--app-text)', border: '1px solid var(--app-border)', background: 'none', cursor: 'pointer' }}>Viber</button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-12" style={{ borderTop: '1px solid var(--app-border)' }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="flex items-center text-2xl"><span className="font-semibold" style={{ color: '#C1121F' }}>DC</span><span className="font-normal" style={{ color: 'var(--app-text)' }}>AutoHire</span></div>
              <p className="mt-3 text-sm" style={{ color: 'var(--app-text-secondary)' }}>{t('hero.slogan1')}</p>
              <p className="mt-2 text-[13px]" style={{ color: 'var(--app-text-muted)' }}>Chisinau, Republica Moldova</p>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.05em]" style={{ color: 'var(--app-text)' }}>{t('contact.links')}</p>
              <div className="mt-4 flex flex-col gap-3">
                {quickLinks.map(link => (
                  <button key={link.target} onClick={() => scrollTo(link.target)} className="block text-sm transition-colors hover:text-[var(--app-text)] text-left group relative"
                    style={{ color: 'var(--app-text-secondary)', background: 'none', border: 'none', cursor: 'pointer' }}>
                    {link.label}<span className="absolute -bottom-0.5 left-0 w-0 h-[1px] bg-[#C1121F] transition-all group-hover:w-full" />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.05em]" style={{ color: 'var(--app-text)' }}>{t('contact.contacts')}</p>
              <div className="mt-4 flex flex-col gap-3">
                <a href="tel:+37360079007" className="block text-sm transition-colors hover:text-[var(--app-text)]" style={{ color: 'var(--app-text-secondary)' }}>+373 600 79 007</a>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=dcautohire@gmail.com" target="_blank" rel="noopener noreferrer" className="block text-sm transition-colors hover:text-[var(--app-text)]" style={{ color: 'var(--app-text-secondary)' }}>dcautohire@gmail.com</a>
                <a href="https://instagram.com/dc.autohire" target="_blank" rel="noopener noreferrer" className="block text-sm transition-colors hover:text-[var(--app-text)]" style={{ color: 'var(--app-text-secondary)' }}>@dc.autohire</a>
              </div>
            </div>
          </div>
          <div className="mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid var(--app-border)' }}>
            <p className="text-[13px]" style={{ color: 'var(--app-text-muted)' }}>{t('contact.copyright')}</p>
            <p className="text-[13px]" style={{ color: 'var(--app-text-muted)' }}>Confidentialitate &middot; Termeni</p>
          </div>
        </div>
      </div>
    </section>
  )
}
