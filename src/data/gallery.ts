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
    id: 'morning-bake-plate',
    category: 'pours',
    src: '/images/pistachio-pastry.jpg',
    aspect: 'landscape',
    alt: {
      ar: 'لفافة الهيل والفستق الحلبي وكيكة زيت الزيتون والتين على صحن خزفي',
      en: 'Cardamom pistachio morning knot and olive oil fig cake on stoneware',
    },
    caption: {
      ar: 'مخبوزات الصباح اليومية بالهيل والفستق وزيت زيتون عجلون',
      en: 'Daily morning bakes with Aleppo pistachio and Ajloun olive oil',
    },
  },
];
