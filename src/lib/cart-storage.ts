import type { CartItem, OrderCustomerDetails } from '@/types/cafe';

const CART_STORAGE_KEY = 'dar-qaf.cart.v1';
const ORDER_DRAFT_KEY = 'dar-qaf.order-draft.v1';
const CART_CHANGE_EVENT = 'dar-qaf:cart-change';
const DRAFT_CHANGE_EVENT = 'dar-qaf:draft-change';

const EMPTY_CART: CartItem[] = [];
let cachedRaw: string | null = null;
let cachedCart: CartItem[] = EMPTY_CART;

export const DEFAULT_ORDER_DRAFT: OrderCustomerDetails = {
  name: '',
  phone: '',
  fulfillment: 'pickup',
  neighborhood: 'jabalAmman',
  pickupWindow: 'asap',
  notes: '',
};

let cachedDraftRaw: string | null = null;
let cachedDraft: OrderCustomerDetails = DEFAULT_ORDER_DRAFT;

export function buildCartKey(itemId: string, variantId?: string): string {
  return `${itemId}::${variantId ?? 'default'}`;
}

export function readStoredCart(): CartItem[] {
  if (typeof window === 'undefined') {
    return EMPTY_CART;
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedCart;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      cachedCart = EMPTY_CART;
      return cachedCart;
    }
    cachedCart = parsed.filter(
      (entry): entry is CartItem =>
        typeof entry === 'object' &&
        entry !== null &&
        typeof (entry as CartItem).key === 'string' &&
        typeof (entry as CartItem).itemId === 'string' &&
        typeof (entry as CartItem).quantity === 'number' &&
        (entry as CartItem).quantity > 0
    );
    return cachedCart;
  } catch {
    return EMPTY_CART;
  }
}

export function getServerCartSnapshot(): CartItem[] {
  return EMPTY_CART;
}

export function writeStoredCart(items: CartItem[]): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const raw = JSON.stringify(items);
    cachedRaw = raw;
    cachedCart = items;
    window.localStorage.setItem(CART_STORAGE_KEY, raw);
    window.dispatchEvent(new Event(CART_CHANGE_EVENT));
  } catch {
    // Storage may be unavailable in private browsing modes.
  }
}

export function subscribeCart(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === CART_STORAGE_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(CART_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(CART_CHANGE_EVENT, onStoreChange);
  };
}

export function readOrderDraft(): OrderCustomerDetails {
  if (typeof window === 'undefined') {
    return DEFAULT_ORDER_DRAFT;
  }
  try {
    const raw = window.localStorage.getItem(ORDER_DRAFT_KEY);
    if (raw === cachedDraftRaw) {
      return cachedDraft;
    }
    cachedDraftRaw = raw;
    if (!raw) {
      cachedDraft = DEFAULT_ORDER_DRAFT;
      return cachedDraft;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== 'object' || parsed === null) {
      cachedDraft = DEFAULT_ORDER_DRAFT;
      return cachedDraft;
    }
    cachedDraft = {
      ...DEFAULT_ORDER_DRAFT,
      ...(parsed as Partial<OrderCustomerDetails>),
    };
    return cachedDraft;
  } catch {
    return DEFAULT_ORDER_DRAFT;
  }
}

export function getServerDraftSnapshot(): OrderCustomerDetails {
  return DEFAULT_ORDER_DRAFT;
}

export function writeOrderDraft(draft: OrderCustomerDetails): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    const raw = JSON.stringify(draft);
    cachedDraftRaw = raw;
    cachedDraft = draft;
    window.localStorage.setItem(ORDER_DRAFT_KEY, raw);
    window.dispatchEvent(new Event(DRAFT_CHANGE_EVENT));
  } catch {
    // Ignore storage quota errors.
  }
}

export function subscribeOrderDraft(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === ORDER_DRAFT_KEY) {
      onStoreChange();
    }
  };
  window.addEventListener('storage', handleStorage);
  window.addEventListener(DRAFT_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(DRAFT_CHANGE_EVENT, onStoreChange);
  };
}
