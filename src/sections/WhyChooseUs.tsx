import { useLanguage } from '@/hooks/useLanguage'
import { DollarSign, ShieldCheck, Zap, CreditCard, Headphones, Sparkles } from 'lucide-react'

const features = [
  { icon: DollarSign, titleKey: 'why.1.title', descKey: 'why.1.desc' },
  { icon: ShieldCheck, titleKey: 'why.2.title', descKey: 'why.2.desc' },
  { icon: Zap, titleKey: 'why.3.title', descKey: 'why.3.desc' },
  { icon: CreditCard, titleKey: 'why.4.title', descKey: 'why.4.desc' },
  { icon: Headphones, titleKey: 'why.5.title', descKey: 'why.5.desc' },
  { icon: Sparkles, titleKey: 'why.6.title', descKey: 'why.6.desc' },
]

export default function WhyChooseUs() {
  const { t } = useLanguage()

  return (
    <section id="whychooseus" style={{ background: 'var(--app-card)', padding: 'clamp(80px, 10vh, 140px) 0' }}>
      <div className="container-custom">
        <div className="w-full h-[1px] mb-16" style={{ background: 'var(--app-border)' }} />
        <div className="text-center mb-12">
          <p className="text-sm tracking-[0.08em] uppercase" style={{ color: '#C1121F' }}>{t('why.eyebrow')}</p>
          <h2 className="mt-3 font-display font-semibold" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.15, letterSpacing: '-0.01em', color: 'var(--app-text)' }}>{t('why.title')}</h2>
          <p className="mt-6 text-[15px] leading-relaxed max-w-[640px] mx-auto" style={{ color: 'var(--app-text-secondary)' }}>{t('why.desc')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <div key={i} className="group relative p-8 rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-lg"
                style={{ background: 'var(--app-card-alt)', border: '1px solid var(--app-border)' }}>
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#C1121F] rounded-l-xl scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top" />
                <div className="mb-5 transition-colors duration-300 group-hover:text-[#C1121F]" style={{ color: 'var(--app-text-secondary)' }}>
                  <Icon size={48} strokeWidth={1.2} />
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--app-text)' }}>{t(feat.titleKey)}</h3>
                <p className="text-[15px] leading-relaxed" style={{ color: 'var(--app-text-secondary)' }}>{t(feat.descKey)}</p>
              </div>
            )
          })}
        </div>
        <div className="w-full h-[1px] mt-16" style={{ background: 'var(--app-border)' }} />
      </div>
    </section>
  )
}
