import React, { useState } from 'react';
import { ArrowRight, Heart, Minus, Plus, Star, X } from 'lucide-react';
import type { Product } from '../types/marketplace';
import { calculateDiscountPercent, formatCurrency } from '../utils/marketplaceLogic';
import { ProductVisual } from './ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onToggleWishlist: (productId: string) => void;
  onViewFullDetails: (product: Product) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
  onViewFullDetails,
}) => {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showArtworkAngle, setShowArtworkAngle] = useState<boolean>(false);

  if (!product) return null;

  const activeColor = selectedColor || product.colors[0]?.name || 'Standard';
  const activeSize = selectedSize || product.sizes[0] || 'One Size';
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view for ${product.title}`}
    >
      <div className="relative w-full max-w-3xl bg-white rounded-xl border border-[#E5E5E0] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-20 h-9 w-9 rounded-md bg-white/95 border border-[#E5E5E0] flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Visual Column */}
        <div className="bg-[#EFEFED] flex flex-col">
          <div className="aspect-[4/3] md:aspect-auto md:flex-1 w-full">
            <ProductVisual
              visual={product.visual}
              alt={product.title}
              forceArtwork={showArtworkAngle}
              className="w-full h-full"
            />
          </div>
          {product.visual.primaryImage && (
            <div className="flex items-center gap-2 p-3 border-t border-[#E5E5E0] bg-[#F7F7F5]">
              <button
                type="button"
                onClick={() => setShowArtworkAngle(false)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                  !showArtworkAngle
                    ? 'bg-[#0A5C3B] text-white border-[#0A5C3B]'
                    : 'bg-white text-[#171717] border-[#E5E5E0]'
                }`}
              >
                Editorial View
              </button>
              <button
                type="button"
                onClick={() => setShowArtworkAngle(true)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors ${
                  showArtworkAngle
                    ? 'bg-[#0A5C3B] text-white border-[#0A5C3B]'
                    : 'bg-white text-[#171717] border-[#E5E5E0]'
                }`}
              >
                Studio Silhouette
              </button>
            </div>
          )}
        </div>

        {/* Details Column */}
        <div className="p-6 md:p-7 overflow-y-auto flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-xs text-[#6B6B68]">
              <span className="font-semibold uppercase tracking-wider text-[#0A5C3B]">
                {product.brand}
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#D9411E] text-[#D9411E]" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h2 className="font-display text-xl font-bold text-[#171717] leading-snug">
              {product.title}
            </h2>

            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-xl font-bold text-[#171717]">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-sm text-[#8A8A86] line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                  <span className="text-xs font-semibold text-[#D9411E]">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-[#525250] leading-relaxed">{product.description}</p>

            {/* Color Options */}
            {product.colors.length > 0 && (
              <div>
                <div className="text-xs font-medium text-[#6B6B68] mb-2">
                  Color: <span className="text-[#171717]">{activeColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      aria-label={`Select color ${c.name}`}
                      className={`h-8 px-2.5 rounded-md border text-xs font-medium flex items-center gap-2 transition-colors ${
                        activeColor === c.name
                          ? 'border-[#171717] bg-[#F7F7F5] text-[#171717]'
                          : 'border-[#E5E5E0] bg-white text-[#525250] hover:border-[#171717]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Options */}
            {product.sizes.length > 0 && (
              <div>
                <div className="text-xs font-medium text-[#6B6B68] mb-2">Size</div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[44px] h-9 px-3 rounded-md border text-xs font-medium transition-colors ${
                        activeSize === size
                          ? 'border-[#0A5C3B] bg-[#0A5C3B] text-white'
                          : 'border-[#E5E5E0] bg-white text-[#171717] hover:border-[#0A5C3B]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3 pt-3 border-t border-[#E5E5E0]">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E5E5E0] rounded-md h-11">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-full flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-full flex items-center justify-center text-[#171717] hover:bg-[#F7F7F5]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  onAddToCart(product, activeColor, activeSize, quantity);
                  onClose();
                }}
                className="flex-1 h-11 px-5 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] disabled:bg-[#A3A3A0] transition-colors whitespace-nowrap shrink-0"
              >
                {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="h-11 w-11 rounded-md border border-[#E5E5E0] flex items-center justify-center hover:bg-[#F7F7F5] shrink-0"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#D9411E] text-[#D9411E]' : 'text-[#171717]'
                  }`}
                />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onViewFullDetails(product);
                onClose();
              }}
              className="w-full py-2 text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline flex items-center justify-center gap-1.5"
            >
              <span>View Full Product Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
