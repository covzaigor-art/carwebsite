import { useState, useCallback } from 'react'
import { ThemeProvider } from '@/hooks/useTheme'
import { LanguageProvider } from '@/hooks/useLanguage'
import Preloader from '@/sections/Preloader'
import Navbar from '@/sections/Navbar'
import Hero from '@/sections/Hero'
import Fleet from '@/sections/Fleet'
import WhyChooseUs from '@/sections/WhyChooseUs'
import Testimonials from '@/sections/Testimonials'
import ContactFooter from '@/sections/ContactFooter'
import FloatingContact from '@/sections/FloatingContact'
import CarGallery from '@/sections/CarGallery'

export default function App() {
  const [galleryCarId, setGalleryCarId] = useState<string | null>(null)

  const scrollTo = useCallback((target: string) => {
    const el = document.querySelector(target === '#top' ? '#top' : target)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Preloader />
        <Navbar scrollTo={scrollTo} />
        <div id="top">
          <Hero scrollTo={scrollTo} onOpenGallery={setGalleryCarId} />
        </div>
        <Fleet onOpenGallery={setGalleryCarId} />
        <WhyChooseUs />
        <Testimonials />
        <ContactFooter scrollTo={scrollTo} />
        <FloatingContact />
        <CarGallery carId={galleryCarId} onClose={() => setGalleryCarId(null)} />
      </LanguageProvider>
    </ThemeProvider>
  )
}
