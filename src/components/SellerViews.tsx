import React, { useState } from 'react';
import {
  ArrowLeft,
  BarChart3,
  Box,
  CheckCircle2,
  DollarSign,
  LayoutDashboard,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Star,
  Store,
  Wallet,
  X,
} from 'lucide-react';
import type { Product, SellerOrder, SellerStore } from '../types/marketplace';
import {
  SELLER_RECENT_ORDERS,
  SELLER_SALES_SERIES,
  SELLER_STORES,
} from '../data/mockData';
import { formatCurrency } from '../utils/marketplaceLogic';
import { ProductCard } from './ProductCard';
import { ProductVisual } from './ProductVisual';

interface SellerStoreViewProps {
  sellerId: string;
  products: Product[];
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOpenSellerDashboard: () => void;
  onBackHome: () => void;
}

export const SellerStoreView: React.FC<SellerStoreViewProps> = ({
  sellerId,
  products,
  wishlistIds,
  onToggleWishlist,
  onOpenProduct,
  onQuickView,
  onAddToCart,
  onOpenSellerDashboard,
  onBackHome,
}) => {
  const store: SellerStore = SELLER_STORES[sellerId] || SELLER_STORES['s-kova'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [followed, setFollowed] = useState(false);

  const storeProducts = products.filter((p) => p.sellerId === store.id);
  const filteredStoreProducts =
    selectedCategory === 'All'
      ? storeProducts
      : storeProducts.filter((p) => p.category === selectedCategory);

  const bestSellers = storeProducts.slice(0, 3);

  return (
    <div className="bg-white min-h-[80vh] pb-16">
      {/* Cover Image */}
      <div className="relative h-56 sm:h-72 w-full bg-[#171717] overflow-hidden">
        <img
          src={store.bannerImage}
          alt={`${store.name} studio banner`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
        <div className="absolute top-4 left-4 sm:left-8">
          <button
            type="button"
            onClick={onBackHome}
            className="h-9 px-3.5 rounded-md bg-white/95 text-[#171717] text-xs font-semibold inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Marketplace</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Seller Store Header Card */}
        <div className="-mt-12 relative z-10 p-6 sm:p-8 rounded-xl bg-white border border-[#E5E5E0] shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-[#0A5C3B] text-white font-display text-2xl font-extrabold flex items-center justify-center shrink-0">
              {store.name
                .split(' ')
                .map((w) => w[0])
                .join('')
                .slice(0, 2)}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717]">
                  {store.name}
                </h1>
                <span className="text-xs font-medium text-[#0A5C3B] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Seller
                </span>
              </div>
              <p className="text-xs text-[#6B6B68] mt-1">
                {store.handle} · {store.location} · Joined {store.joined}
              </p>
              <p className="text-sm text-[#525250] mt-2.5 max-w-2xl leading-relaxed">
                {store.bio}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 shrink-0 border-t lg:border-t-0 pt-4 lg:pt-0 border-[#E5E5E0]">
            <div className="text-left lg:text-right tabular-nums">
              <div className="text-xs text-[#6B6B68]">Store Rating</div>
              <div className="text-base font-bold text-[#171717] inline-flex items-center gap-1 mt-0.5">
                <Star className="w-4 h-4 fill-[#D9411E] text-[#D9411E]" />
                <span>{store.rating}</span>
                <span className="text-xs font-normal text-[#6B6B68]">
                  ({store.reviewCount})
                </span>
              </div>
            </div>
            <div className="text-left lg:text-right tabular-nums">
              <div className="text-xs text-[#6B6B68]">On-Time Ship</div>
              <div className="text-base font-bold text-[#171717] mt-0.5">
                {store.shipOnTime}
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setFollowed((f) => !f)}
                className={`h-10 px-4 rounded-md text-xs font-semibold transition-colors ${
                  followed
                    ? 'bg-[#EFEFED] text-[#0A5C3B] border border-[#0A5C3B]'
                    : 'bg-[#0A5C3B] text-white hover:bg-[#D9411E]'
                }`}
              >
                {followed ? 'Following' : 'Follow Store'}
              </button>
              <button
                type="button"
                onClick={onOpenSellerDashboard}
                className="h-10 px-4 rounded-md border border-[#E5E5E0] text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5]"
              >
                Seller Portal
              </button>
            </div>
          </div>
        </div>

        {/* Store Categories + Products */}
        <section className="mt-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h2 className="font-display text-xl font-bold text-[#171717]">
              Store Catalog ({filteredStoreProducts.length})
            </h2>
            <div className="flex items-center gap-1.5 bg-[#F7F7F5] p-1 rounded-lg border border-[#E5E5E0] overflow-x-auto no-scrollbar">
              {store.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-[#0A5C3B] text-white'
                      : 'text-[#6B6B68] hover:text-[#0A5C3B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredStoreProducts.map((p) => (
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

        {/* Best Sellers & Reviews */}
        <section className="mt-14 pt-10 border-t border-[#E5E5E0] grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h3 className="font-display text-lg font-bold text-[#171717] mb-4">
              Store Best Sellers
            </h3>
            <div className="space-y-3">
              {bestSellers.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenProduct(item)}
                  className="w-full p-3 rounded-lg border border-[#E5E5E0] hover:border-[#171717] flex items-center gap-4 text-left transition-colors"
                >
                  <div className="w-16 h-16 rounded-md overflow-hidden bg-[#EFEFED] shrink-0">
                    <ProductVisual visual={item.visual} alt={item.title} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-semibold text-[#171717] truncate">
                      {item.title}
                    </div>
                    <div className="text-xs text-[#6B6B68] mt-0.5 tabular-nums">
                      ★ {item.rating.toFixed(1)} · {item.reviewCount} reviews
                    </div>
                  </div>
                  <div className="text-sm font-bold text-[#171717] tabular-nums">
                    {formatCurrency(item.price)}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-lg font-bold text-[#171717] mb-4">
              Recent Buyer Feedback
            </h3>
            <div className="space-y-3">
              {[
                {
                  buyer: 'Claire H.',
                  date: 'Nov 22, 2026',
                  note: 'Fast international dispatch and thoughtful garment dust-bag included.',
                },
                {
                  buyer: 'Marcus V.',
                  date: 'Nov 16, 2026',
                  note: 'Sizing guidance on the studio page was spot on.',
                },
              ].map((fb) => (
                <div
                  key={fb.buyer}
                  className="p-4 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#171717]">{fb.buyer}</span>
                    <span className="text-[#8A8A86]">{fb.date}</span>
                  </div>
                  <p className="text-xs text-[#525250] leading-relaxed">{fb.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

/* ============================================================================
   SELLER DASHBOARD
   ============================================================================ */

type SellerTab =
  | 'overview'
  | 'products'
  | 'orders'
  | 'inventory'
  | 'analytics'
  | 'earnings'
  | 'withdrawals'
  | 'reviews'
  | 'settings';

interface SellerDashboardProps {
  products: Product[];
  onAddProduct: (product: Product) => void;
  onUpdateStock: (productId: string, nextStock: number) => void;
  onOpenStorefront: () => void;
  onBackMarketplace: () => void;
  onShowToast: (msg: string) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({
  products,
  onAddProduct,
  onUpdateStock,
  onOpenStorefront,
  onBackMarketplace,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<SellerTab>('overview');
  const [orders, setOrders] = useState<SellerOrder[]>(SELLER_RECENT_ORDERS);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<Product['category']>('Women');
  const [newPrice, setNewPrice] = useState('160');
  const [newStock, setNewStock] = useState('25');

  const [storeNameSetting, setStoreNameSetting] = useState('Kova Studio');
  const [storeEmailSetting, setStoreEmailSetting] = useState('studio@kovastudio.com');

  const sellerProducts = products.filter((p) => p.sellerId === 's-kova');

  const maxRevenue = Math.max(...SELLER_SALES_SERIES.map((d) => d.revenue));

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const priceNum = Math.max(1, Number(newPrice) || 120);
    const stockNum = Math.max(0, Number(newStock) || 10);

    const created: Product = {
      id: `prod-${Date.now()}`,
      slug: newTitle.toLowerCase().replace(/\s+/g, '-'),
      title: newTitle.trim(),
      brand: 'Kova Studio',
      category: newCategory,
      department: 'FASHION',
      subcategory: 'Studio Addition',
      price: priceNum,
      rating: 5.0,
      reviewCount: 0,
      stock: stockNum,
      badge: 'New',
      isNewArrival: true,
      sellerId: 's-kova',
      sellerName: 'Kova Studio',
      colors: [{ name: 'Charcoal', hex: '#262626' }],
      sizes: ['S', 'M', 'L'],
      description: 'Newly listed Kova Studio release.',
      specs: [{ label: 'Origin', value: 'Copenhagen Studio' }],
      deliveryEstimate: '2–3 business days',
      visual: { artworkKind: 'coat', accentTone: '#0A5C3B' },
      reviews: [],
      questions: [],
    };
    onAddProduct(created);
    setNewTitle('');
    setAddModalOpen(false);
    onShowToast(`Added "${created.title}" to catalog.`);
  };

  const sidebarLinks: { id: SellerTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'products', label: 'Products', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventory', icon: <Box className="w-4 h-4" /> },
    { id: 'analytics', label: 'Analytics', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'earnings', label: 'Earnings', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'withdrawals', label: 'Withdrawals', icon: <Wallet className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    { id: 'settings', label: 'Store Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-[#F7F7F5] min-h-[85vh]">
      <div className="bg-white border-b border-[#E5E5E0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_ff5eae1b.png"
              alt="SOSTAH"
              className="h-9 w-9 rounded-full object-contain bg-white"
            />
            <span className="font-display text-base font-bold text-[#0A5C3B]">
              SOSTAH Seller Hub · <span className="text-[#171717]">{storeNameSetting}</span>
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenStorefront}
              className="h-9 px-3.5 rounded-md border border-[#E5E5E0] bg-white text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5] inline-flex items-center gap-1.5"
            >
              <Store className="w-3.5 h-3.5 text-[#0A5C3B]" />
              <span>View Storefront</span>
            </button>
            <button
              type="button"
              onClick={onBackMarketplace}
              className="h-9 px-3.5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
            >
              Exit to Shop
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Seller dashboard navigation"
            className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar pb-2 lg:pb-0"
          >
            {sidebarLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === item.id
                    ? 'bg-[#0A5C3B] text-white'
                    : 'text-[#525250] hover:bg-white hover:text-[#0A5C3B]'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Workspace */}
        <main className="lg:col-span-9 space-y-6">
          {(activeTab === 'overview' || activeTab === 'analytics') && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-5 rounded-xl bg-white border border-[#E5E5E0]">
                  <div className="text-xs text-[#6B6B68] font-medium">Total Revenue (30d)</div>
                  <div className="font-display text-2xl font-bold text-[#171717] tabular-nums mt-1">
                    $42,650.00
                  </div>
                  <div className="text-xs text-[#0A5C3B] font-medium mt-1">
                    +18.4% vs prior month
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#E5E5E0]">
                  <div className="text-xs text-[#6B6B68] font-medium">Orders Fulfilled</div>
                  <div className="font-display text-2xl font-bold text-[#171717] tabular-nums mt-1">
                    182
                  </div>
                  <div className="text-xs text-[#6B6B68] mt-1">98% on-time dispatch</div>
                </div>
                <div className="p-5 rounded-xl bg-white border border-[#E5E5E0]">
                  <div className="text-xs text-[#6B6B68] font-medium">Active Listings</div>
                  <div className="font-display text-2xl font-bold text-[#171717] tabular-nums mt-1">
                    {sellerProducts.length}
                  </div>
                  <div className="text-xs text-[#D9411E] font-medium mt-1">
                    4.9 average rating
                  </div>
                </div>
              </div>

              {/* Sales Chart */}
              <div className="p-6 rounded-xl bg-white border border-[#E5E5E0]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-display text-base font-bold text-[#171717]">
                      Monthly Sales Revenue
                    </h2>
                    <p className="text-xs text-[#6B6B68]">Jun – Nov 2026 performance</p>
                  </div>
                  <span className="text-xs font-mono font-semibold text-[#0A5C3B] tabular-nums">
                    Peak: $42,650
                  </span>
                </div>
                <div className="h-52 flex items-end gap-4 pt-4">
                  {SELLER_SALES_SERIES.map((pt) => {
                    const heightPct = Math.round((pt.revenue / maxRevenue) * 100);
                    return (
                      <div key={pt.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-[11px] font-mono text-[#525250] tabular-nums">
                          ${(pt.revenue / 1000).toFixed(1)}k
                        </span>
                        <div className="w-full max-w-[44px] bg-[#EFEFED] rounded-t-md h-36 flex items-end overflow-hidden">
                          <div
                            className="w-full bg-[#0A5C3B] rounded-t-md transition-all"
                            style={{ height: `${heightPct}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-[#6B6B68]">
                          {pt.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Orders + Top Selling */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 p-6 rounded-xl bg-white border border-[#E5E5E0]">
                  <h3 className="font-display text-base font-bold text-[#171717] mb-4">
                    Recent Orders
                  </h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                          <th className="py-2.5 font-medium">Order</th>
                          <th className="py-2.5 font-medium">Customer</th>
                          <th className="py-2.5 font-medium text-right">Total</th>
                          <th className="py-2.5 font-medium text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5E0]">
                        {orders.map((ord) => (
                          <tr key={ord.id} className="h-10">
                            <td className="font-mono font-semibold text-[#171717]">
                              {ord.id}
                            </td>
                            <td className="text-[#525250]">{ord.customer}</td>
                            <td className="text-right font-semibold tabular-nums">
                              {formatCurrency(ord.total)}
                            </td>
                            <td className="text-right font-medium text-[#0A5C3B]">
                              {ord.status}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="xl:col-span-5 p-6 rounded-xl bg-white border border-[#E5E5E0]">
                  <h3 className="font-display text-base font-bold text-[#171717] mb-4">
                    Top-Selling Products
                  </h3>
                  <div className="space-y-3">
                    {sellerProducts.slice(0, 4).map((p) => (
                      <div key={p.id} className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-md overflow-hidden bg-[#EFEFED] shrink-0">
                          <ProductVisual visual={p.visual} alt={p.title} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-[#171717] truncate">
                            {p.title}
                          </div>
                          <div className="text-[11px] text-[#6B6B68] tabular-nums">
                            {p.reviewCount} orders · Stock {p.stock}
                          </div>
                        </div>
                        <div className="text-xs font-bold tabular-nums">
                          {formatCurrency(p.price)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {(activeTab === 'products' || activeTab === 'inventory') && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#171717]">
                    {activeTab === 'inventory' ? 'Inventory Control' : 'Product Management'}
                  </h2>
                  <p className="text-xs text-[#6B6B68]">
                    Manage catalog pricing, status, and stock levels in real time.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setAddModalOpen(true)}
                  className="h-10 px-4 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors inline-flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Product</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                      <th className="py-3 font-medium">Product</th>
                      <th className="py-3 font-medium">Category</th>
                      <th className="py-3 font-medium">Status</th>
                      <th className="py-3 font-medium text-right">Stock</th>
                      <th className="py-3 font-medium text-right">Price</th>
                      <th className="py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E0]">
                    {sellerProducts.map((p) => (
                      <tr key={p.id} className="h-14">
                        <td>
                          <div className="flex items-center gap-3 pr-4">
                            <div className="w-10 h-10 rounded-md overflow-hidden bg-[#EFEFED] shrink-0">
                              <ProductVisual visual={p.visual} alt={p.title} />
                            </div>
                            <span className="font-semibold text-[#171717] truncate max-w-[200px]">
                              {p.title}
                            </span>
                          </div>
                        </td>
                        <td className="text-[#525250]">{p.category}</td>
                        <td>
                          <span
                            className={`font-medium ${
                              p.stock > 0 ? 'text-[#0A5C3B]' : 'text-[#D9411E]'
                            }`}
                          >
                            {p.stock > 0 ? 'Active' : 'Out of Stock'}
                          </span>
                        </td>
                        <td className="text-right tabular-nums font-medium">{p.stock}</td>
                        <td className="text-right tabular-nums font-semibold">
                          {formatCurrency(p.price)}
                        </td>
                        <td className="text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => onUpdateStock(p.id, p.stock + 5)}
                              className="px-2.5 py-1 rounded border border-[#E5E5E0] hover:bg-[#F7F7F5] font-medium"
                            >
                              +5 Stock
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Fulfillment Queue
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                      <th className="py-3 font-medium">Order ID</th>
                      <th className="py-3 font-medium">Customer</th>
                      <th className="py-3 font-medium">Date</th>
                      <th className="py-3 font-medium text-right">Total</th>
                      <th className="py-3 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E0]">
                    {orders.map((ord) => (
                      <tr key={ord.id} className="h-12">
                        <td className="font-mono font-semibold">{ord.id}</td>
                        <td>{ord.customer}</td>
                        <td className="text-[#6B6B68]">{ord.date}</td>
                        <td className="text-right font-semibold tabular-nums">
                          {formatCurrency(ord.total)}
                        </td>
                        <td className="text-right">
                          <select
                            aria-label={`Order status for ${ord.id}`}
                            value={ord.status}
                            onChange={(e) => {
                              const next = e.target.value as SellerOrder['status'];
                              setOrders((prev) =>
                                prev.map((o) => (o.id === ord.id ? { ...o, status: next } : o))
                              );
                              onShowToast(`Order ${ord.id} updated to ${next}.`);
                            }}
                            className="h-8 px-2 rounded border border-[#E5E5E0] bg-white text-xs font-medium"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Packed">Packed</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === 'earnings' || activeTab === 'withdrawals') && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-6">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {activeTab === 'earnings' ? 'Earnings Ledger' : 'Payout Withdrawals'}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0]">
                  <div className="text-xs text-[#6B6B68]">Available Balance</div>
                  <div className="font-display text-2xl font-bold text-[#171717] tabular-nums mt-1">
                    $14,820.40
                  </div>
                </div>
                <div className="p-4 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[#6B6B68]">Next Scheduled Transfer</div>
                    <div className="text-sm font-semibold text-[#171717] mt-1">
                      Dec 02, 2026 · Bank •••• 4821
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onShowToast('Instant payout initiated to •••• 4821.')}
                    className="h-9 px-4 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                  >
                    Withdraw Now
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Customer Reviews
              </h2>
              <div className="divide-y divide-[#E5E5E0]">
                {sellerProducts.flatMap((p) =>
                  p.reviews.map((r) => (
                    <div key={r.id} className="py-4 space-y-1">
                      <div className="text-xs font-semibold text-[#171717]">
                        {p.title} · ★ {r.rating}.0 by {r.author}
                      </div>
                      <p className="text-xs text-[#525250]">{r.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onShowToast('Store settings saved.');
              }}
              className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4 max-w-xl"
            >
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Store Settings
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Store Name
                </label>
                <input
                  type="text"
                  value={storeNameSetting}
                  onChange={(e) => setStoreNameSetting(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Support Email
                </label>
                <input
                  type="email"
                  value={storeEmailSetting}
                  onChange={(e) => setStoreEmailSetting(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
              >
                Save Store Settings
              </button>
            </form>
          )}
        </main>
      </div>

      {/* Add Product Modal */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label="Add New Product"
        >
          <form
            onSubmit={handleCreateProduct}
            className="w-full max-w-md bg-white rounded-xl border border-[#E5E5E0] p-6 space-y-4 shadow-xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#171717]">
                Add New Product
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close modal"
                className="p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#525250] mb-1">
                Product Title
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="e.g. Alpaca Blend Scarf"
                className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Category
                </label>
                <select
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as Product['category'])
                  }
                  className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm bg-white"
                >
                  <option value="Women">Women</option>
                  <option value="Men">Men</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Kids">Kids</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Price ($)
                </label>
                <input
                  type="number"
                  min={1}
                  value={newPrice}
                  onChange={(e) => setNewPrice(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#525250] mb-1">
                Initial Stock
              </label>
              <input
                type="number"
                min={0}
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full h-11 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
            >
              Publish Listing
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
