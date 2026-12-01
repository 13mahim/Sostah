import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import type { Product } from '../types/marketplace';
import {
  CATEGORY_TILES,
  FEATURED_BRANDS,
  GENERATED_IMAGES,
} from '../data/mockData';
import { formatCountdown } from '../utils/marketplaceLogic';
import { ProductCard } from './ProductCard';
import { StudioVectorArtwork } from './ProductVisual';

interface HomePageProps {
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigateCategory: (category: string) => void;
  onNavigateBrand: (brand: string) => void;
  onShowToast: (message: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  products,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onNavigateCategory,
  onNavigateBrand,
  onShowToast,
}) => {
  const [trendingTab, setTrendingTab] = useState<'ALL' | 'FASHION' | 'ELECTRONICS' | 'HOME'>('ALL');
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 28 * 60 + 45);
  const [email, setEmail] = useState('');
  const [newsletterError, setNewsletterError] = useState('');
  const [subscribedEmail, setSubscribedEmail] = useState('');

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 4 * 3600));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdown = formatCountdown(secondsLeft);

  const flashSaleProducts = products.filter((p) => p.isFlashSale).slice(0, 4);

  const trendingProducts = products
    .filter((p) => {
      if (trendingTab === 'ALL') return p.isTrending;
      return p.department === trendingTab;
    })
    .slice(0, 4);

  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const recommended = products.filter((p) => p.isRecommended).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setSubscribedEmail(trimmed);
    setEmail('');
    onShowToast('Subscribed to SOSTAH seasonal dispatches.');
  };

  return (
    <div className="bg-white">
      {/* C. Hero Section */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-5 pb-10">
        <div className="relative rounded-xl overflow-hidden bg-[#171717] min-h-[460px] md:min-h-[540px] lg:min-h-[580px] flex items-end lg:items-center">
          <img
            src={GENERATED_IMAGES.hero}
            alt="SOSTAH editorial collection featuring tailored outerwear, ceramic vessels, and reference headphones"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/15 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/45 lg:to-transparent"
          />

          <div className="relative z-10 w-full max-w-3xl p-7 sm:p-10 lg:p-16 text-white">
            <p className="text-xs font-medium tracking-widest uppercase text-[#E5E5E0] mb-3">
              Autumn — Winter Marketplace Edit
            </p>
            <h1 className="font-display text-[clamp(1.95rem,3.9vw,3.5rem)] font-bold leading-[1.08] tracking-tight">
              <span className="block sm:whitespace-nowrap">Everything You Love.</span>
              <span className="block sm:whitespace-nowrap">All in One Place.</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#E5E5E0] leading-relaxed max-w-lg">
              Discover a smarter way to shop — from everyday essentials to the latest trends.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigateCategory('All')}
                className="h-12 px-7 rounded-md bg-[#D9411E] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#B83214] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <span>SHOP NOW</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateCategory('New Arrivals')}
                className="h-12 px-7 rounded-md border border-white/60 bg-[#0A5C3B]/80 backdrop-blur-xs text-white text-xs font-bold tracking-wider uppercase hover:bg-[#0A5C3B] transition-colors whitespace-nowrap shrink-0"
              >
                EXPLORE COLLECTIONS
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* D. Category Discovery */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-10">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              Shop by Category
            </h2>
            <p className="text-sm text-[#6B6B68] mt-1">
              Curated departments across apparel, acoustic tech, living, and care.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateCategory('All')}
            className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>All Departments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORY_TILES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigateCategory(cat.filterCategory)}
              className="group text-left rounded-lg border border-[#E5E5E0] bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0A5C3B]"
            >
              <div className="aspect-[4/3] w-full bg-[#EFEFED] overflow-hidden">
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <StudioVectorArtwork
                    kind={cat.artworkKind}
                    accentTone={cat.accentTone}
                  />
                )}
              </div>
              <div className="p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-semibold text-[#171717] group-hover:text-[#0A5C3B]">
                    {cat.name}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#8A8A86] group-hover:text-[#D9411E] transition-transform group-hover:translate-x-0.5 shrink-0" />
                </div>
                <p className="text-xs text-[#6B6B68] mt-0.5 tabular-nums">
                  {cat.itemCount} items
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* E. Flash Sale Section */}
      <section className="bg-[#F7F7F5] border-y border-[#E5E5E0] py-12 my-4">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div className="flex flex-wrap items-center gap-5">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
                  Flash Sale
                </h2>
                <p className="text-sm text-[#6B6B68] mt-1">
                  Limited-window studio reductions on signature pieces.
                </p>
              </div>
              <div
                aria-label="Flash sale countdown"
                className="inline-flex items-center gap-1.5 bg-white border border-[#E5E5E0] rounded-md px-3 py-2 text-xs font-mono tabular-nums text-[#171717]"
              >
                <span className="text-[#D9411E] font-sans font-semibold mr-1">Ends in</span>
                <span className="font-semibold bg-[#0A5C3B] text-white px-1.5 py-0.5 rounded-xs">
                  {countdown.hours}
                </span>
                <span>:</span>
                <span className="font-semibold bg-[#0A5C3B] text-white px-1.5 py-0.5 rounded-xs">
                  {countdown.minutes}
                </span>
                <span>:</span>
                <span className="font-semibold bg-[#0A5C3B] text-white px-1.5 py-0.5 rounded-xs">
                  {countdown.seconds}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigateCategory('Offers')}
              className="text-xs font-semibold text-[#D9411E] hover:text-[#B83214] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <span>View All Offers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {flashSaleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onOpenProduct={onOpenProduct}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* F. Trending Products with Interactive Tabs */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              Trending Now
            </h2>
            <p className="text-sm text-[#6B6B68] mt-1">
              Most-saved pieces across our verified partner studios.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter trending products by category"
            className="inline-flex items-center gap-1 p-1 bg-[#F7F7F5] border border-[#E5E5E0] rounded-lg self-start sm:self-auto overflow-x-auto max-w-full"
          >
            {(['ALL', 'FASHION', 'ELECTRONICS', 'HOME'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={trendingTab === tab}
                onClick={() => setTrendingTab(tab)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  trendingTab === tab
                    ? 'bg-[#0A5C3B] text-white shadow-xs'
                    : 'text-[#6B6B68] hover:text-[#0A5C3B]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* G. Promotional Editorial Campaign Banner */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden border border-[#E5E5E0] bg-[#EFEFED] items-stretch">
          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[380px]">
            <img
              src={GENERATED_IMAGES.promoEssentials}
              alt="Elevated everyday essentials including knitwear, steel wristwatch, sunglasses, and kettle"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center bg-[#F7F7F5]">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D9411E]">
              Seasonal Campaign
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171717] tracking-tight leading-tight mt-2 [text-wrap:balance]">
              Everyday Essentials.
              <br />
              Elevated.
            </h2>
            <p className="text-sm text-[#525250] leading-relaxed mt-4">
              Objects built from natural wool, brushed stainless steel, and unglazed stoneware—selected to outlast passing trends.
            </p>
            <div className="mt-7">
              <button
                type="button"
                onClick={() => onNavigateCategory('Accessories')}
                className="h-11 px-6 rounded-md bg-[#0A5C3B] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#D9411E] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>DISCOVER MORE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* H. New Arrivals */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              New Arrivals
            </h2>
            <p className="text-sm text-[#6B6B68] mt-1">
              Fresh studio releases added this week.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateCategory('New Arrivals')}
            className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Explore New In</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* I. Brand Showcase */}
      <section className="bg-[#F7F7F5] border-y border-[#E5E5E0] py-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
                Featured Brands
              </h2>
              <p className="text-sm text-[#6B6B68] mt-1">
                Independent houses and engineering-led makers on SOSTAH.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {FEATURED_BRANDS.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onNavigateBrand(brand.name)}
                className="group p-5 rounded-lg bg-white border border-[#E5E5E0] text-left hover:border-[#0A5C3B] transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="font-display text-base font-extrabold tracking-tight text-[#171717] group-hover:text-[#0A5C3B]">
                    {brand.name}
                  </div>
                  <div className="text-[11px] text-[#6B6B68] mt-1">
                    {brand.origin} · {brand.productCount} products
                  </div>
                </div>
                <p className="text-xs text-[#525250] leading-relaxed line-clamp-2">
                  {brand.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* J. Recommended For You */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717]">
              Recommended For You
            </h2>
            <p className="text-sm text-[#6B6B68] mt-1">
              Selected based on editorial highlights and top buyer ratings.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateCategory('All')}
            className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <span>Browse All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recommended.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onOpenProduct={onOpenProduct}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </section>

      {/* K. Trust Section */}
      <section className="border-t border-[#E5E5E0] bg-white py-10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#0A5C3B]" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  Secure Shopping
                </h3>
                <p className="text-xs text-[#6B6B68] mt-1 leading-relaxed">
                  Encrypted checkout and verified seller authenticity across every order.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0">
                <Truck className="w-5 h-5 text-[#0A5C3B]" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  Reliable Delivery
                </h3>
                <p className="text-xs text-[#6B6B68] mt-1 leading-relaxed">
                  Tracked parcel dispatch with complimentary standard shipping over $150.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5 text-[#0A5C3B]" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  Easy Shopping
                </h3>
                <p className="text-xs text-[#6B6B68] mt-1 leading-relaxed">
                  Transparent product specs, clear sizing, and unified multi-seller bag.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center shrink-0">
                <Headphones className="w-5 h-5 text-[#0A5C3B]" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-[#171717]">
                  Customer Support
                </h3>
                <p className="text-xs text-[#6B6B68] mt-1 leading-relaxed">
                  Dedicated marketplace concierge ready to assist with order inquiries.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* L. Newsletter */}
      <section className="bg-[#F7F7F5] border-t border-[#E5E5E0] py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] [text-wrap:balance]">
            Stay Ahead of What&apos;s New.
          </h2>
          <p className="text-sm text-[#525250] mt-2.5 leading-relaxed">
            Discover new arrivals, exclusive deals, and inspiration delivered to your inbox.
          </p>

          {subscribedEmail ? (
            <div className="mt-6 inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#E5E5E0] text-sm text-[#0A5C3B] font-medium">
              <Check className="w-4 h-4" />
              <span>Confirmed for {subscribedEmail}</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="mt-6 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 h-11 px-4 rounded-md bg-white border border-[#E5E5E0] text-sm text-[#171717] placeholder:text-[#8A8A86] focus:border-[#0A5C3B] focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 px-6 rounded-md bg-[#0A5C3B] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#D9411E] transition-colors whitespace-nowrap shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
          {newsletterError && (
            <p className="text-xs text-[#D9411E] mt-2">{newsletterError}</p>
          )}
        </div>
      </section>
    </div>
  );
};
