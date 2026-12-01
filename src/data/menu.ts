import type { MenuItem } from '@/types/cafe';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'cardamom-cortado',
    slug: 'cardamom-cortado',
    category: 'espresso',
    name: {
      ar: 'كورتادو بالهيل الأخضر',
      en: 'Green Cardamom Cortado',
    },
    description: {
      ar: 'جرعة إسبريسو مزدوجة من بن دار قاف مع حليب مبخر ناعم ولمسة هيل مطحون طازج.',
      en: 'Double house espresso balanced with velvety steamed milk and freshly cracked green cardamom.',
    },
    tastingNotes: {
      ar: 'هيل أخضر • كاكاو محمص • كراميل',
      en: 'Green cardamom, toasted cacao, caramel',
    },
    priceJod: 3.25,
    dietary: [],
    variants: [
      {
        id: 'whole-milk',
        label: { ar: 'حليب طازج', en: 'Whole milk' },
        priceDeltaJod: 0,
      },
      {
        id: 'oat-milk',
        label: { ar: 'حليب الشوفان', en: 'Oat milk' },
        priceDeltaJod: 0.5,
      },
      {
        id: 'decaf-oat',
        label: { ar: 'منزوع الكافيين + شوفان', en: 'Decaf + Oat milk' },
        priceDeltaJod: 0.5,
      },
    ],
    featured: true,
    available: true,
    image: '/images/espresso-bar.jpg',
    imageAlt: {
      ar: 'ركن الإسبريسو في مقهى دار قاف بجبل عمّان',
      en: 'Espresso bar counter inside Dar Qaf in Jabal Amman',
    },
  },
  {
    id: 'amman-flat-white',
    slug: 'amman-flat-white',
    category: 'espresso',
    name: {
      ar: 'فلات وايت الدوار الأول',
      en: 'First Circle Flat White',
    },
    description: {
      ar: 'إسبريسو متوازن من محصول كولومبي مغسول مع رغوة حليب مخملية رقيقة.',
      en: 'Balanced washed Colombian espresso finished with fine, silky microfoam.',
    },
    tastingNotes: {
      ar: 'بندق محمص • شوكولاتة داكنة • قصب السكر',
      en: 'Roasted hazelnut, dark chocolate, cane sugar',
    },
    priceJod: 3.0,
    dietary: [],
    variants: [
      {
        id: 'regular',
        label: { ar: 'حليب طازج', en: 'Whole milk' },
        priceDeltaJod: 0,
      },
      {
        id: 'oat',
        label: { ar: 'حليب الشوفان', en: 'Oat milk' },
        priceDeltaJod: 0.5,
      },
    ],
    featured: false,
    available: true,
    image: '/images/hero-courtyard.jpg',
    imageAlt: {
      ar: 'فنجان فلات وايت في الحوش الحجري لدار قاف',
      en: 'Flat white cup on a limestone courtyard table at Dar Qaf',
    },
  },
  {
    id: 'decaf-oat-latte',
    slug: 'decaf-oat-latte',
    category: 'espresso',
    name: {
      ar: 'لاتيه منزوع الكافيين بحليب الشوفان',
      en: 'Swiss-Water Decaf Oat Latte',
    },
    description: {
      ar: 'بن كولومبي منزوع الكافيين بالماء السويسري مع حليب الشوفان المبخر برفق.',
      en: 'Swiss-water decaffeinated Colombian espresso steamed gently with creamy oat milk.',
    },
    tastingNotes: {
      ar: 'لوز • شوكولاتة بالحليب • خالٍ من المنبهات',
      en: 'Toasted almond, milk chocolate, calm finish',
    },
    priceJod: 3.5,
    dietary: ['vegan', 'dairy-free', 'gluten-free', 'decaf'],
    featured: false,
    available: true,
    image: '/images/espresso-bar.jpg',
    imageAlt: {
      ar: 'تحضير لاتيه منزوع الكافيين في دار قاف',
      en: 'Decaf oat latte service at Dar Qaf espresso bar',
    },
  },
  {
    id: 'ethiopia-v60',
    slug: 'ethiopia-v60',
    category: 'manual-brew',
    name: {
      ar: 'ترشيح يدوي: إثيوبيا ييرغاتشيف (V60)',
      en: 'Ethiopia Yirgacheffe Pour-Over (V60)',
    },
    description: {
      ar: 'قهوة إثيوبية مغسولة على ارتفاع ٢٠٥٠ متراً، تُرشح يدوياً ببطء لإبراز نقاء الزهور والحمضيات.',
      en: 'High-altitude washed Ethiopian micro-lot hand-poured over V60 for delicate floral clarity.',
    },
    tastingNotes: {
      ar: 'ياسمين • برغموت • مشمش ناضج',
      en: 'Jasmine blossom, bergamot, ripe apricot',
    },
    priceJod: 4.0,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    variants: [
      {
        id: 'hot',
        label: { ar: 'ساخن', en: 'Hot pour-over' },
        priceDeltaJod: 0,
      },
      {
        id: 'iced',
        label: { ar: 'مثلج (فلاش)', en: 'Flash-chilled iced' },
        priceDeltaJod: 0.25,
      },
    ],
    featured: true,
    available: true,
    image: '/images/manual-pourover.jpg',
    imageAlt: {
      ar: 'صب القهوة المختصة بالترشيح اليدوي V60',
      en: 'Hand-poured V60 filter coffee over a glass carafe',
    },
  },
  {
    id: 'yemen-haraz-kalita',
    slug: 'yemen-haraz-kalita',
    category: 'manual-brew',
    name: {
      ar: 'كاليتا ويف: حراز اليمن (تجفيف طبيعي)',
      en: 'Yemen Haraz Kalita Wave (Natural)',
    },
    description: {
      ar: 'محصول جبلي نادر من حراز مجفف على الأسطح، بقوام غني وحلاوة التين المجفف.',
      en: 'Terrace-dried heirloom coffee from Haraz, brewed on Kalita Wave for syrupy fig sweetness.',
    },
    tastingNotes: {
      ar: 'تين مجفف • تمر • توابل دافئة',
      en: 'Dried fig, Medjool date, warm spice',
    },
    priceJod: 4.75,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    featured: false,
    available: true,
    image: '/images/manual-pourover.jpg',
    imageAlt: {
      ar: 'ترشيح قهوة حراز اليمنية يدوياً',
      en: 'Manual pour-over of Yemen Haraz coffee',
    },
  },
  {
    id: 'rose-sage-infusion',
    slug: 'rose-sage-infusion',
    category: 'manual-brew',
    name: {
      ar: 'منقوع الميرمية والورد الشامي الدافئ',
      en: 'Damask Rose & Wild Sage Infusion',
    },
    description: {
      ar: 'أوراق ميرمية برية من تلال عجلون مع بتلات الورد الشامي وعسل الزعتر.',
      en: 'Wild Ajloun mountain sage steeped with Damask rose petals and a touch of blossom.',
    },
    tastingNotes: {
      ar: 'ميرمية برية • ورد • خالٍ من الكافيين',
      en: 'Wild sage, rose petal, soothing herbal finish',
    },
    priceJod: 2.75,
    dietary: ['vegan', 'dairy-free', 'gluten-free', 'caffeine-free'],
    featured: false,
    available: true,
    image: '/images/hero-courtyard.jpg',
    imageAlt: {
      ar: 'منقوع أعشاب دافئ في الحوش العمّاني',
      en: 'Warm herbal infusion served in the stone courtyard',
    },
  },
  {
    id: 'cardamom-orange-tonic',
    slug: 'cardamom-orange-tonic',
    category: 'cold-signature',
    name: {
      ar: 'تونيك الإسبريسو بالهيل وزهر البرتقال',
      en: 'Cardamom & Orange Blossom Espresso Tonic',
    },
    description: {
      ar: 'إسبريسو مزدوج مبرد على تونيك فوار مع خلاصة زهر البرتقال وقشر البرتقال الطازج.',
      en: 'Chilled double espresso layered over crisp tonic water, orange blossom mist, and fresh peel.',
    },
    tastingNotes: {
      ar: 'زهر برتقال • حمضيات • هيل بارد',
      en: 'Orange blossom, bright citrus, crisp cardamom',
    },
    priceJod: 3.75,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    featured: true,
    available: true,
    image: '/images/cardamom-coldbrew.jpg',
    imageAlt: {
      ar: 'كوب تونيك الإسبريسو بالهيل وزهر البرتقال على طاولة حجرية',
      en: 'Tall glass of iced cardamom orange blossom espresso tonic',
    },
  },
  {
    id: 'cold-brew-cascara',
    slug: 'cold-brew-cascara',
    category: 'cold-signature',
    name: {
      ar: 'كولد برو ١٨ ساعة مع شراب الكاسكارا',
      en: '18-Hour Cascara Cold Brew',
    },
    description: {
      ar: 'تخمير بارد بطيء مع نقيع قشور البن المجففة لانتعاش فاكهي خفيف.',
      en: 'Slow-steeped cold brew brightened with aromatic coffee-cherry cascara reduction.',
    },
    tastingNotes: {
      ar: 'كركديه • خوخ • شوكولاتة ناعمة',
      en: 'Hibiscus, stone fruit, smooth cacao',
    },
    priceJod: 3.5,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    featured: false,
    available: true,
    image: '/images/cardamom-coldbrew.jpg',
    imageAlt: {
      ar: 'مشروب كولد برو بارد في دار قاف',
      en: 'Chilled 18-hour cascara cold brew glass',
    },
  },
  {
    id: 'iced-tamarind-hibiscus',
    slug: 'iced-tamarind-hibiscus',
    category: 'cold-signature',
    name: {
      ar: 'كركديه مثلج بالتمر الهندي والنعناع',
      en: 'Iced Hibiscus & Tamarind Cooler',
    },
    description: {
      ar: 'شراب بارد خالٍ من الكافيين من زهور الكركديه المنقوعة والتمر الهندي والنعناع البلدي.',
      en: 'Caffeine-free botanical cooler steeped with crimson hibiscus, tamarind, and garden mint.',
    },
    tastingNotes: {
      ar: 'كركديه حامض • تمر هندي • نعناع طازج',
      en: 'Tart hibiscus, tangy tamarind, fresh mint',
    },
    priceJod: 3.0,
    dietary: ['vegan', 'dairy-free', 'gluten-free', 'caffeine-free'],
    featured: false,
    available: true,
    image: '/images/cardamom-coldbrew.jpg',
    imageAlt: {
      ar: 'كركديه مثلج منعش خالٍ من الكافيين',
      en: 'Chilled botanical hibiscus cooler on limestone',
    },
  },
  {
    id: 'cardamom-pistachio-knot',
    slug: 'cardamom-pistachio-knot',
    category: 'pastries',
    name: {
      ar: 'لفافة الصباح بالهيل والفستق الحلبي',
      en: 'Cardamom & Pistachio Morning Knot',
    },
    description: {
      ar: 'عجينة مخمرة ببطء مع زبدة طبيعية وهيل مطحون وفستق حلبي محمص.',
      en: 'Slow-fermented brioche knot swirled with butter, crushed cardamom, and roasted Aleppo pistachio.',
    },
    tastingNotes: {
      ar: 'فستق حلبي • هيل دافئ • قشرة ذهبية',
      en: 'Roasted pistachio, warm cardamom, flaky crumb',
    },
    priceJod: 3.25,
    dietary: [],
    featured: true,
    available: true,
    image: '/images/pistachio-pastry.jpg',
    imageAlt: {
      ar: 'لفافة مخبوزة طازجة بالهيل والفستق الحلبي على صحن خزفي',
      en: 'Freshly baked cardamom pistachio knot on speckled stoneware',
    },
  },
  {
    id: 'olive-fig-cake',
    slug: 'olive-fig-cake',
    category: 'pastries',
    name: {
      ar: 'كيكة زيت الزيتون البكر والتين المجفف',
      en: 'Ajloun Olive Oil & Fig Cake',
    },
    description: {
      ar: 'كيكة نباتية بدقيق اللوز وزيت زيتون بكر من عجلون مع قطع التين وسمسم محمص.',
      en: 'Plant-based almond-flour loaf baked with Ajloun extra-virgin olive oil, figs, and toasted sesame.',
    },
    tastingNotes: {
      ar: 'زيت زيتون • تين • لوز محمص',
      en: 'Fruity olive oil, sweet fig, toasted almond',
    },
    priceJod: 3.5,
    dietary: ['vegan', 'dairy-free', 'gluten-free', 'caffeine-free'],
    featured: false,
    available: true,
    image: '/images/pistachio-pastry.jpg',
    imageAlt: {
      ar: 'شريحة كيكة زيت الزيتون والتين خالية من الغلوتين والألبان',
      en: 'Slice of olive oil and fig almond cake on ceramic plate',
    },
  },
  {
    id: 'zaatar-croissant',
    slug: 'zaatar-croissant',
    category: 'pastries',
    name: {
      ar: 'كرواسون الزعتر البلدي واللبنة',
      en: 'Wild Zaatar & Labneh Croissant',
    },
    description: {
      ar: 'كرواسون مورّق محشو بلبنة بلدية كريمية ومغطى بالزعتر الأردني والسمسم.',
      en: 'Flaky laminated croissant filled with strained labneh and dusted with Jordanian wild zaatar.',
    },
    tastingNotes: {
      ar: 'زعتر بلدي • سمسم • زبدة فرنسية',
      en: 'Wild thyme zaatar, sesame, cultured butter',
    },
    priceJod: 2.75,
    dietary: [],
    featured: false,
    available: true,
    image: '/images/pistachio-pastry.jpg',
    imageAlt: {
      ar: 'معجنات طازجة بالزعتر من مخبز دار قاف',
      en: 'Morning zaatar bakery pastry from Dar Qaf',
    },
  },
  {
    id: 'jabal-amman-blend-250g',
    slug: 'jabal-amman-blend-250g',
    category: 'beans',
    name: {
      ar: 'خلطة جبل عمّان للتحميص المتوسط (٢٥٠ غ)',
      en: 'Jabal Amman House Blend (250g)',
    },
    description: {
      ar: 'مزيج من البرازيل وكولومبيا محمص أسبوعياً للإسبريسو والموكا والقهوة التركية المختصة.',
      en: 'Weekly roasted Brazil & Colombia blend crafted for syrupy espresso, moka pot, or specialty Turkish.',
    },
    tastingNotes: {
      ar: 'شوكولاتة داكنة • لوز محمص • توفي',
      en: 'Dark chocolate, roasted almond, butter toffee',
    },
    priceJod: 9.5,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    variants: [
      {
        id: 'whole-bean',
        label: { ar: 'حبوب كاملة', en: 'Whole bean' },
        priceDeltaJod: 0,
      },
      {
        id: 'espresso-grind',
        label: { ar: 'طحن إسبريسو', en: 'Espresso grind' },
        priceDeltaJod: 0,
      },
      {
        id: 'v60-grind',
        label: { ar: 'طحن ترشيح V60', en: 'Filter V60 grind' },
        priceDeltaJod: 0,
      },
    ],
    featured: false,
    available: true,
    image: '/images/roastery-beans.jpg',
    imageAlt: {
      ar: 'حبوب قهوة محمصة طازجة وأكياس تحميص دار قاف',
      en: 'Freshly roasted coffee beans and bags at Dar Qaf roastery',
    },
  },
  {
    id: 'ethiopia-single-origin-250g',
    slug: 'ethiopia-single-origin-250g',
    category: 'beans',
    name: {
      ar: 'حبوب إثيوبيا قوجي، تحميص فاتح للترشيح (٢٥٠ غ)',
      en: 'Ethiopia Guji Filter Roast (250g)',
    },
    description: {
      ar: 'كيس حبوب أحادي المصدر محمص بدرجة فاتحة مثالي للـ V60 والكيمكس.',
      en: 'Lightly roasted single-origin bag tailored for clean V60, Chemex, and AeroPress brews.',
    },
    tastingNotes: {
      ar: 'خوخ أبيض • شاي أسود • زهر الليمون',
      en: 'White peach, black tea, lemon blossom',
    },
    priceJod: 11.5,
    dietary: ['vegan', 'dairy-free', 'gluten-free'],
    variants: [
      {
        id: 'whole-bean',
        label: { ar: 'حبوب كاملة', en: 'Whole bean' },
        priceDeltaJod: 0,
      },
      {
        id: 'filter-grind',
        label: { ar: 'طحن ترشيح يدوي', en: 'Pour-over grind' },
        priceDeltaJod: 0,
      },
    ],
    featured: false,
    available: true,
    image: '/images/roastery-beans.jpg',
    imageAlt: {
      ar: 'أكياس حبوب القهوة المختصة من محمصة دار قاف',
      en: 'Single-origin specialty roasted coffee beans at Dar Qaf',
    },
  },
];

export function getMenuItemById(id: string): MenuItem | undefined {
  return MENU_ITEMS.find((item) => item.id === id);
}

export function getFeaturedMenuItems(): MenuItem[] {
  return MENU_ITEMS.filter((item) => item.featured);
}
