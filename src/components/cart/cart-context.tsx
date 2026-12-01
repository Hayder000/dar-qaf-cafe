'use client';

import * as React from 'react';
import type { CartItem, MenuItem, MenuVariant } from '@/types/cafe';
import { getMenuItemById } from '@/data/menu';
import {
  buildCartKey,
  getServerCartSnapshot,
  readStoredCart,
  subscribeCart,
  writeStoredCart,
} from '@/lib/cart-storage';

export interface ResolvedCartLine {
  cartItem: CartItem;
  menuItem: MenuItem;
  variant?: MenuVariant;
  unitPriceJod: number;
  lineTotalJod: number;
}

interface CartContextValue {
  items: CartItem[];
  resolvedLines: ResolvedCartLine[];
  totalCount: number;
  subtotalJod: number;
  isDrawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (itemId: string, variantId?: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateNote: (key: string, note: string) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = React.createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = React.useSyncExternalStore(
    subscribeCart,
    readStoredCart,
    getServerCartSnapshot
  );
  const [isDrawerOpen, setDrawerOpen] = React.useState(false);

  const addItem = React.useCallback((itemId: string, variantId?: string) => {
    const key = buildCartKey(itemId, variantId);
    const current = readStoredCart();
    const existing = current.find((line) => line.key === key);
    const next = existing
      ? current.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + 1 } : line
        )
      : [...current, { key, itemId, variantId, quantity: 1 }];
    writeStoredCart(next);
  }, []);

  const updateQuantity = React.useCallback((key: string, quantity: number) => {
    const current = readStoredCart();
    const next =
      quantity <= 0
        ? current.filter((line) => line.key !== key)
        : current.map((line) =>
            line.key === key ? { ...line, quantity } : line
          );
    writeStoredCart(next);
  }, []);

  const updateNote = React.useCallback((key: string, note: string) => {
    const current = readStoredCart();
    const next = current.map((line) =>
      line.key === key ? { ...line, note } : line
    );
    writeStoredCart(next);
  }, []);

  const removeItem = React.useCallback((key: string) => {
    const current = readStoredCart();
    writeStoredCart(current.filter((line) => line.key !== key));
  }, []);

  const clearCart = React.useCallback(() => {
    writeStoredCart([]);
  }, []);

  const resolvedLines = React.useMemo<ResolvedCartLine[]>(() => {
    const lines: ResolvedCartLine[] = [];
    for (const cartItem of items) {
      const menuItem = getMenuItemById(cartItem.itemId);
      if (!menuItem) continue;
      const variant = cartItem.variantId
        ? menuItem.variants?.find((v) => v.id === cartItem.variantId)
        : undefined;
      const unitPriceJod = menuItem.priceJod + (variant?.priceDeltaJod ?? 0);
      lines.push({
        cartItem,
        menuItem,
        variant,
        unitPriceJod,
        lineTotalJod: unitPriceJod * cartItem.quantity,
      });
    }
    return lines;
  }, [items]);

  const totalCount = React.useMemo(
    () => resolvedLines.reduce((sum, line) => sum + line.cartItem.quantity, 0),
    [resolvedLines]
  );

  const subtotalJod = React.useMemo(
    () => resolvedLines.reduce((sum, line) => sum + line.lineTotalJod, 0),
    [resolvedLines]
  );

  const value = React.useMemo<CartContextValue>(
    () => ({
      items,
      resolvedLines,
      totalCount,
      subtotalJod,
      isDrawerOpen,
      setDrawerOpen,
      addItem,
      updateQuantity,
      updateNote,
      removeItem,
      clearCart,
    }),
    [
      items,
      resolvedLines,
      totalCount,
      subtotalJod,
      isDrawerOpen,
      addItem,
      updateQuantity,
      updateNote,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = React.useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used inside CartProvider');
  }
  return ctx;
}
