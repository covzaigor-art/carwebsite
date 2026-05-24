export interface Car {
  id: string
  name: string
  year: number
  power: string
  image: string
  descKey: string
  specsBar: { icon: string; label: string }[]
  specs: { label: string; value: string }[]
  pricing: { period: string; price: number }[]
  gallery: string[]
}

export const cars: Car[] = [
  {
    id: 'golf', name: 'VW Golf 7 GTE', year: 2015, power: '204 CP', image: '/images/golf-principal.jpg',
    descKey: 'fleet.golf.desc',
    specsBar: [{ icon: '🔌', label: 'Hybrid' }, { icon: '⚙️', label: 'Auto' }, { icon: '👤', label: '5' }, { icon: '🚗', label: 'Hatch' }],
    specs: [{ label: 'Motorizare', value: '1.4 TSI + Electric' }, { label: 'Putere', value: '204 CP' }, { label: 'Transmisie', value: 'Automata DSG' }, { label: 'Combustibil', value: 'Plug-in Hybrid' }, { label: 'Consum mediu', value: '5-6L/100km' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 50 }, { period: '3-5 zile', price: 45 }, { period: '6-10 zile', price: 40 }, { period: '11-20 zile', price: 35 }, { period: '21+ zile', price: 30 }],
    gallery: ['/images/golf-p1.jpg', '/images/golf-p2.jpg', '/images/golf-p3.jpg', '/images/golf-p4.jpg', '/images/golf-p5.jpg']
  },
  {
    id: 'jetta', name: 'VW Jetta', year: 2019, power: '150 CP', image: '/images/jetta-principal.jpg',
    descKey: 'fleet.jetta.desc',
    specsBar: [{ icon: '⛽', label: 'Benzina' }, { icon: '⚙️', label: 'Auto' }, { icon: '👤', label: '5' }, { icon: '🚗', label: 'Sedan' }],
    specs: [{ label: 'Motorizare', value: '1.4 TSI' }, { label: 'Putere', value: '150 CP' }, { label: 'Transmisie', value: 'Automata' }, { label: 'Combustibil', value: 'Benzina' }, { label: 'Consum mediu', value: '6-7L/100km' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 50 }, { period: '3-5 zile', price: 45 }, { period: '6-10 zile', price: 40 }, { period: '11-20 zile', price: 35 }, { period: '21+ zile', price: 30 }],
    gallery: ['/images/jetta-p1.jpg', '/images/jetta-p2.jpg', '/images/jetta-p3.jpg', '/images/jetta-p4.jpg', '/images/jetta-p5.jpg']
  },
  {
    id: 'ford', name: 'Ford Fusion', year: 2017, power: '188 CP', image: '/images/ford-principal.jpg',
    descKey: 'fleet.ford.desc',
    specsBar: [{ icon: '🔋', label: 'Hybrid' }, { icon: '⚙️', label: 'Auto' }, { icon: '👤', label: '5' }, { icon: '🚗', label: 'Sedan' }],
    specs: [{ label: 'Motorizare', value: '2.0 Hybrid' }, { label: 'Putere', value: '188 CP' }, { label: 'Transmisie', value: 'Automata' }, { label: 'Combustibil', value: 'Hybrid' }, { label: 'Consum mediu', value: '4.5-5.5L/100km' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 45 }, { period: '3-5 zile', price: 40 }, { period: '6-10 zile', price: 35 }, { period: '11-20 zile', price: 30 }, { period: '21+ zile', price: 25 }],
    gallery: ['/images/ford-p1.jpg', '/images/ford-p2.jpg', '/images/ford-p3.jpg', '/images/ford-p4.jpg', '/images/ford-p5.jpg']
  },
  {
    id: 'rav4', name: 'Toyota RAV4', year: 2015, power: '150 CP', image: '/images/rav4-principal.jpg',
    descKey: 'fleet.rav4.desc',
    specsBar: [{ icon: '⛽', label: 'Diesel' }, { icon: '⚙️', label: 'Auto' }, { icon: '🚙', label: '4x4' }, { icon: '👤', label: '5' }],
    specs: [{ label: 'Motorizare', value: '2.2 D-4D' }, { label: 'Putere', value: '150 CP' }, { label: 'Transmisie', value: 'Automata' }, { label: 'Tractiune', value: 'Integrala 4x4' }, { label: 'Combustibil', value: 'Diesel' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 50 }, { period: '3-5 zile', price: 45 }, { period: '6-10 zile', price: 40 }, { period: '11-20 zile', price: 35 }, { period: '21+ zile', price: 30 }],
    gallery: ['/images/rav4-principal.jpg', '/images/toyotaravphoto1.jpg', '/images/toyotaravphoto2.jpg', '/images/toyotaravphoto3.jpg']
  },
  {
    id: 'lexus', name: 'Lexus CT', year: 2018, power: '136 CP', image: '/images/lexus-principal.jpg',
    descKey: 'fleet.lexus.desc',
    specsBar: [{ icon: '🔋', label: 'Hybrid' }, { icon: '⚙️', label: 'Auto' }, { icon: '👤', label: '5' }, { icon: '🚗', label: 'Hatch' }],
    specs: [{ label: 'Motorizare', value: '1.8 Hybrid' }, { label: 'Putere', value: '136 CP' }, { label: 'Transmisie', value: 'CVT' }, { label: 'Combustibil', value: 'Hybrid' }, { label: 'Consum mediu', value: '4.5-5L/100km' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 50 }, { period: '3-5 zile', price: 45 }, { period: '6-10 zile', price: 40 }, { period: '11-20 zile', price: 35 }, { period: '21+ zile', price: 30 }],
    gallery: ['/images/lexus-principal.jpg', '/images/lexusphoto1.jpg', '/images/lexusphoto2.jpg', '/images/lexusphoto3.jpg']
  },
  {
    id: 'skoda', name: 'Skoda Rapid', year: 2016, power: '90 CP', image: '/images/skoda-principal.jpg',
    descKey: 'fleet.skoda.desc',
    specsBar: [{ icon: '⛽', label: 'Diesel' }, { icon: '⚙️', label: 'Man.' }, { icon: '👤', label: '5' }, { icon: '🚗', label: 'Hatch' }],
    specs: [{ label: 'Motorizare', value: '1.4 TDI' }, { label: 'Putere', value: '90 CP' }, { label: 'Transmisie', value: 'Man. 5+1' }, { label: 'Combustibil', value: 'Diesel' }, { label: 'Consum mediu', value: '4-5L/100km' }, { label: 'Locuri', value: '5' }],
    pricing: [{ period: '1-2 zile', price: 40 }, { period: '3-4 zile', price: 35 }, { period: '6-10 zile', price: 30 }, { period: '11-20 zile', price: 25 }, { period: '21+ zile', price: 20 }],
    gallery: ['/images/skoda-principal.jpg', '/images/skodaphoto1.jpg', '/images/skodaphoto2.jpg', '/images/skodaphoto3.jpg']
  },
]

export const featuredCars = [
  { id: 'golf', name: 'VW Golf 7 GTE', subtitle: '204 CP \u00b7 5-6 L/100km \u00b7 Sport & Economie', image: '/images/golf-principal.jpg' },
  { id: 'jetta', name: 'VW Jetta', subtitle: '150 CP \u00b7 Automata \u00b7 Sedan elegant', image: '/images/jetta-principal.jpg' },
  { id: 'ford', name: 'Ford Fusion', subtitle: '188 CP \u00b7 Hybrid \u00b7 Confort maxim', image: '/images/ford-principal.jpg' },
  { id: 'rav4', name: 'Toyota RAV4', subtitle: '150 CP \u00b7 4x4 \u00b7 Diesel', image: '/images/rav4-principal.jpg' },
  { id: 'lexus', name: 'Lexus CT', subtitle: '136 CP \u00b7 Hybrid \u00b7 Lux accesibil', image: '/images/lexus-principal.jpg' },
  { id: 'skoda', name: 'Skoda Rapid', subtitle: '90 CP \u00b7 Diesel \u00b7 Cel mai economic', image: '/images/skoda-principal.jpg' },
]
