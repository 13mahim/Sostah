import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import type { CartItem, Order, Product } from '../types/marketplace';
import { calculateCartTotals, formatCurrency } from '../utils/marketplaceLogic';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface CartPageProps {
  items: CartItem[];
  recommendedProducts: Product[];
  wishlistIds: string[];
  onUpdateQuantity: (productId: string, color: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, color: string, size: string) => void;
  onContinueShopping: () => void;
  onPlaceOrder: (order: Order) => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onViewOrderAccount: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  items,
  recommendedProducts,
  wishlistIds,
  onUpdateQuantity,
  onRemoveItem,
  onContinueShopping,
  onPlaceOrder,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onViewOrderAccount,
}) => {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'Card' | 'Cash on Delivery'>('Card');
  const [recipientName, setRecipientName] = useState('Rakin Al-Mubin');
  const [recipientPhone, setRecipientPhone] = useState('+1 (415) 890-4412');
  const [shippingAddress, setShippingAddress] = useState(
    '420 Townsend Street, Apt 5B, San Francisco, CA 94107'
  );
  const [checkoutError, setCheckoutError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const totals = calculateCartTotals(items, appliedCoupon, shippingMethod);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedCoupon(couponInput.trim());
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !recipientPhone.trim() || !shippingAddress.trim()) {
      setCheckoutError('Please complete recipient name, phone number, and delivery address.');
      return;
    }
    setCheckoutError('');
    const created: Order = {
      id: `STH-${Math.floor(10000 + Math.random() * 89999)}`,
      date: 'Nov 30, 2026',
      status: 'Confirmed',
      paymentMethod,
      shippingAddress: shippingAddress.trim(),
      items: items.map((item) => ({
        productId: item.productId,
        title: item.title,
        brand: item.brand,
        quantity: item.quantity,
        price: item.price,
        color: item.selectedColor,
        size: item.selectedSize,
        visual: item.visual,
      })),
      subtotal: totals.subtotal,
      discount: totals.discountAmount,
      shipping: totals.shippingCost,
      total: totals.total,
    };
    setConfirmedOrder(created);
    setCheckoutOpen(false);
    onPlaceOrder(created);
  };

  if (confirmedOrder) {
    return (
      <div className="bg-white min-h-[75vh] py-14 px-4">
        <div className="max-w-xl mx-auto p-8 rounded-xl border border-[#E5E5E0] bg-[#F7F7F5] space-y-6">
          <div className="flex items-center gap-3 text-[#0A5C3B]">
            <CheckCircle2 className="w-7 h-7 shrink-0" />
            <div>
              <h1 className="font-display text-2xl font-bold text-[#171717]">
                Order #{confirmedOrder.id} Confirmed
              </h1>
              <p className="text-xs text-[#6B6B68] mt-0.5">
                Preparing Shipment · {confirmedOrder.paymentMethod}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-[#E5E5E0] p-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#6B6B68]">Deliver to</span>
              <span className="font-medium text-[#171717] text-right max-w-xs">
                {confirmedOrder.shippingAddress}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B6B68]">Items</span>
              <span className="font-medium text-[#171717] tabular-nums">
                {confirmedOrder.items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[#E5E5E0] font-semibold">
              <span>Total Paid</span>
              <span className="tabular-nums">{formatCurrency(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onViewOrderAccount}
              className="flex-1 h-11 px-5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
            >
              View Order in Account
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmedOrder(null);
                onContinueShopping();
              }}
              className="flex-1 h-11 px-5 rounded-md border border-[#E5E5E0] bg-white text-[#171717] text-xs font-semibold hover:bg-[#EFEFED]"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-[75vh] pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-6 mb-8">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#171717]">
              Shopping Bag
            </h1>
            <p className="text-sm text-[#6B6B68] mt-1 tabular-nums">
              {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} in your bag
            </p>
          </div>
          <button
            type="button"
            onClick={onContinueShopping}
            className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Continue Shopping</span>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="py-20 px-6 text-center border border-[#E5E5E0] rounded-xl bg-[#F7F7F5] mb-14">
            <div className="w-16 h-16 rounded-xl bg-white border border-[#E5E5E0] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag className="w-7 h-7 text-[#0A5C3B]" />
            </div>
            <h2 className="font-display text-xl font-bold text-[#171717]">
              Your shopping bag is currently empty
            </h2>
            <p className="text-sm text-[#6B6B68] mt-2 max-w-md mx-auto">
              Browse our curated collections across fashion, acoustic hardware, and living objects.
            </p>
            <button
              type="button"
              onClick={onContinueShopping}
              className="mt-6 h-11 px-7 rounded-md bg-[#0A5C3B] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#D9411E] transition-colors"
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            {/* Cart Item List */}
            <div className="lg:col-span-8 divide-y divide-[#E5E5E0] border-t border-b border-[#E5E5E0]">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                  className="py-6 flex gap-5"
                >
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden bg-[#EFEFED] border border-[#E5E5E0] shrink-0">
                    <ProductVisual visual={item.visual} alt={item.title} />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68]">
                          {item.brand} · Sold by {item.sellerName}
                        </div>
                        <h3 className="font-display text-base font-semibold text-[#171717] mt-0.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#6B6B68] mt-1">
                          Color: {item.selectedColor} · Size: {item.selectedSize}
                        </p>
                      </div>
                      <div className="text-base font-bold text-[#171717] tabular-nums shrink-0">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-[#E5E5E0] rounded-md h-9">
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
                          className="w-9 h-full flex items-center justify-center hover:bg-[#F7F7F5]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-9 text-center text-xs font-semibold tabular-nums">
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
                          className="w-9 h-full flex items-center justify-center hover:bg-[#F7F7F5]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(item.productId, item.selectedColor, item.selectedSize)
                        }
                        className="text-xs font-medium text-[#6B6B68] hover:text-[#D9411E] inline-flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="p-6 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] space-y-6 lg:sticky lg:top-28">
                <h2 className="font-display text-lg font-bold text-[#171717]">
                  Order Summary
                </h2>

                {/* Coupon */}
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <label htmlFor="coupon-code" className="text-xs font-medium text-[#525250]">
                    Promo Code (try <span className="font-mono font-semibold">SOSTAH15</span>)
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="coupon-code"
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder="Enter promo code"
                      className="flex-1 h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-xs uppercase"
                    />
                    <button
                      type="submit"
                      className="h-10 px-4 rounded-md border border-[#171717] bg-white text-xs font-semibold text-[#171717] hover:bg-[#EFEFED]"
                    >
                      Apply
                    </button>
                  </div>
                  {totals.couponMessage && (
                    <p
                      className={`text-xs ${
                        totals.couponApplied ? 'text-[#0A5C3B]' : 'text-[#D9411E]'
                      }`}
                    >
                      {totals.couponMessage}
                    </p>
                  )}
                </form>

                {/* Shipping Estimate */}
                <div className="space-y-2 pt-2 border-t border-[#E5E5E0]">
                  <div className="text-xs font-medium text-[#525250]">
                    Shipping Method
                  </div>
                  <label className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#E5E5E0] cursor-pointer text-xs">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'standard'}
                        onChange={() => setShippingMethod('standard')}
                        className="accent-[#0A5C3B]"
                      />
                      <span>Standard Delivery (2–4 days)</span>
                    </div>
                    <span className="font-semibold tabular-nums">
                      {totals.subtotal - totals.discountAmount >= 150 ? 'Free' : '$9.00'}
                    </span>
                  </label>
                  <label className="flex items-center justify-between p-2.5 rounded-md bg-white border border-[#E5E5E0] cursor-pointer text-xs">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'express'}
                        onChange={() => setShippingMethod('express')}
                        className="accent-[#0A5C3B]"
                      />
                      <span>Express Air (1–2 days)</span>
                    </div>
                    <span className="font-semibold tabular-nums">$14.00</span>
                  </label>
                </div>

                {/* Totals */}
                <div className="space-y-2.5 pt-3 border-t border-[#E5E5E0] text-sm">
                  <div className="flex justify-between text-[#525250]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#171717]">
                      {formatCurrency(totals.subtotal)}
                    </span>
                  </div>
                  {totals.discountAmount > 0 && (
                    <div className="flex justify-between text-[#0A5C3B]">
                      <span>Promo Discount</span>
                      <span className="tabular-nums font-medium">
                        -{formatCurrency(totals.discountAmount)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#525250]">
                    <span>Estimated Shipping</span>
                    <span className="tabular-nums font-medium text-[#171717]">
                      {totals.shippingCost === 0
                        ? 'Free'
                        : formatCurrency(totals.shippingCost)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#E5E5E0] text-base font-bold text-[#171717]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatCurrency(totals.total)}</span>
                  </div>
                </div>

                {!checkoutOpen ? (
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full h-12 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <form
                    onSubmit={handleConfirmOrder}
                    className="space-y-3 pt-3 border-t border-[#E5E5E0]"
                  >
                    <h3 className="font-display text-sm font-bold text-[#171717]">
                      Delivery & Payment
                    </h3>
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Full Name"
                      aria-label="Recipient Full Name"
                      className="w-full h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-xs"
                    />
                    <input
                      type="tel"
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      placeholder="Phone Number"
                      aria-label="Recipient Phone Number"
                      className="w-full h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-xs"
                    />
                    <input
                      type="text"
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street, City, Postal Code"
                      aria-label="Delivery Address"
                      className="w-full h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-xs"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      {(['Card', 'Cash on Delivery'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`h-9 rounded-md border text-xs font-medium ${
                            paymentMethod === method
                              ? 'border-[#0A5C3B] bg-[#0A5C3B] text-white'
                              : 'border-[#E5E5E0] bg-white text-[#171717]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                    {checkoutError && (
                      <p className="text-xs text-[#D9411E]">{checkoutError}</p>
                    )}
                    <button
                      type="submit"
                      className="w-full h-11 rounded-md bg-[#D9411E] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#B83214] transition-colors"
                    >
                      Confirm Order · {formatCurrency(totals.total)}
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        )}

        {/* Recommended */}
        <section className="pt-10 border-t border-[#E5E5E0]">
          <h2 className="font-display text-2xl font-bold text-[#171717] mb-6">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.slice(0, 4).map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isWishlisted={wishlistIds.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenProduct={onOpenProduct}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
