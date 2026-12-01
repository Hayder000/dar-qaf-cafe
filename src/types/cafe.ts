import type { AppLocale } from '@/i18n/routing';

export type LocalizedText = Record<AppLocale, string>;

export type MenuCategory =
  'espresso' | 'manual-brew' | 'cold-signature' | 'pastries' | 'beans';

export type DietaryTag =
  'vegan' | 'dairy-free' | 'gluten-free' | 'decaf' | 'caffeine-free';

export interface MenuVariant {
  id: string;
  label: LocalizedText;
  priceDeltaJod: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  category: MenuCategory;
  name: LocalizedText;
  description: LocalizedText;
  tastingNotes: LocalizedText;
  priceJod: number;
  dietary: DietaryTag[];
  variants?: MenuVariant[];
  featured?: boolean;
  available: boolean;
  image: string;
  imageAlt: LocalizedText;
}

export interface CartItem {
  key: string;
  itemId: string;
  variantId?: string;
  quantity: number;
  note?: string;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export interface OrderCustomerDetails {
  name: string;
  phone: string;
  fulfillment: FulfillmentMethod;
  neighborhood: string;
  pickupWindow: string;
  notes: string;
}

export interface GalleryPhoto {
  id: string;
  category: 'space' | 'craft' | 'pours';
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface OriginLot {
  id: string;
  country: LocalizedText;
  region: LocalizedText;
  process: LocalizedText;
  notes: LocalizedText;
  altitude: string;
}
