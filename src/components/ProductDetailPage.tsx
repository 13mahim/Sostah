import React, { useState } from 'react';
import {
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import type { Product, QuestionItem, ReviewItem } from '../types/marketplace';
import { calculateDiscountPercent, formatCurrency } from '../utils/marketplaceLogic';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  recentlyViewedIds: string[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, color: string, size: string, quantity: number) => void;
  onBuyNow: (product: Product, color: string, size: string, quantity: number) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onNavigateCategory: (category: string) => void;
  onOpenSellerStore: (sellerId: string) => void;
  onShowToast: (msg: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  allProducts,
  recentlyViewedIds,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onOpenProduct,
  onQuickView,
  onNavigateCategory,
  onOpenSellerStore,
  onShowToast,
}) => {
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name || 'Standard'
  );
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'One Size');
  const [quantity, setQuantity] = useState(1);
  const [galleryMode, setGalleryMode] = useState<'primary' | 'secondary' | 'artwork'>('primary');
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews' | 'qa'>(
    'description'
  );

  const [localReviews, setLocalReviews] = useState<ReviewItem[]>(product.reviews);
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const [localQuestions, setLocalQuestions] = useState<QuestionItem[]>(product.questions);
  const [newQuestion, setNewQuestion] = useState('');

  const isWishlisted = wishlistIds.includes(product.id);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);

  const relatedProducts = allProducts
    .filter((p) => p.id !== product.id && p.department === product.department)
    .slice(0, 4);

  const recentlyViewed = recentlyViewedIds
    .filter((id) => id !== product.id)
    .map((id) => allProducts.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 4);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    const created: ReviewItem = {
      id: `rev-${Date.now()}`,
      author: 'rakin_m',
      rating: reviewRating,
      date: 'Nov 30, 2026',
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      verified: true,
    };
    setLocalReviews([created, ...localReviews]);
    setReviewTitle('');
    setReviewComment('');
    onShowToast('Your review has been added.');
  };

  const handleSubmitQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    const created: QuestionItem = {
      id: `q-${Date.now()}`,
      author: 'Rakin A.',
      question: newQuestion.trim(),
      answer: `Thank you for asking — ${product.sellerName} typically responds within 2 hours.`,
      date: 'Nov 30, 2026',
    };
    setLocalQuestions([created, ...localQuestions]);
    setNewQuestion('');
    onShowToast('Question sent to seller.');
  };

  return (
    <div className="bg-white pb-24 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-6">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6B6B68] mb-6">
          <button
            type="button"
            onClick={() => onNavigateCategory('All')}
            className="hover:text-[#171717]"
          >
            Shop
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button
            type="button"
            onClick={() => onNavigateCategory(product.category)}
            className="hover:text-[#171717]"
          >
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-[#171717] font-medium truncate">{product.title}</span>
        </nav>

        {/* Main 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* LEFT: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#EFEFED] border border-[#E5E5E0]">
              {galleryMode === 'secondary' && product.visual.secondaryImage ? (
                <img
                  src={product.visual.secondaryImage}
                  alt={`${product.title} detail view`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <ProductVisual
                  visual={product.visual}
                  alt={product.title}
                  forceArtwork={galleryMode === 'artwork'}
                  className="w-full h-full"
                />
              )}
            </div>

            <div className="grid grid-cols-3 gap-3 max-w-md">
              <button
                type="button"
                onClick={() => setGalleryMode('primary')}
                className={`aspect-[4/3] rounded-lg overflow-hidden border transition-colors ${
                  galleryMode === 'primary'
                    ? 'border-[#0A5C3B] ring-1 ring-[#0A5C3B]'
                    : 'border-[#E5E5E0] opacity-75 hover:opacity-100'
                }`}
              >
                <ProductVisual visual={product.visual} alt="Primary angle" />
              </button>

              {product.visual.secondaryImage && (
                <button
                  type="button"
                  onClick={() => setGalleryMode('secondary')}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border transition-colors ${
                    galleryMode === 'secondary'
                      ? 'border-[#0A5C3B] ring-1 ring-[#0A5C3B]'
                      : 'border-[#E5E5E0] opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={product.visual.secondaryImage}
                    alt="Alternate detail angle"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </button>
              )}

              <button
                type="button"
                onClick={() => setGalleryMode('artwork')}
                className={`aspect-[4/3] rounded-lg overflow-hidden border transition-colors ${
                  galleryMode === 'artwork'
                    ? 'border-[#0A5C3B] ring-1 ring-[#0A5C3B]'
                    : 'border-[#E5E5E0] opacity-75 hover:opacity-100'
                }`}
              >
                <ProductVisual
                  visual={product.visual}
                  alt="Studio silhouette"
                  forceArtwork
                />
              </button>
            </div>
          </div>

          {/* RIGHT: Sticky Purchase Module */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3 border-b border-[#E5E5E0] pb-6">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#0A5C3B]">
                  {product.brand}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums text-[#525250]">
                  <Star className="w-3.5 h-3.5 fill-[#D9411E] text-[#D9411E]" />
                  <strong className="text-[#171717]">{product.rating.toFixed(1)}</strong>
                  <span>({product.reviewCount + localReviews.length} reviews)</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] leading-tight">
                {product.title}
              </h1>

              <div className="flex items-baseline gap-3 tabular-nums pt-1">
                <span className="text-2xl font-bold text-[#171717]">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-base text-[#8A8A86] line-through">
                      {formatCurrency(product.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#D9411E]">
                      Save {discount}%
                    </span>
                  </>
                )}
              </div>

              <div className="text-xs font-medium flex items-center gap-1.5 pt-1">
                {product.stock > 0 ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#0A5C3B]" />
                    <span className="text-[#0A5C3B]">
                      In Stock ({product.stock} available)
                    </span>
                  </>
                ) : (
                  <span className="text-[#D9411E]">Currently Out of Stock</span>
                )}
              </div>
            </div>

            {/* Color Selector */}
            {product.colors.length > 0 && (
              <div>
                <div className="text-xs font-medium text-[#6B6B68] mb-2.5">
                  Color: <span className="text-[#171717] font-semibold">{selectedColor}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setSelectedColor(c.name)}
                      className={`h-10 px-3 rounded-md border text-xs font-medium flex items-center gap-2 transition-colors ${
                        selectedColor === c.name
                          ? 'border-[#171717] bg-[#F7F7F5] text-[#171717]'
                          : 'border-[#E5E5E0] bg-white text-[#525250] hover:border-[#171717]'
                      }`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-black/15"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selector */}
            {product.sizes.length > 0 && (
              <div>
                <div className="text-xs font-medium text-[#6B6B68] mb-2.5">
                  Size: <span className="text-[#171717] font-semibold">{selectedSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] h-10 px-3.5 rounded-md border text-xs font-semibold transition-colors ${
                        selectedSize === size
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

            {/* Purchase Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="flex items-center border border-[#E5E5E0] rounded-md h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#F7F7F5]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-11 h-full flex items-center justify-center hover:bg-[#F7F7F5]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={product.stock <= 0}
                  onClick={() =>
                    onAddToCart(product, selectedColor, selectedSize, quantity)
                  }
                  className="flex-1 h-12 px-6 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] disabled:bg-[#A3A3A0] transition-colors whitespace-nowrap"
                >
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label="Save to wishlist"
                  className="h-12 w-12 rounded-md border border-[#E5E5E0] flex items-center justify-center hover:bg-[#F7F7F5] shrink-0"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted ? 'fill-[#D9411E] text-[#D9411E]' : 'text-[#171717]'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() =>
                  onBuyNow(product, selectedColor, selectedSize, quantity)
                }
                className="w-full h-12 rounded-md border border-[#0A5C3B] bg-white text-[#0A5C3B] text-sm font-semibold hover:bg-[#F7F7F5] disabled:opacity-50 transition-colors"
              >
                Buy Now
              </button>
            </div>

            {/* Delivery & Seller Info */}
            <div className="rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] divide-y divide-[#E5E5E0]">
              <div className="p-4 flex items-start gap-3">
                <Truck className="w-4 h-4 text-[#0A5C3B] mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-[#171717]">
                    Delivery Information
                  </div>
                  <p className="text-xs text-[#525250] mt-0.5">
                    {product.deliveryEstimate}
                  </p>
                </div>
              </div>

              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <Store className="w-4 h-4 text-[#0A5C3B] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#171717]">
                      Sold by {product.sellerName}
                    </div>
                    <div className="text-[11px] text-[#6B6B68] mt-0.5 flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0A5C3B]" />
                      <span>Verified Partner Studio · 99% fulfillment</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenSellerStore(product.sellerId)}
                  className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline whitespace-nowrap shrink-0"
                >
                  Visit Store
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Below Fold Details Tabs */}
        <div className="mt-16 border-t border-[#E5E5E0] pt-10">
          <div className="flex items-center gap-6 border-b border-[#E5E5E0] overflow-x-auto no-scrollbar">
            {(
              [
                { id: 'description', label: 'Description' },
                { id: 'specs', label: 'Specifications' },
                { id: 'reviews', label: `Reviews (${localReviews.length})` },
                { id: 'qa', label: `Questions (${localQuestions.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === tab.id
                    ? 'border-[#0A5C3B] text-[#0A5C3B]'
                    : 'border-transparent text-[#6B6B68] hover:text-[#171717]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="py-8 max-w-4xl">
            {activeTab === 'description' && (
              <div className="space-y-4 text-sm text-[#3F3F3D] leading-relaxed">
                <p>{product.description}</p>
                <p>
                  Every item sold through SOSTAH undergoes provenance verification and protective studio packaging prior to dispatch.
                </p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="border border-[#E5E5E0] rounded-lg divide-y divide-[#E5E5E0]">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-3 px-5 py-3.5 text-sm"
                  >
                    <span className="font-medium text-[#6B6B68]">{spec.label}</span>
                    <span className="col-span-2 text-[#171717] font-medium">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-8">
                <form
                  onSubmit={handleSubmitReview}
                  className="p-5 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] space-y-4"
                >
                  <h3 className="font-display text-sm font-bold text-[#171717]">
                    Write a Customer Review
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={reviewTitle}
                      onChange={(e) => setReviewTitle(e.target.value)}
                      placeholder="Review headline"
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    />
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      aria-label="Rating out of 5"
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    >
                      <option value={5}>5 Stars — Exceptional</option>
                      <option value={4}>4 Stars — Very Good</option>
                      <option value={3}>3 Stars — Satisfactory</option>
                    </select>
                  </div>
                  <textarea
                    rows={3}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share details on build quality, fit, or performance..."
                    className="w-full p-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                  >
                    Post Review
                  </button>
                </form>

                {localReviews.length === 0 ? (
                  <p className="text-sm text-[#6B6B68]">
                    No written reviews yet. Be the first to share your experience above.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E5E5E0]">
                    {localReviews.map((rev) => (
                      <div key={rev.id} className="py-5 space-y-2">
                        <div className="flex items-center justify-between text-xs text-[#6B6B68]">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-[#171717]">
                              {rev.author}
                            </span>
                            {rev.verified && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-[#0A5C3B]">Verified Buyer</span>
                              </>
                            )}
                          </div>
                          <span>{rev.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-[#D9411E] text-[#D9411E]"
                            />
                          ))}
                        </div>
                        <h4 className="font-display text-sm font-semibold text-[#171717]">
                          {rev.title}
                        </h4>
                        <p className="text-sm text-[#525250] leading-relaxed">
                          {rev.comment}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'qa' && (
              <div className="space-y-6">
                <form onSubmit={handleSubmitQuestion} className="flex gap-3">
                  <input
                    type="text"
                    value={newQuestion}
                    onChange={(e) => setNewQuestion(e.target.value)}
                    placeholder="Ask the seller about sizing, materials, or compatibility..."
                    className="flex-1 h-11 px-4 rounded-md border border-[#E5E5E0] text-sm"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors whitespace-nowrap"
                  >
                    Ask Question
                  </button>
                </form>

                {localQuestions.length === 0 ? (
                  <p className="text-sm text-[#6B6B68]">
                    No questions asked yet for this item.
                  </p>
                ) : (
                  <div className="divide-y divide-[#E5E5E0]">
                    {localQuestions.map((q) => (
                      <div key={q.id} className="py-4 space-y-2">
                        <div className="text-sm font-semibold text-[#171717]">
                          Q: {q.question}
                        </div>
                        <div className="text-sm text-[#525250]">A: {q.answer}</div>
                        <div className="text-xs text-[#8A8A86]">
                          Asked by {q.author} · {q.date}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-12 pt-10 border-t border-[#E5E5E0]">
            <h2 className="font-display text-2xl font-bold text-[#171717] mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(item) =>
                    onAddToCart(
                      item,
                      item.colors[0]?.name || 'Standard',
                      item.sizes[0] || 'One Size',
                      1
                    )
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* Recently Viewed */}
        {recentlyViewed.length > 0 && (
          <section className="mt-12 pt-10 border-t border-[#E5E5E0]">
            <h2 className="font-display text-2xl font-bold text-[#171717] mb-6">
              Recently Viewed
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  isWishlisted={wishlistIds.includes(p.id)}
                  onToggleWishlist={onToggleWishlist}
                  onOpenProduct={onOpenProduct}
                  onQuickView={onQuickView}
                  onAddToCart={(item) =>
                    onAddToCart(
                      item,
                      item.colors[0]?.name || 'Standard',
                      item.sizes[0] || 'One Size',
                      1
                    )
                  }
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Add to Cart Bar (56px) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white border-t border-[#E5E5E0] px-4 flex items-center justify-between gap-4">
        <div className="tabular-nums">
          <div className="text-xs text-[#6B6B68] truncate max-w-[140px]">
            {product.title}
          </div>
          <div className="text-sm font-bold text-[#171717]">
            {formatCurrency(product.price)}
          </div>
        </div>
        <button
          type="button"
          disabled={product.stock <= 0}
          onClick={() => onAddToCart(product, selectedColor, selectedSize, quantity)}
          className="h-10 px-6 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors whitespace-nowrap shrink-0"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};
