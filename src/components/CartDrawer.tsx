import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import type { CartItem } from '../types/marketplace';
import {
  calculateCartTotals,
  formatCurrency,
  FREE_SHIPPING_THRESHOLD,
} from '../utils/marketplaceLogic';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, color: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, color: string, size: string) => void;
  onViewCartPage: () => void;
  onContinueShopping: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onViewCartPage,
  onContinueShopping,
}) => {
  if (!isOpen) return null;

  const totals = calculateCartTotals(items, '', 'standard');
  const progressPercent = Math.min(
    100,
    Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="w-full max-w-md bg-white h-full flex flex-col border-l border-[#E5E5E0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E5E0]">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-lg font-bold text-[#171717]">Shopping Bag</h2>
            <span className="text-xs font-medium text-[#6B6B68] tabular-nums">
              ({totals.itemCount})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="h-9 w-9 rounded-md border border-[#E5E5E0] flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-[#F7F7F5] border-b border-[#E5E5E0]">
            <div className="flex items-center justify-between text-xs text-[#171717] mb-1.5">
              {totals.freeShippingRemaining > 0 ? (
                <span>
                  Add <strong className="tabular-nums">{formatCurrency(totals.freeShippingRemaining)}</strong> more for free delivery
                </span>
              ) : (
                <span className="text-[#0A5C3B] font-medium">
                  Unlocked complimentary standard delivery
                </span>
              )}
              <span className="tabular-nums text-[#6B6B68]">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#E5E5E0] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#0A5C3B] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Item List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5E5E0]">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-14 h-14 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#6B6B68]" />
              </div>
              <h3 className="font-display text-base font-semibold text-[#171717]">
                Your bag is empty
              </h3>
              <p className="text-sm text-[#6B6B68] mt-1 max-w-xs">
                Explore curated arrivals across fashion, acoustic tech, and living objects.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContinueShopping();
                }}
                className="mt-6 px-5 py-2.5 rounded-md bg-[#0A5C3B] text-white text-sm font-medium hover:bg-[#D9411E] transition-colors"
              >
                Explore Marketplace
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                className="py-4 flex gap-4"
              >
                <div className="w-20 h-20 rounded-md overflow-hidden bg-[#EFEFED] border border-[#E5E5E0] shrink-0">
                  <ProductVisual visual={item.visual} alt={item.title} />
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-display text-sm font-semibold text-[#171717] leading-snug line-clamp-2">
                        {item.title}
                      </h4>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.productId, item.selectedColor, item.selectedSize)
                        }
                        aria-label={`Remove ${item.title}`}
                        className="text-[#8A8A86] hover:text-[#D9411E] p-1 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6B6B68] mt-0.5">
                      {item.selectedColor} · {item.selectedSize}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#E5E5E0] rounded-md h-8">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(
                            item.productId,
                            item.selectedColor,
                            item.selectedSize,
                            -1
                          )
                        }
                        aria-label={`Decrease quantity for ${item.title}`}
                        className="w-7 h-full flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(
                            item.productId,
                            item.selectedColor,
                            item.selectedSize,
                            1
                          )
                        }
                        aria-label={`Increase quantity for ${item.title}`}
                        className="w-7 h-full flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#171717] tabular-nums">
                      {formatCurrency(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-[#E5E5E0] bg-[#F7F7F5] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#525250]">Subtotal</span>
              <span className="font-display text-base font-bold text-[#171717] tabular-nums">
                {formatCurrency(totals.subtotal)}
              </span>
            </div>
            <p className="text-xs text-[#6B6B68]">
              Taxes and promotional codes calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewCartPage();
                }}
                className="h-11 rounded-md border border-[#0A5C3B] bg-white text-[#0A5C3B] text-sm font-semibold hover:bg-[#EFEFED] transition-colors whitespace-nowrap"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onViewCartPage();
                }}
                className="h-11 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] transition-colors whitespace-nowrap"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
