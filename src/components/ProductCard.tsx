import React from 'react';
import { Eye, Heart, Plus, Star } from 'lucide-react';
import type { Product } from '../types/marketplace';
import { calculateDiscountPercent, formatCurrency } from '../utils/marketplaceLogic';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
}) => {
  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);
  const cornerLabel =
    discountPercent > 0
      ? `-${discountPercent}%`
      : product.badge === 'New' || product.isNewArrival
      ? 'New'
      : product.badge;

  return (
    <article className="group flex flex-col bg-white border border-[#E5E5E0] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(23,23,23,0.06)]">
      <div className="relative aspect-[4/3] w-full bg-[#EFEFED] overflow-hidden">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={`View ${product.title}`}
          className="block w-full h-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C3B]"
        >
          <ProductVisual
            visual={product.visual}
            alt={product.title}
            showSecondaryOnHover
            className="w-full h-full"
          />
        </button>

        {cornerLabel && (
          <span
            className={`pointer-events-none absolute top-3 left-3 px-2 py-0.5 text-[11px] font-semibold tracking-wide rounded-sm ${
              discountPercent > 0
                ? 'bg-[#D9411E] text-white'
                : 'bg-[#0A5C3B] text-white'
            }`}
          >
            {cornerLabel}
          </span>
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.title} from wishlist`
              : `Add ${product.title} to wishlist`
          }
          className="absolute top-2.5 right-2.5 h-9 w-9 rounded-md bg-white/90 backdrop-blur-sm border border-[#E5E5E0] flex items-center justify-center text-[#171717] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C3B]"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? 'fill-[#D9411E] text-[#D9411E]' : 'text-[#171717]'
            }`}
          />
        </button>

        {/* Action Strip */}
        <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-within:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.title}`}
            className="h-9 px-3 rounded-md bg-white/95 backdrop-blur-sm border border-[#E5E5E0] text-[#171717] text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#F7F7F5] transition-colors whitespace-nowrap shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Quick View</span>
          </button>
          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.title} to cart`}
            className="flex-1 h-9 px-3 rounded-md bg-[#0A5C3B] text-white text-xs font-medium flex items-center justify-center gap-1.5 hover:bg-[#D9411E] disabled:bg-[#A3A3A0] transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}</span>
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-1.5">
        <div className="flex items-center gap-1.5 text-xs text-[#6B6B68]">
          <span className="font-medium uppercase tracking-wider text-[11px] truncate">
            {product.brand}
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
            <Star className="w-3 h-3 fill-[#D9411E] text-[#D9411E]" />
            <span>{product.rating.toFixed(1)}</span>
            <span className="text-[#8A8A86]">({product.reviewCount})</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="text-left font-display text-[15px] font-semibold text-[#171717] leading-snug line-clamp-2 hover:text-[#0A5C3B] transition-colors"
        >
          {product.title}
        </button>

        <div className="mt-auto pt-2 flex items-baseline gap-2 tabular-nums">
          <span className="text-[15px] font-semibold text-[#171717]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs text-[#8A8A86] line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
