import type { UIKey } from '../i18n/ui';

export interface CategoryContent {
  id: string;
  slug: { tr: string; en: string };
  nameKey: Extract<UIKey, `cat.${string}`>;
  hero: string;
  gallery: string[];
  kicker: { tr: string; en: string };
  lede: { tr: string; en: string };
  body: { tr: string; en: string };
  fabricsTitle: { tr: string; en: string };
  fabrics: Array<{ tr: string; en: string }>;
}

export const categories: CategoryContent[] = [
  {
    id: 'curtains',
    slug: { tr: 'perdeler', en: 'curtains' },
    nameKey: 'cat.curtains',
    hero: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615875474908-f403116f5287?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Koleksiyon', en: 'Collection' },
    lede: {
      tr: 'Her pencereye özel, el emeği perdeler.',
      en: 'Hand-crafted curtains, tailored to every window.',
    },
    body: {
      tr: 'İnce ketenden ağır kadifeye; atölyemizde sipariş üzerine, milimetrik hassasiyetle dikilir. Kumaş, astar, drape sistemi ve raylar seçiminize göre özelleştirilir.',
      en: 'From fine linen to heavy velvet; sewn to order in our atelier with millimetric precision. Fabric, lining, drape system and tracks are all customised to your choice.',
    },
    fabricsTitle: { tr: 'Kumaş Ailesi', en: 'Fabric Family' },
    fabrics: [
      { tr: 'Keten', en: 'Linen' },
      { tr: 'Pamuk', en: 'Cotton' },
      { tr: 'Kadife', en: 'Velvet' },
      { tr: 'İpek Karışım', en: 'Silk Blend' },
      { tr: 'Şönil', en: 'Chenille' },
    ],
  },
  {
    id: 'sheers',
    slug: { tr: 'tuller', en: 'sheers' },
    nameKey: 'cat.sheers',
    hero: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1597218868981-1b68e15f0065?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Koleksiyon', en: 'Collection' },
    lede: {
      tr: 'Işığı süzen, mekânı yumuşatan tüller.',
      en: 'Sheers that filter the light and soften the room.',
    },
    body: {
      tr: 'Gün ışığını şiirsel bir perdeye dönüştüren ince dokumalar. Brode, örme ve düz varyantlarla; sade, romantik veya çağdaş — odanızın ruhuna göre.',
      en: 'Delicate weaves that turn daylight into a poem. Embroidered, knit or plain — refined, romantic or contemporary, to suit your room.',
    },
    fabricsTitle: { tr: 'Doku Ailesi', en: 'Weave Family' },
    fabrics: [
      { tr: 'Brode', en: 'Embroidered' },
      { tr: 'Örme', en: 'Knit' },
      { tr: 'Voil', en: 'Voile' },
      { tr: 'Organze', en: 'Organza' },
      { tr: 'Etamin', en: 'Etamine' },
    ],
  },
  {
    id: 'zebra',
    slug: { tr: 'zebra-perde', en: 'zebra-blinds' },
    nameKey: 'cat.zebra',
    hero: 'https://images.unsplash.com/photo-1618221118493-9cfa1a1c00da?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1616596871080-e0f8a3d47b20?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Fonksiyonel', en: 'Functional' },
    lede: {
      tr: 'Işık, dokunarak ayarlanır.',
      en: 'Light, adjusted with a touch.',
    },
    body: {
      tr: 'Çift katmanlı dokumanın incelikli oyunu: ister tamamen kapat, ister yumuşak bir filtreye dönüştür. Ofisten yatak odasına, zamansız bir çözüm.',
      en: 'The subtle play of a double-layer weave: fully close, or turn into a gentle filter. A timeless solution, from the office to the bedroom.',
    },
    fabricsTitle: { tr: 'Seçenekler', en: 'Options' },
    fabrics: [
      { tr: 'Düz', en: 'Plain' },
      { tr: 'Desenli', en: 'Patterned' },
      { tr: 'Blackout', en: 'Blackout' },
      { tr: 'Motorlu', en: 'Motorised' },
    ],
  },
  {
    id: 'roller',
    slug: { tr: 'stor-jaluzi', en: 'roller-blinds' },
    nameKey: 'cat.roller',
    hero: 'https://images.unsplash.com/photo-1598928636135-d146006ff4be?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1617098474202-0d0d7f60c56b?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Mimari', en: 'Architectural' },
    lede: {
      tr: 'Sade geometri, pürüzsüz çalışma.',
      en: 'Clean geometry, silent operation.',
    },
    body: {
      tr: 'Minimal mekânların imza detayı. Alüminyum jaluzi veya kumaş stor; manuel ya da motorlu kurulum. Pencere içi ve pencere üstü montaj seçenekleri.',
      en: 'The signature detail of a minimalist space. Aluminium venetian or fabric roller; manual or motorised. Inside- and outside-mount options.',
    },
    fabricsTitle: { tr: 'Seri', en: 'Range' },
    fabrics: [
      { tr: 'Kumaş Stor', en: 'Fabric Roller' },
      { tr: 'Alüminyum Jaluzi 25mm', en: 'Aluminium 25mm' },
      { tr: 'Alüminyum Jaluzi 50mm', en: 'Aluminium 50mm' },
      { tr: 'Ahşap Jaluzi', en: 'Wooden Venetian' },
      { tr: 'Blackout', en: 'Blackout' },
    ],
  },
  {
    id: 'pleated',
    slug: { tr: 'plise', en: 'pleated' },
    nameKey: 'cat.pleated',
    hero: 'https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1587502536263-839c29efc10f?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1617098474202-0d0d7f60c56b?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Mimari', en: 'Architectural' },
    lede: {
      tr: 'Akordiyon gibi katlanır, mekânı özgür bırakır.',
      en: 'Folds like an accordion, lets the space breathe.',
    },
    body: {
      tr: 'Eğik tavanlar, çatı katı pencereleri ve alışılmadık geometriler için ideal. Plise katmanları istediğiniz yüksekliğe konumlanır; ince çerçeve rengi mekâna kaybolur.',
      en: 'Perfect for sloped ceilings, attic windows and unconventional geometries. Pleated layers sit at any height; the slim frame disappears into the wall.',
    },
    fabricsTitle: { tr: 'Seçenekler', en: 'Options' },
    fabrics: [
      { tr: 'Işık Geçiren', en: 'Light Filtering' },
      { tr: 'Yarı Saydam', en: 'Semi-translucent' },
      { tr: 'Blackout', en: 'Blackout' },
      { tr: 'Gümüş Kaplı', en: 'Silver-coated' },
    ],
  },
  {
    id: 'accessories',
    slug: { tr: 'aksesuar', en: 'accessories' },
    nameKey: 'cat.accessories',
    hero: 'https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=2400&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1600&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1600&q=80',
    ],
    kicker: { tr: 'Detay', en: 'Detail' },
    lede: {
      tr: 'Perdeyi perde yapan minik ayrıntılar.',
      en: 'The small details that make a curtain a curtain.',
    },
    body: {
      tr: 'Pirinç kornişler, sade halka sistemleri, gizli raylar, taş etek ağırlıkları ve el yapımı bağlama kordonları. Siz dokunana kadar fark edilmeyen, dokunduğunuzda kaliteyi hissedeceğiniz parçalar.',
      en: 'Brass rods, minimal ring systems, concealed tracks, stone hem weights and hand-woven tiebacks. Pieces you only notice when you touch them — and then you feel the quality.',
    },
    fabricsTitle: { tr: 'Aile', en: 'Family' },
    fabrics: [
      { tr: 'Pirinç Korniş', en: 'Brass Rod' },
      { tr: 'Gizli Ray', en: 'Concealed Track' },
      { tr: 'Halka & Klips', en: 'Ring & Clip' },
      { tr: 'Bağlama Kordonu', en: 'Tieback' },
      { tr: 'Etek Ağırlığı', en: 'Hem Weight' },
    ],
  },
];

export function findCategoryBySlug(slug: string, lang: 'tr' | 'en'): CategoryContent | undefined {
  return categories.find((c) => c.slug[lang] === slug);
}
