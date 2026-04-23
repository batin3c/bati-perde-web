export const languages = {
  tr: 'TR',
  en: 'EN',
} as const;

export const defaultLang = 'tr';

export const routes = {
  tr: {
    home: '/',
    products: '/urunler',
    about: '/hakkimizda',
    contact: '/iletisim',
  },
  en: {
    home: '/en/',
    products: '/en/products',
    about: '/en/about',
    contact: '/en/contact',
  },
} as const;

export const ui = {
  tr: {
    'brand': 'BATI PERDE',
    'nav.products': 'Ürünler',
    'nav.collections': 'Koleksiyon',
    'nav.about': 'Hakkımızda',
    'nav.contact': 'İletişim',
    'nav.appointment': 'Randevu Al',

    'hero.kicker': 'Yeni Sezon · 2026',
    'hero.title1': 'Sade.',
    'hero.title2': 'Zamansız.',
    'hero.sub': 'El seçimi kumaşlar. Hassas ölçü. Eve özel üretim.',
    'hero.cta': 'Koleksiyonu Keşfet',

    'marquee': 'ÜCRETSİZ KEŞİF — ÖZEL ÜRETİM — PROFESYONEL MONTAJ — İKİ NESİLLİK USTALIK',

    'categories.eyebrow': 'Koleksiyon',
    'categories.title': 'Ev, kumaşla başlar.',
    'cat.curtains': 'Perdeler',
    'cat.sheers': 'Tüller',
    'cat.zebra': 'Zebra Perde',
    'cat.roller': 'Stor & Jaluzi',
    'cat.pleated': 'Plise',
    'cat.accessories': 'Aksesuar',
    'cat.shop': 'Görüntüle',

    'editorial.kicker': 'Editoryal',
    'editorial.title': 'Işığı\nbiz tasarlarız.',
    'editorial.body': 'Her pencere bir çerçevedir. İpliğin dokusu, kumaşın düşüşü ve ışığın süzülüşü; mekânı evinize dönüştüren detaylardır.',
    'editorial.cta': 'Hikayemiz',

    'services.eyebrow': 'Hizmet',
    'services.title': 'Baştan sona, sizinleyiz.',
    'services.measure.title': 'Ücretsiz Keşif & Ölçü',
    'services.measure.body': 'Uzman ekibimiz adresinize gelir, mekânı analiz eder ve en uygun çözümü önerir.',
    'services.custom.title': 'Özel Üretim',
    'services.custom.body': 'Her perde sipariş üzerine, milimetrik hassasiyetle kendi atölyemizde üretilir.',
    'services.install.title': 'Profesyonel Montaj',
    'services.install.body': 'Kendi montaj ekibimiz kurulumu titizlikle tamamlar; siz yalnızca sonucun tadını çıkarın.',

    'about.eyebrow': 'Hakkımızda',
    'about.title': 'İki nesillik ustalık.',
    'about.body1': 'Batı Perde, yarım asra yaklaşan deneyimiyle evlere sadeliği ve zerafeti taşıyan bir aile markasıdır. Kumaşla başlayan yolculuğumuz; dikiş, ölçü ve montaj ile tek elden tamamlanır.',
    'about.body2': 'Her proje bir önceki gibi değil; her müşteri, bir sonraki tasarımımızın ilhamıdır.',

    'contact.eyebrow': 'İletişim',
    'contact.title': 'Mağazamıza bekleriz.',
    'contact.phone': 'Telefon',
    'contact.email': 'E-posta',
    'contact.address': 'Adres',
    'contact.hours': 'Çalışma Saatleri',
    'contact.hours.value': 'Pzt – Cmt · 09:00 – 19:00',
    'contact.social': 'Sosyal Medya',
    'contact.cta': 'Randevu Talep Et',

    'footer.tagline': 'El emeği. Eve özel. 1978\'den beri.',
    'footer.rights': 'Tüm hakları saklıdır.',

    'products.page.title': 'Ürünler',
    'products.page.sub': 'Her pencereye özel bir çözüm.',

    'about.page.title': 'Hakkımızda',
    'about.page.sub': '1978\'den bugüne.',

    'contact.page.title': 'İletişim',
    'contact.page.sub': 'Projeniz için ilk adımı birlikte atalım.',
  },
  en: {
    'brand': 'BATI PERDE',
    'nav.products': 'Products',
    'nav.collections': 'Collection',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.appointment': 'Book Visit',

    'hero.kicker': 'New Season · 2026',
    'hero.title1': 'Simple.',
    'hero.title2': 'Timeless.',
    'hero.sub': 'Hand-picked fabrics. Precise measurements. Tailored for your home.',
    'hero.cta': 'Explore the Collection',

    'marquee': 'FREE CONSULTATION — CUSTOM TAILORING — PROFESSIONAL INSTALLATION — TWO GENERATIONS OF CRAFT',

    'categories.eyebrow': 'Collection',
    'categories.title': 'A home begins with fabric.',
    'cat.curtains': 'Curtains',
    'cat.sheers': 'Sheers',
    'cat.zebra': 'Zebra Blinds',
    'cat.roller': 'Roller & Venetian',
    'cat.pleated': 'Pleated',
    'cat.accessories': 'Accessories',
    'cat.shop': 'View',

    'editorial.kicker': 'Editorial',
    'editorial.title': 'We design\nthe light.',
    'editorial.body': 'Every window is a frame. The weave of the thread, the fall of the fabric, the filtering of light — these are the details that turn a space into your home.',
    'editorial.cta': 'Our Story',

    'services.eyebrow': 'Services',
    'services.title': 'With you from start to finish.',
    'services.measure.title': 'Free Consultation & Measurement',
    'services.measure.body': 'Our specialists visit your home, assess the space, and recommend the perfect solution.',
    'services.custom.title': 'Custom Tailoring',
    'services.custom.body': 'Every curtain is made-to-order in our atelier, with millimetric precision.',
    'services.install.title': 'Professional Installation',
    'services.install.body': 'Our own installation team handles every detail — you simply enjoy the result.',

    'about.eyebrow': 'About',
    'about.title': 'Two generations of craft.',
    'about.body1': 'Batı Perde is a family-owned brand bringing simplicity and elegance to homes for nearly half a century. From fabric to stitching, measurement to installation — every step is handled by us.',
    'about.body2': 'No two projects are alike; every client is the inspiration for our next design.',

    'contact.eyebrow': 'Contact',
    'contact.title': 'Visit our showroom.',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.hours': 'Hours',
    'contact.hours.value': 'Mon – Sat · 09:00 – 19:00',
    'contact.social': 'Social',
    'contact.cta': 'Book a Visit',

    'footer.tagline': 'Hand-crafted. Made to measure. Since 1978.',
    'footer.rights': 'All rights reserved.',

    'products.page.title': 'Products',
    'products.page.sub': 'A solution for every window.',

    'about.page.title': 'About',
    'about.page.sub': 'From 1978 to today.',

    'contact.page.title': 'Contact',
    'contact.page.sub': 'Let\'s take the first step for your project together.',
  },
} as const;

export type Lang = keyof typeof ui;
export type UIKey = keyof typeof ui['tr'];
