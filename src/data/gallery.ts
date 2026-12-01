import type { GalleryPhoto } from '@/types/cafe';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'courtyard-morning',
    category: 'space',
    src: '/images/hero-courtyard.jpg',
    aspect: 'landscape',
    alt: {
      ar: 'حوش دار قاف الحجري المشمس تحت شجرة التين في جبل عمّان',
      en: 'Sunlit limestone courtyard under the fig tree at Dar Qaf in Jabal Amman',
    },
    caption: {
      ar: 'ضوء التاسعة صباحاً في الحوش الحجري، الدوار الأول',
      en: 'Nine a.m. courtyard sunlight beneath the fig tree',
    },
  },
  {
    id: 'espresso-arch',
    category: 'space',
    src: '/images/espresso-bar.jpg',
    aspect: 'landscape',
    alt: {
      ar: 'ركن الإسبريسو داخل القوس الحجري مع ماكينة التحضير النحاسية',
      en: 'Indoor espresso bar framed by limestone arches and walnut millwork',
    },
    caption: {
      ar: 'البار الداخلي بين الأقواس الحجرية وخشب الجوز',
      en: 'Inside the arched limestone bar room',
    },
  },
  {
    id: 'pourover-bloom',
    category: 'craft',
    src: '/images/manual-pourover.jpg',
    aspect: 'portrait',
    alt: {
      ar: 'صب الماء الساخن على القهوة المختصة في أداة V60 الخزفية',
      en: 'Pour-over coffee blooming inside a ceramic V60 dripper',
    },
    caption: {
      ar: 'الصبّ الدائري البطيء على ترشيح إثيوبيا ييرغاتشيف',
      en: 'Slow spiral bloom on our washed Ethiopian micro-lot',
    },
  },
  {
    id: 'kalita-yemen-brew',
    category: 'craft',
    src: '/images/yemen-kalita.jpg',
    aspect: 'square',
    alt: {
      ar: 'تحضير قهوة حراز اليمنية على أداة كاليتا ويف الخزفية',
      en: 'Yemen Haraz coffee brewing through a ceramic Kalita Wave dripper',
    },
    caption: {
      ar: 'تحضير قهوة حراز اليمنية بالتجفيف الطبيعي على كاليتا ويف',
      en: 'Natural Yemen Haraz brewed on Kalita Wave',
    },
  },
  {
    id: 'roastery-tray',
    category: 'craft',
    src: '/images/roastery-beans.jpg',
    aspect: 'square',
    alt: {
      ar: 'حبوب القهوة المحمصة حديثاً في صينية التبريد النحاسية',
      en: 'Freshly roasted specialty coffee beans cooling in a brass tray',
    },
    caption: {
      ar: 'تبريد دفعة تحميص يوم الأحد قبل التعبئة اليدوية',
      en: 'Sunday morning roast batch cooling prior to hand-bagging',
    },
  },
  {
    id: 'flat-white-stoneware',
    category: 'pours',
    src: '/images/flat-white-cup.jpg',
    aspect: 'square',
    alt: {
      ar: 'فنجان فلات وايت في كوب خزفي أخضر على طاولة من حجر عمّان',
      en: 'Sage stoneware flat white cup with rosetta art on Amman limestone',
    },
    caption: {
      ar: 'فلات وايت الدوار الأول في خزف دار قاف الأخضر',
      en: 'First Circle flat white poured into sage stoneware',
    },
  },
  {
    id: 'cardamom-tonic-glass',
    category: 'pours',
    src: '/images/cardamom-coldbrew.jpg',
    aspect: 'portrait',
    alt: {
      ar: 'كأس تونيك الإسبريسو بالهيل وزهر البرتقال في ظل شجرة الزيتون',
      en: 'Fluted glass of cardamom and orange blossom espresso tonic',
    },
    caption: {
      ar: 'تونيك الإسبريسو بالهيل وزهر البرتقال في ظهيرة الصيف',
      en: 'Cardamom & orange blossom espresso tonic in courtyard shade',
    },
  },
  {
    id: 'hibiscus-courtyard-glass',
    category: 'pours',
    src: '/images/hibiscus-cooler.jpg',
    aspect: 'portrait',
    alt: {
      ar: 'كأس كركديه مثلج بالتمر الهندي والنعناع أمام الأقواس الحجرية',
      en: 'Chilled hibiscus and tamarind cooler in the arched courtyard',
    },
    caption: {
      ar: 'كركديه التمر الهندي والنعناع البلدي في الحوش',
      en: 'Hibiscus, tamarind, and garden mint cooler in the courtyard',
    },
  },
  {
    id: 'morning-bake-plate',
    category: 'pours',
    src: '/images/zaatar-croissant.jpg',
    aspect: 'landscape',
    alt: {
      ar: 'كرواسون الزعتر البلدي مع اللبنة وزيت الزيتون على الحجر',
      en: 'Laminated wild zaatar croissant served beside strained labneh',
    },
    caption: {
      ar: 'كرواسون الزعتر الأردني واللبنة الطازجة كل صباح',
      en: 'Jordanian wild zaatar croissant and labneh baked each morning',
    },
  },
];
