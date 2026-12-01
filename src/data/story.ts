import type { LocalizedText, OriginLot } from '@/types/cafe';

export interface StoryChapter {
  id: string;
  marker: string;
  title: LocalizedText;
  body: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
}

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'stone-house',
    marker: '١٩٥٤ / 1954',
    title: {
      ar: 'بيت الحجر الأبيض في الدوار الأول',
      en: 'The 1954 Limestone Townhouse',
    },
    body: {
      ar: 'شُيّد هذا الطابق الأرضي في منتصف الخمسينيات من حجر عجلون الجيري الأبيض. عند ترميمه، أبقينا على الأقواس الأصلية وبلاط السجادة العمّاني الملوّن وشجرة التين المعمّرة في الحوش الخلفي.',
      en: 'Built in the mid-1950s from pale Ajloun limestone, the ground floor retains its original arches, patterned Amman cement tiles, and the mature fig tree shading the back courtyard.',
    },
    image: '/images/hero-courtyard.jpg',
    imageAlt: {
      ar: 'الحوش الحجري وشجرة التين في دار قاف بجبل عمّان',
      en: 'Restored limestone courtyard beneath the fig tree at Dar Qaf',
    },
  },
  {
    id: 'small-batch',
    marker: '٠٠٢ / Roastery',
    title: {
      ar: 'تحميص دفعات صغيرة كل أحد وأربعاء',
      en: 'Small-Batch Roasting Twice Weekly',
    },
    body: {
      ar: 'لا نحتفظ بمخزون طويل؛ نحمص كميات محدودة في ركن التحميص الصغير لنضمن وصول القهوة إلى الفنجان في ذروة نضجها العطري، مع توضيح تاريخ التحميص على كل كيس.',
      en: 'Rather than warehousing beans for months, we roast small 6 kg batches every Sunday and Wednesday so each espresso and filter pour peaks naturally in the cup.',
    },
    image: '/images/roastery-beans.jpg',
    imageAlt: {
      ar: 'حبوب القهوة المحمصة في صينية التبريد النحاسية',
      en: 'Freshly roasted coffee beans in a brushed brass cooling tray',
    },
  },
  {
    id: 'levantine-bar',
    marker: '٠٠٣ / Craft',
    title: {
      ar: 'لقاء القهوة المختصة بنكهات الشام',
      en: 'Specialty Extraction Meets Levantine Botanicals',
    },
    body: {
      ar: 'إلى جانب الترشيح الكلاسيكي، نُعِدّ منقوعات موسمية بالهيل الأخضر وزهر البرتقال والميرمية البرية، ونخبز يومياً معجنات الفستق والزعتر دون إضافات صناعية.',
      en: 'Alongside clean single-origin filter brews, our bar pairs precision espresso with green cardamom, orange blossom mist, wild Ajloun sage, and daily small-batch Levantine pastries.',
    },
    image: '/images/manual-pourover.jpg',
    imageAlt: {
      ar: 'تحضير القهوة بالترشيح اليدوي على رخام دار قاف',
      en: 'Barista hand-pouring a V60 filter brew at Dar Qaf',
    },
  },
];

export const ORIGIN_LOTS: OriginLot[] = [
  {
    id: 'yirgacheffe',
    country: { ar: 'إثيوبيا', en: 'Ethiopia' },
    region: { ar: 'يدو، ييرغاتشيف', en: 'Idido, Yirgacheffe' },
    process: { ar: 'مغسول تقليدياً', en: 'Traditional Washed' },
    notes: {
      ar: 'ياسمين • برغموت • مشمش',
      en: 'Jasmine, bergamot, apricot',
    },
    altitude: '2,050m',
  },
  {
    id: 'haraz',
    country: { ar: 'اليمن', en: 'Yemen' },
    region: { ar: 'جبال حراز', en: 'Haraz Mountains' },
    process: { ar: 'تجفيف طبيعي على الأسطح', en: 'Rooftop Natural' },
    notes: {
      ar: 'تين مجفف • تمر • كاكاو',
      en: 'Dried fig, date, dark cacao',
    },
    altitude: '2,200m',
  },
  {
    id: 'huila',
    country: { ar: 'كولومبيا', en: 'Colombia' },
    region: { ar: 'سان أغوستين، هويلا', en: 'San Agustín, Huila' },
    process: {
      ar: 'مغسول + منزوع الكافيين بالماء',
      en: 'Washed & Swiss-Water Decaf',
    },
    notes: {
      ar: 'بندق محمص • قصب السكر • شوكولاتة',
      en: 'Roasted hazelnut, cane sugar, milk chocolate',
    },
    altitude: '1,800m',
  },
];
