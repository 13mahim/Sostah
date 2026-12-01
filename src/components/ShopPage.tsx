import React, { useState } from 'react';
import { ChevronRight, SlidersHorizontal, Star, X } from 'lucide-react';
import type { FilterState, Product, SortOption } from '../types/marketplace';
import { FEATURED_BRANDS } from '../data/mockData';
import { filterProducts, sortProducts } from '../utils/marketplaceLogic';
import { ProductCard } from './ProductCard';

interface ShopPageProps {
  products: Product[];
  filters: FilterState;
  sortBy: SortOption;
  wishlistIds: string[];
  onChangeFilters: (next: FilterState) => void;
  onChangeSort: (sort: SortOption) => void;
  onResetFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onNavigateHome: () => void;
}

const CATEGORIES = [
  'All',
  'Fashion',
  'Women',
  'Men',
  'Electronics',
  'Home & Living',
  'Beauty',
  'Accessories',
  'Kids',
  'New Arrivals',
  'Offers',
];

const COLOR_OPTIONS = ['Charcoal', 'Oatmeal', 'Anodized Silver', 'Raw Travertine', 'Cream', 'Obsidian', 'Sage'];
const SIZE_OPTIONS = ['XS', 'S', 'M', 'L', 'XL', 'One Size', '30ml', '50ml', '41', '42'];

export const ShopPage: React.FC<ShopPageProps> = ({
  products,
  filters,
  sortBy,
  wishlistIds,
  onChangeFilters,
  onChangeSort,
  onResetFilters,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onNavigateHome,
}) => {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const filtered = sortProducts(filterProducts(products, filters), sortBy);

  const toggleArrayValue = (arr: string[], val: string): string[] =>
    arr.includes(val) ? arr.filter((item) => item !== val) : [...arr, val];

  const categoryDescriptions: Record<string, string> = {
    All: 'Every curated piece across apparel, acoustic technology, home objects, and botanical care.',
    Fashion: 'Architectural outerwear, cashmere knitwear, and everyday silhouettes.',
    Women: 'Tailored double-faced wool, knitwear, and structured leather carry.',
    Men: 'Boiled wool overshirts, minimalist footwear, and disciplined layers.',
    Electronics: 'CNC-machined headphones, spatial speakers, and tactile desk hardware.',
    'Home & Living': 'Sculptural lighting, stoneware ceramics, and precision kitchenware.',
    Beauty: 'Small-batch botanical serums and dry wood fragrances.',
    Accessories: 'Swiss-movement steel watches, bio-acetate frames, and leather bags.',
    Kids: 'Breathable GOTS-certified organic linen and cotton everyday sets.',
    'New Arrivals': 'Our latest studio releases added to the marketplace this week.',
    Offers: 'Limited-window seasonal reductions across verified marketplace studios.',
  };

  const renderFilterSidebarContent = () => (
    <div className="space-y-6">
      {/* Category */}
      <div>
        <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
          Category
        </h3>
        <div className="space-y-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeFilters({ ...filters, category: cat })}
              className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filters.category === cat
                  ? 'bg-[#0A5C3B] text-white'
                  : 'text-[#525250] hover:bg-[#F7F7F5] hover:text-[#0A5C3B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="pt-5 border-t border-[#E5E5E0]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68]">
            Max Price
          </h3>
          <span className="text-xs font-mono font-semibold text-[#171717] tabular-nums">
            ${filters.maxPrice}
          </span>
        </div>
        <input
          type="range"
          min={50}
          max={450}
          step={10}
          value={filters.maxPrice}
          onChange={(e) =>
            onChangeFilters({ ...filters, maxPrice: Number(e.target.value) })
          }
          aria-label="Maximum price filter"
          className="w-full accent-[#0A5C3B]"
        />
        <div className="flex justify-between text-[11px] text-[#8A8A86] tabular-nums mt-1">
          <span>$50</span>
          <span>$450</span>
        </div>
      </div>

      {/* Brand */}
      <div className="pt-5 border-t border-[#E5E5E0]">
        <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
          Brand
        </h3>
        <div className="space-y-2">
          {FEATURED_BRANDS.map((brand) => {
            const checked = filters.brands.includes(brand.name);
            return (
              <label
                key={brand.id}
                className="flex items-center gap-2.5 text-xs text-[#171717] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    onChangeFilters({
                      ...filters,
                      brands: toggleArrayValue(filters.brands, brand.name),
                    })
                  }
                  className="rounded border-[#E5E5E0] accent-[#0A5C3B]"
                />
                <span>{brand.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Rating */}
      <div className="pt-5 border-t border-[#E5E5E0]">
        <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
          Rating
        </h3>
        <div className="space-y-1.5">
          {[4.8, 4.5, 4.0, 0].map((ratingVal) => (
            <button
              key={ratingVal}
              type="button"
              onClick={() => onChangeFilters({ ...filters, minRating: ratingVal })}
              className={`w-full flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs transition-colors ${
                filters.minRating === ratingVal
                  ? 'bg-[#EFEFED] font-semibold text-[#0A5C3B]'
                  : 'text-[#525250] hover:bg-[#F7F7F5]'
              }`}
            >
              <Star className="w-3.5 h-3.5 fill-[#D9411E] text-[#D9411E]" />
              <span>{ratingVal === 0 ? 'All Ratings' : `${ratingVal}+ Stars`}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Color */}
      <div className="pt-5 border-t border-[#E5E5E0]">
        <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
          Color
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {COLOR_OPTIONS.map((color) => {
            const active = filters.colors.includes(color);
            return (
              <button
                key={color}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    colors: toggleArrayValue(filters.colors, color),
                  })
                }
                className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-[#0A5C3B] bg-[#0A5C3B] text-white'
                    : 'border-[#E5E5E0] bg-white text-[#525250] hover:border-[#0A5C3B]'
                }`}
              >
                {color}
              </button>
            );
          })}
        </div>
      </div>

      {/* Size */}
      <div className="pt-5 border-t border-[#E5E5E0]">
        <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
          Size
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {SIZE_OPTIONS.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    sizes: toggleArrayValue(filters.sizes, size),
                  })
                }
                className={`px-2.5 py-1 rounded-md border text-[11px] font-medium transition-colors ${
                  active
                    ? 'border-[#0A5C3B] bg-[#0A5C3B] text-white'
                    : 'border-[#E5E5E0] bg-white text-[#525250] hover:border-[#0A5C3B]'
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability & Discount */}
      <div className="pt-5 border-t border-[#E5E5E0] space-y-2.5">
        <label className="flex items-center gap-2.5 text-xs text-[#171717] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStockOnly}
            onChange={(e) =>
              onChangeFilters({ ...filters, inStockOnly: e.target.checked })
            }
            className="rounded border-[#E5E5E0] accent-[#0A5C3B]"
          />
          <span>In Stock Only</span>
        </label>
        <label className="flex items-center gap-2.5 text-xs text-[#171717] cursor-pointer">
          <input
            type="checkbox"
            checked={filters.discountOnly}
            onChange={(e) =>
              onChangeFilters({ ...filters, discountOnly: e.target.checked })
            }
            className="rounded border-[#E5E5E0] accent-[#0A5C3B]"
          />
          <span>On Sale / Discounted</span>
        </label>
      </div>

      <button
        type="button"
        onClick={onResetFilters}
        className="w-full py-2.5 rounded-md border border-[#E5E5E0] text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5]"
      >
        Reset All Filters
      </button>
    </div>
  );

  return (
    <div className="bg-white min-h-[75vh] pb-16">
      {/* Category Banner */}
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-[#6B6B68] mb-3">
            <button type="button" onClick={onNavigateHome} className="hover:text-[#171717]">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-[#171717] font-medium">{filters.category}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#171717]">
                {filters.search ? `Results for “${filters.search}”` : filters.category}
              </h1>
              <p className="text-sm text-[#525250] mt-2 max-w-2xl">
                {categoryDescriptions[filters.category] ||
                  'Curated multi-vendor pieces verified for quality and provenance.'}
              </p>
            </div>
            <div className="text-xs font-medium text-[#6B6B68] tabular-nums shrink-0">
              Showing {filtered.length} {filtered.length === 1 ? 'product' : 'products'}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 pb-6 border-b border-[#E5E5E0] mb-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden h-10 px-4 rounded-md border border-[#E5E5E0] bg-white text-xs font-semibold text-[#171717] inline-flex items-center gap-2"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
            {filters.search && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, search: '' })}
                className="h-9 px-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-xs font-medium text-[#171717] inline-flex items-center gap-1.5"
              >
                <span>Search: {filters.search}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {filters.brands.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() =>
                  onChangeFilters({
                    ...filters,
                    brands: filters.brands.filter((item) => item !== b),
                  })
                }
                className="h-9 px-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-xs font-medium text-[#171717] inline-flex items-center gap-1.5"
              >
                <span>Brand: {b}</span>
                <X className="w-3.5 h-3.5" />
              </button>
            ))}
            {filters.discountOnly && (
              <button
                type="button"
                onClick={() => onChangeFilters({ ...filters, discountOnly: false })}
                className="h-9 px-3 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-xs font-medium text-[#171717] inline-flex items-center gap-1.5"
              >
                <span>On Sale</span>
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 ml-auto">
            <label htmlFor="sort-select" className="text-xs text-[#6B6B68] whitespace-nowrap">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value as SortOption)}
              className="h-10 px-3 rounded-md border border-[#E5E5E0] bg-white text-xs font-medium text-[#171717] focus:border-[#171717] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 pr-2">
            {renderFilterSidebarContent()}
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filtered.length === 0 ? (
              <div className="py-20 px-6 text-center border border-[#E5E5E0] rounded-xl bg-[#F7F7F5]">
                <h2 className="font-display text-lg font-bold text-[#171717]">
                  No products match your filters
                </h2>
                <p className="text-sm text-[#6B6B68] mt-1.5 max-w-md mx-auto">
                  Try clearing a brand, size, or price filter to explore the wider catalog.
                </p>
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="mt-5 px-5 py-2.5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((product) => (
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
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 lg:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div className="w-[88%] max-w-sm bg-white h-full flex flex-col">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E5E5E0]">
              <h2 className="font-display text-base font-bold text-[#171717]">
                Filter Products
              </h2>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filter drawer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">
              {renderFilterSidebarContent()}
            </div>
            <div className="p-4 border-t border-[#E5E5E0]">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="w-full h-11 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] transition-colors"
              >
                Show {filtered.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
