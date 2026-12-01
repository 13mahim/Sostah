import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Grid,
  Heart,
  Home,
  LayoutDashboard,
  Menu,
  Search,
  ShoppingBag,
  Store,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import type { NavCategoryItem, Product, ViewRoute } from '../types/marketplace';
import {
  ANNOUNCEMENTS,
  CATEGORY_TILES,
  NAV_CATEGORIES,
  POPULAR_SEARCHES,
} from '../data/mockData';
import { formatCurrency, getSearchSuggestions } from '../utils/marketplaceLogic';
import { ProductVisual } from './ProductVisual';

interface HeaderProps {
  currentView: ViewRoute;
  activeCategory: string;
  searchQuery: string;
  recentSearches: string[];
  products: Product[];
  cartCount: number;
  wishlistCount: number;
  onSearchChange: (q: string) => void;
  onSubmitSearch: (q: string) => void;
  onNavigateView: (view: ViewRoute, sellerId?: string) => void;
  onNavigateCategory: (category: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenCartDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  activeCategory,
  searchQuery,
  recentSearches,
  products,
  cartCount,
  wishlistCount,
  onSearchChange,
  onSubmitSearch,
  onNavigateView,
  onNavigateCategory,
  onOpenProduct,
  onOpenCartDrawer,
}) => {
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<NavCategoryItem | null>(null);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const portalMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
      if (
        portalMenuRef.current &&
        !portalMenuRef.current.contains(e.target as Node)
      ) {
        setPortalMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const suggestions = getSearchSuggestions(
    searchQuery,
    products,
    CATEGORY_TILES,
    POPULAR_SEARCHES
  );

  const handleNavClick = (item: NavCategoryItem) => {
    setActiveMegaMenu(null);
    setMobileMenuOpen(false);
    if (item.categoryKey === 'HOME_PAGE') {
      onNavigateView('home');
    } else {
      onNavigateCategory(item.categoryKey);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      setSearchFocused(false);
      setMobileSearchOpen(false);
      onSubmitSearch(searchQuery);
    }
    if (e.key === 'Escape') {
      setSearchFocused(false);
      setMobileSearchOpen(false);
    }
  };

  return (
    <>
      <header
        className="sticky top-0 z-40 bg-white border-b border-[#E5E5E0]"
        onMouseLeave={() => setActiveMegaMenu(null)}
      >
        {/* A. Slim Announcement Bar (Desktop / Tablet only to respect 15% mobile sticky cap) */}
        {showAnnouncement && (
          <div className="hidden md:flex items-center justify-between bg-[#0A5C3B] text-white h-8 px-6 lg:px-10 text-xs">
            <div className="w-6" />
            <p className="text-center tracking-wide text-[#F7F7F5] truncate">
              {ANNOUNCEMENTS[announcementIdx]}
            </p>
            <button
              type="button"
              onClick={() => setShowAnnouncement(false)}
              aria-label="Dismiss announcement"
              className="text-white/80 hover:text-white p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* B1. Mobile Top Bar (compact 52px) */}
        <div className="flex md:hidden items-center justify-between h-[52px] px-4 gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center -ml-2 text-[#171717]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigateView('home')}
              aria-label="SOSTAH Home"
              className="flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <img
                src="/assets/aistudio/image_ff5eae1b.png"
                alt="SOSTAH logo"
                className="h-9 w-9 rounded-full object-contain bg-white"
              />
              <span className="font-display text-lg font-extrabold tracking-tight text-[#0A5C3B]">
                SOSTAH
              </span>
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setMobileSearchOpen(true)}
              aria-label="Open search"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onOpenCartDrawer}
              aria-label={`Open shopping bag, ${cartCount} items`}
              className="relative min-w-[44px] min-h-[44px] flex items-center justify-center text-[#171717]"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#D9411E] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums ring-2 ring-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* B2. Desktop Top Header */}
        <div className="hidden md:flex items-center justify-between gap-8 max-w-[1440px] mx-auto px-6 lg:px-10 h-[72px]">
          {/* Left: Brand Logo & Wordmark */}
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            aria-label="SOSTAH Home"
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A5C3B] rounded-md pr-1"
          >
            <img
              src="/assets/aistudio/image_ff5eae1b.png"
              alt="SOSTAH"
              className="h-11 w-11 rounded-full object-contain bg-white"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A5C3B]">
              SOSTAH
            </span>
          </button>

          {/* Center: Large Intelligent Search Bar */}
          <div ref={searchContainerRef} className="relative flex-1 max-w-2xl">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-[#0A5C3B] absolute left-4 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  setSearchFocused(true);
                }}
                onFocus={() => setSearchFocused(true)}
                onKeyDown={handleSearchKeyDown}
                placeholder="Search wool coats, reference audio, lighting, brands..."
                aria-label="Search SOSTAH marketplace"
                className="w-full h-11 pl-11 pr-28 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] text-sm text-[#171717] placeholder:text-[#8A8A86] focus:bg-white focus:border-[#0A5C3B] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search query"
                  className="absolute right-20 p-1.5 text-[#6B6B68] hover:text-[#171717]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchFocused(false);
                  onSubmitSearch(searchQuery);
                }}
                className="absolute right-1.5 h-8 px-3.5 rounded-md bg-[#0A5C3B] text-white text-xs font-medium hover:bg-[#D9411E] transition-colors whitespace-nowrap"
              >
                Search
              </button>
            </div>

            {/* Intelligent Search Dropdown */}
            {searchFocused && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] bg-white border border-[#E5E5E0] rounded-xl shadow-[0_20px_50px_rgba(23,23,23,0.12)] overflow-hidden z-50">
                <div className="grid grid-cols-12 divide-x divide-[#E5E5E0]">
                  {/* Left Suggestions Column */}
                  <div className="col-span-5 p-5 space-y-5 bg-[#F7F7F5]">
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-2.5 flex items-center gap-1.5">
                          <Clock className="w-3 h-3" />
                          <span>Recent Searches</span>
                        </div>
                        <div className="space-y-1">
                          {recentSearches.slice(0, 3).map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => {
                                onSearchChange(term);
                                setSearchFocused(false);
                                onSubmitSearch(term);
                              }}
                              className="w-full text-left px-2 py-1.5 rounded-md text-xs text-[#171717] hover:bg-[#EFEFED] flex items-center justify-between"
                            >
                              <span className="truncate">{term}</span>
                              <ChevronRight className="w-3 h-3 text-[#8A8A86]" />
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-2.5 flex items-center gap-1.5">
                        <TrendingUp className="w-3 h-3" />
                        <span>Popular Searches</span>
                      </div>
                      <div className="space-y-1">
                        {suggestions.queries.map((term) => (
                          <button
                            key={term}
                            type="button"
                            onClick={() => {
                              onSearchChange(term);
                              setSearchFocused(false);
                              onSubmitSearch(term);
                            }}
                            className="w-full text-left px-2 py-1.5 rounded-md text-xs text-[#171717] hover:bg-[#EFEFED] flex items-center justify-between"
                          >
                            <span className="truncate">{term}</span>
                            <ChevronRight className="w-3 h-3 text-[#8A8A86]" />
                          </button>
                        ))}
                      </div>
                    </div>

                    {suggestions.categories.length > 0 && (
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-2">
                          Categories
                        </div>
                        <div className="space-y-1">
                          {suggestions.categories.map((cat) => (
                            <button
                              key={cat.id}
                              type="button"
                              onClick={() => {
                                setSearchFocused(false);
                                onNavigateCategory(cat.filterCategory);
                              }}
                              className="w-full text-left px-2 py-1.5 rounded-md text-xs font-medium text-[#0A5C3B] hover:bg-[#EFEFED]"
                            >
                              {cat.name} ({cat.itemCount})
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Product Thumbnails Preview */}
                  <div className="col-span-7 p-5 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
                        {searchQuery.trim() ? 'Matching Products' : 'Suggested Items'}
                      </div>
                      {suggestions.products.length === 0 ? (
                        <p className="text-sm text-[#6B6B68] py-8 text-center">
                          No matching items found for “{searchQuery}”.
                        </p>
                      ) : (
                        <div className="space-y-2.5">
                          {suggestions.products.map((product) => (
                            <button
                              key={product.id}
                              type="button"
                              onClick={() => {
                                setSearchFocused(false);
                                onOpenProduct(product);
                              }}
                              className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-[#F7F7F5] transition-colors text-left"
                            >
                              <div className="w-12 h-12 rounded-md overflow-hidden bg-[#EFEFED] border border-[#E5E5E0] shrink-0">
                                <ProductVisual
                                  visual={product.visual}
                                  alt={product.title}
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-[11px] uppercase tracking-wider text-[#6B6B68]">
                                  {product.brand}
                                </div>
                                <div className="text-sm font-medium text-[#171717] truncate">
                                  {product.title}
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-[#171717] tabular-nums shrink-0">
                                {formatCurrency(product.price)}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSearchFocused(false);
                        onSubmitSearch(searchQuery);
                      }}
                      className="mt-4 w-full py-2.5 rounded-md border border-[#E5E5E0] text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5] transition-colors"
                    >
                      {searchQuery.trim()
                        ? `View all results for "${searchQuery}"`
                        : 'Browse Full Catalog'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right: Account, Wishlist, Cart & Portals */}
          <div className="flex items-center gap-5 shrink-0">
            <div ref={portalMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setPortalMenuOpen((prev) => !prev)}
                aria-expanded={portalMenuOpen}
                className="flex items-center gap-1 text-xs font-medium text-[#525250] hover:text-[#171717] py-2 whitespace-nowrap shrink-0"
              >
                <Store className="w-4 h-4" />
                <span>Portals</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>

              {portalMenuOpen && (
                <div className="absolute right-0 top-[calc(100%+6px)] w-56 bg-white border border-[#E5E5E0] rounded-lg shadow-xl py-1.5 z-50">
                  <button
                    type="button"
                    onClick={() => {
                      setPortalMenuOpen(false);
                      onNavigateView('seller-store', 's-kova');
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium text-[#171717] hover:bg-[#F7F7F5] flex items-center gap-2.5"
                  >
                    <Store className="w-4 h-4 text-[#0A5C3B]" />
                    <div>
                      <div>Seller Storefront</div>
                      <div className="text-[11px] text-[#6B6B68] font-normal">
                        Kova Studio showcase
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPortalMenuOpen(false);
                      onNavigateView('seller-dashboard');
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium text-[#171717] hover:bg-[#F7F7F5] flex items-center gap-2.5"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#0A5C3B]" />
                    <div>
                      <div>Seller Dashboard</div>
                      <div className="text-[11px] text-[#6B6B68] font-normal">
                        Manage catalog & orders
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPortalMenuOpen(false);
                      onNavigateView('admin-dashboard');
                    }}
                    className="w-full px-4 py-2.5 text-left text-xs font-medium text-[#171717] hover:bg-[#F7F7F5] flex items-center gap-2.5 border-t border-[#E5E5E0] mt-1 pt-2.5"
                  >
                    <Grid className="w-4 h-4 text-[#171717]" />
                    <div>
                      <div>Admin Console</div>
                      <div className="text-[11px] text-[#6B6B68] font-normal">
                        Marketplace operations
                      </div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => onNavigateView('account')}
              aria-label="Customer Account"
              className="flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:text-[#0A5C3B] py-2 whitespace-nowrap shrink-0"
            >
              <User className="w-4 h-4" />
              <span>Account</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateView('account')}
              aria-label={`Wishlist, ${wishlistCount} saved items`}
              className="relative flex items-center gap-1.5 text-xs font-medium text-[#171717] hover:text-[#D9411E] py-2 whitespace-nowrap shrink-0"
            >
              <Heart className="w-4 h-4 text-[#D9411E]" />
              <span>Wishlist</span>
              {wishlistCount > 0 && (
                <span className="text-[11px] font-semibold text-[#D9411E] tabular-nums">
                  ({wishlistCount})
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCartDrawer}
              aria-label={`Shopping Bag, ${cartCount} items`}
              className="flex items-center gap-2 h-10 px-4 rounded-md bg-[#0A5C3B] text-white text-xs font-medium hover:bg-[#D9411E] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Bag</span>
              <span className="tabular-nums font-semibold">({cartCount})</span>
            </button>
          </div>
        </div>

        {/* B3. Main Category Navigation + Mega Menu (Desktop) */}
        <nav
          aria-label="Marketplace categories"
          className="hidden md:block border-t border-[#E5E5E0] bg-white"
        >
          <div className="max-w-[1440px] mx-auto px-6 lg:px-10">
            <ul className="flex items-center justify-between gap-4 overflow-x-auto no-scrollbar h-11">
              {NAV_CATEGORIES.map((item) => {
                const isActive =
                  (item.categoryKey === 'HOME_PAGE' && currentView === 'home') ||
                  (currentView === 'shop' && activeCategory === item.categoryKey);
                return (
                  <li
                    key={item.id}
                    onMouseEnter={() =>
                      setActiveMegaMenu(item.columns ? item : null)
                    }
                  >
                    <button
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className={`text-[12px] tracking-wider font-semibold py-2.5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                        isActive
                          ? 'border-[#0A5C3B] text-[#0A5C3B]'
                          : item.categoryKey === 'Offers'
                          ? 'border-transparent text-[#D9411E] hover:text-[#B83214]'
                          : 'border-transparent text-[#525250] hover:text-[#0A5C3B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>

        {/* Mega Menu Dropdown */}
        {activeMegaMenu && activeMegaMenu.columns && (
          <div className="hidden md:block absolute left-0 right-0 top-full bg-white border-b border-[#E5E5E0] shadow-[0_24px_48px_rgba(23,23,23,0.08)] z-40">
            <div className="max-w-[1440px] mx-auto px-10 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-7 grid grid-cols-2 gap-8">
                {activeMegaMenu.columns.map((col) => (
                  <div key={col.heading}>
                    <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-[#6B6B68] mb-3.5">
                      {col.heading}
                    </h4>
                    <ul className="space-y-2.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMegaMenu(null);
                              onNavigateCategory(link.category);
                            }}
                            className="text-sm text-[#171717] hover:text-[#0A5C3B] transition-colors"
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {activeMegaMenu.featuredImage && (
                <div className="col-span-5">
                  <button
                    type="button"
                    onClick={() => handleNavClick(activeMegaMenu)}
                    className="group w-full text-left flex items-center gap-5 p-4 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] hover:border-[#0A5C3B] transition-colors"
                  >
                    <div className="w-36 h-28 rounded-lg overflow-hidden bg-[#EFEFED] shrink-0">
                      <img
                        src={activeMegaMenu.featuredImage}
                        alt={activeMegaMenu.featuredTitle || activeMegaMenu.label}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#0A5C3B]">
                        Featured Collection
                      </div>
                      <div className="font-display text-base font-bold text-[#171717] mt-1">
                        {activeMegaMenu.featuredTitle}
                      </div>
                      <p className="text-xs text-[#6B6B68] mt-1 leading-relaxed">
                        {activeMegaMenu.featuredSubtitle}
                      </p>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Fullscreen Menu Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="w-[86%] max-w-sm bg-white h-full flex flex-col">
            <div className="flex items-center justify-between px-5 h-14 border-b border-[#E5E5E0]">
              <div className="flex items-center gap-2">
                <img
                  src="/assets/aistudio/image_ff5eae1b.png"
                  alt="SOSTAH logo"
                  className="h-8 w-8 rounded-full object-contain bg-white"
                />
                <span className="font-display text-lg font-extrabold text-[#0A5C3B]">
                  SOSTAH
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close mobile menu"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
                  Departments
                </div>
                <div className="divide-y divide-[#E5E5E0]">
                  {NAV_CATEGORIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavClick(item)}
                      className="w-full min-h-[46px] flex items-center justify-between text-sm font-medium text-[#171717]"
                    >
                      <span>{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#8A8A86]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-[#E5E5E0]">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-3">
                  Marketplace Portals
                </div>
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigateView('seller-store', 's-kova');
                    }}
                    className="w-full min-h-[44px] px-3 rounded-lg bg-[#F7F7F5] text-left text-sm font-medium text-[#171717]"
                  >
                    Seller Storefront (Kova Studio)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigateView('seller-dashboard');
                    }}
                    className="w-full min-h-[44px] px-3 rounded-lg bg-[#F7F7F5] text-left text-sm font-medium text-[#171717]"
                  >
                    Seller Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onNavigateView('admin-dashboard');
                    }}
                    className="w-full min-h-[44px] px-3 rounded-lg bg-[#F7F7F5] text-left text-sm font-medium text-[#171717]"
                  >
                    Admin Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Intelligent Search Overlay */}
      {mobileSearchOpen && (
        <div
          className="fixed inset-0 z-50 bg-white md:hidden flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Search"
        >
          <div className="flex items-center gap-2 px-4 h-14 border-b border-[#E5E5E0]">
            <Search className="w-4 h-4 text-[#6B6B68] shrink-0" />
            <input
              type="search"
              autoFocus
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search SOSTAH..."
              aria-label="Search products"
              className="flex-1 h-10 text-sm text-[#171717] placeholder:text-[#8A8A86] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setMobileSearchOpen(false)}
              aria-label="Close search"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-sm font-medium text-[#171717]"
            >
              Cancel
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-2.5">
                Popular Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {suggestions.queries.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      onSearchChange(q);
                      setMobileSearchOpen(false);
                      onSubmitSearch(q);
                    }}
                    className="px-3 py-2 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-xs font-medium text-[#171717]"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6B68] mb-2.5">
                {searchQuery.trim() ? 'Matching Products' : 'Recommended'}
              </div>
              <div className="space-y-2.5">
                {suggestions.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setMobileSearchOpen(false);
                      onOpenProduct(product);
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-lg border border-[#E5E5E0] text-left"
                  >
                    <div className="w-14 h-14 rounded-md overflow-hidden bg-[#EFEFED] shrink-0">
                      <ProductVisual visual={product.visual} alt={product.title} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-[#6B6B68]">{product.brand}</div>
                      <div className="text-sm font-medium text-[#171717] truncate">
                        {product.title}
                      </div>
                    </div>
                    <div className="text-sm font-semibold text-[#171717] tabular-nums">
                      {formatCurrency(product.price)}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Bottom Navigation (56px height; hidden on PDP where Sticky Buy Bar takes bottom slot) */}
      {currentView !== 'product' && (
        <nav
          aria-label="Mobile primary navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-[#E5E5E0] grid grid-cols-5 items-center"
        >
          <button
            type="button"
            onClick={() => onNavigateView('home')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 ${
              currentView === 'home' ? 'text-[#0A5C3B]' : 'text-[#6B6B68]'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-medium">Home</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateCategory('All')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 ${
              currentView === 'shop' ? 'text-[#0A5C3B]' : 'text-[#6B6B68]'
            }`}
          >
            <Grid className="w-5 h-5" />
            <span className="text-[10px] font-medium">Categories</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            className="h-full flex flex-col items-center justify-center gap-0.5 text-[#6B6B68]"
          >
            <Search className="w-5 h-5" />
            <span className="text-[10px] font-medium">Search</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('account')}
            className="relative h-full flex flex-col items-center justify-center gap-0.5 text-[#D9411E]"
          >
            <Heart className="w-5 h-5" />
            <span className="text-[10px] font-medium">Wishlist</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateView('account')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 ${
              currentView === 'account' ? 'text-[#0A5C3B]' : 'text-[#6B6B68]'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-medium">Account</span>
          </button>
        </nav>
      )}
    </>
  );
};
