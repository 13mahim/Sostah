import React, { useState } from 'react';
import {
  AlertCircle,
  Award,
  BarChart3,
  CheckCircle2,
  CreditCard,
  FolderTree,
  LayoutDashboard,
  Megaphone,
  MessageSquare,
  Package,
  Percent,
  Settings,
  ShoppingBag,
  Store,
  Tag,
  Users,
} from 'lucide-react';
import type {
  AdminCampaign,
  AdminCoupon,
  AdminSellerRow,
  Product,
} from '../types/marketplace';
import {
  ADMIN_CAMPAIGNS,
  ADMIN_COUPONS,
  ADMIN_SELLERS,
  CATEGORY_TILES,
  FEATURED_BRANDS,
  SELLER_RECENT_ORDERS,
  SELLER_SALES_SERIES,
} from '../data/mockData';
import { formatCurrency } from '../utils/marketplaceLogic';

type AdminTab =
  | 'dashboard'
  | 'products'
  | 'categories'
  | 'brands'
  | 'orders'
  | 'customers'
  | 'sellers'
  | 'payments'
  | 'commission'
  | 'coupons'
  | 'campaigns'
  | 'reviews'
  | 'reports'
  | 'settings';

interface AdminDashboardProps {
  products: Product[];
  onBackMarketplace: () => void;
  onShowToast: (msg: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onBackMarketplace,
  onShowToast,
}) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sellers, setSellers] = useState<AdminSellerRow[]>(ADMIN_SELLERS);
  const [coupons, setCoupons] = useState<AdminCoupon[]>(ADMIN_COUPONS);
  const [campaigns, setCampaigns] = useState<AdminCampaign[]>(ADMIN_CAMPAIGNS);
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDiscount, setNewCouponDiscount] = useState('15');
  const [defaultCommission, setDefaultCommission] = useState('12');

  const pendingSellersCount = sellers.filter((s) => s.status === 'Pending Review').length;

  const sidebarItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'products', label: 'Products', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'categories', label: 'Categories', icon: <FolderTree className="w-4 h-4" /> },
    { id: 'brands', label: 'Brands', icon: <Award className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
    { id: 'sellers', label: 'Sellers', icon: <Store className="w-4 h-4" /> },
    { id: 'payments', label: 'Payments', icon: <CreditCard className="w-4 h-4" /> },
    { id: 'commission', label: 'Commission', icon: <Percent className="w-4 h-4" /> },
    { id: 'coupons', label: 'Coupons', icon: <Tag className="w-4 h-4" /> },
    { id: 'campaigns', label: 'Campaigns', icon: <Megaphone className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ];

  const handleSellerStatus = (id: string, status: AdminSellerRow['status']) => {
    setSellers((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));
    onShowToast(`Seller status updated to ${status}.`);
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    const code = newCouponCode.trim().toUpperCase();
    const pct = Math.min(80, Math.max(5, Number(newCouponDiscount) || 10));
    setCoupons([
      { code, discountPercent: pct, uses: 0, status: 'Active', expiry: 'Jan 31, 2027' },
      ...coupons,
    ]);
    setNewCouponCode('');
    onShowToast(`Coupon ${code} created.`);
  };

  const maxSeries = Math.max(...SELLER_SALES_SERIES.map((d) => d.revenue));

  return (
    <div className="bg-[#F7F7F5] min-h-[85vh]">
      {/* Top Bar */}
      <div className="bg-[#072B1D] text-white border-b border-[#0E4831]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/image_ff5eae1b.png"
              alt="SOSTAH"
              className="h-10 w-10 rounded-full object-contain bg-white p-0.5"
            />
            <span className="font-display text-sm sm:text-base font-bold tracking-tight">
              SOSTAH Admin Console
            </span>
          </div>
          <button
            type="button"
            onClick={onBackMarketplace}
            className="h-8 px-3.5 rounded-md bg-[#D9411E] text-white text-xs font-semibold hover:bg-[#B83214] transition-colors"
          >
            Back to Storefront
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <nav
            aria-label="Admin console navigation"
            className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar pb-2 lg:pb-0"
          >
            {sidebarItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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

        {/* Main Content */}
        <main className="lg:col-span-9 space-y-6">
          {(activeTab === 'dashboard' || activeTab === 'reports') && (
            <>
              {/* KPI Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {[
                  { label: 'Total GMV', value: '$586.6k' },
                  { label: 'Net Revenue', value: '$68.4k' },
                  { label: 'Orders', value: '2,418' },
                  { label: 'Customers', value: '14,920' },
                  { label: 'Sellers', value: `${sellers.length}` },
                  { label: 'Pending Approvals', value: `${pendingSellersCount}` },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="p-4 rounded-xl bg-white border border-[#E5E5E0]"
                  >
                    <div className="text-[11px] font-medium text-[#6B6B68]">{kpi.label}</div>
                    <div className="font-display text-xl font-bold text-[#171717] tabular-nums mt-1">
                      {kpi.value}
                    </div>
                  </div>
                ))}
              </div>

              {/* Alerts */}
              {pendingSellersCount > 0 && (
                <div className="p-4 rounded-xl bg-white border border-[#E5E5E0] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#171717]">
                    <AlertCircle className="w-4 h-4 text-[#D9411E] shrink-0" />
                    <span>
                      <strong>{pendingSellersCount} seller applications</strong> awaiting compliance review.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('sellers')}
                    className="text-xs font-semibold text-[#D9411E] hover:text-[#B83214] hover:underline"
                  >
                    Review Applications
                  </button>
                </div>
              )}

              {/* Sales Analytics Chart */}
              <div className="p-6 rounded-xl bg-white border border-[#E5E5E0]">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="font-display text-base font-bold text-[#171717]">
                      Marketplace Gross Merchandise Volume
                    </h2>
                    <p className="text-xs text-[#6B6B68]">
                      Monthly platform volume & order throughput
                    </p>
                  </div>
                </div>
                <div className="h-48 flex items-end gap-4">
                  {SELLER_SALES_SERIES.map((pt) => {
                    const pct = Math.round((pt.revenue / maxSeries) * 100);
                    return (
                      <div key={pt.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                        <span className="text-[11px] font-mono text-[#525250] tabular-nums">
                          ${((pt.revenue * 3.1) / 1000).toFixed(0)}k
                        </span>
                        <div className="w-full max-w-[48px] bg-[#EFEFED] rounded-t-md h-32 flex items-end overflow-hidden">
                          <div
                            className="w-full bg-[#0A5C3B] rounded-t-md"
                            style={{ height: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs text-[#6B6B68]">{pt.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent Orders & Seller Activity */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 p-6 rounded-xl bg-white border border-[#E5E5E0]">
                  <h3 className="font-display text-base font-bold text-[#171717] mb-4">
                    Recent Marketplace Orders
                  </h3>
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                        <th className="py-2.5 font-medium">Order</th>
                        <th className="py-2.5 font-medium">Customer</th>
                        <th className="py-2.5 font-medium text-right">Amount</th>
                        <th className="py-2.5 font-medium text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E0]">
                      {SELLER_RECENT_ORDERS.map((o) => (
                        <tr key={o.id} className="h-10">
                          <td className="font-mono font-semibold">{o.id}</td>
                          <td>{o.customer}</td>
                          <td className="text-right tabular-nums font-semibold">
                            {formatCurrency(o.total)}
                          </td>
                          <td className="text-right font-medium text-[#0A5C3B]">
                            {o.status}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="xl:col-span-5 p-6 rounded-xl bg-white border border-[#E5E5E0]">
                  <h3 className="font-display text-base font-bold text-[#171717] mb-4">
                    Top Products
                  </h3>
                  <div className="divide-y divide-[#E5E5E0] text-xs">
                    {products.slice(0, 5).map((p) => (
                      <div key={p.id} className="py-2.5 flex items-center justify-between gap-2">
                        <div className="truncate">
                          <div className="font-semibold text-[#171717] truncate">{p.title}</div>
                          <div className="text-[#6B6B68]">{p.brand}</div>
                        </div>
                        <span className="font-mono font-semibold tabular-nums shrink-0">
                          {formatCurrency(p.price)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'sellers' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Seller Directory &amp; Approvals
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                      <th className="py-3 font-medium">Store</th>
                      <th className="py-3 font-medium">Owner</th>
                      <th className="py-3 font-medium">Category</th>
                      <th className="py-3 font-medium text-right">GMV</th>
                      <th className="py-3 font-medium text-right">Status</th>
                      <th className="py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E0]">
                    {sellers.map((s) => (
                      <tr key={s.id} className="h-12">
                        <td className="font-semibold text-[#171717]">{s.storeName}</td>
                        <td className="text-[#525250]">{s.owner}</td>
                        <td className="text-[#525250]">{s.category}</td>
                        <td className="text-right tabular-nums font-semibold">
                          ${s.revenue.toLocaleString()}
                        </td>
                        <td className="text-right font-medium">
                          <span
                            className={
                              s.status === 'Verified'
                                ? 'text-[#0A5C3B]'
                                : s.status === 'Pending Review'
                                ? 'text-[#D97706]'
                                : 'text-[#D9411E]'
                            }
                          >
                            {s.status}
                          </span>
                        </td>
                        <td className="text-right">
                          <div className="inline-flex gap-1.5">
                            {s.status !== 'Verified' && (
                              <button
                                type="button"
                                onClick={() => handleSellerStatus(s.id, 'Verified')}
                                className="px-2.5 py-1 rounded bg-[#0A5C3B] text-white font-medium hover:bg-[#07452C]"
                              >
                                Approve
                              </button>
                            )}
                            {s.status !== 'Suspended' && (
                              <button
                                type="button"
                                onClick={() => handleSellerStatus(s.id, 'Suspended')}
                                className="px-2.5 py-1 rounded border border-[#E5E5E0] text-[#525250] hover:text-[#D9411E]"
                              >
                                Suspend
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-6">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Marketplace Coupons
              </h2>
              <form onSubmit={handleAddCoupon} className="flex flex-wrap gap-3">
                <input
                  type="text"
                  value={newCouponCode}
                  onChange={(e) => setNewCouponCode(e.target.value)}
                  placeholder="Code (e.g. WINTER20)"
                  className="h-10 px-3 rounded-md border border-[#E5E5E0] text-xs uppercase"
                />
                <input
                  type="number"
                  min={5}
                  max={80}
                  value={newCouponDiscount}
                  onChange={(e) => setNewCouponDiscount(e.target.value)}
                  className="w-24 h-10 px-3 rounded-md border border-[#E5E5E0] text-xs"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                >
                  Create Coupon
                </button>
              </form>

              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                    <th className="py-2.5 font-medium">Code</th>
                    <th className="py-2.5 font-medium text-right">Discount</th>
                    <th className="py-2.5 font-medium text-right">Redemptions</th>
                    <th className="py-2.5 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E0]">
                  {coupons.map((c) => (
                    <tr key={c.code} className="h-11">
                      <td className="font-mono font-semibold">{c.code}</td>
                      <td className="text-right tabular-nums">{c.discountPercent}%</td>
                      <td className="text-right tabular-nums">{c.uses}</td>
                      <td className="text-right">
                        <button
                          type="button"
                          onClick={() =>
                            setCoupons((prev) =>
                              prev.map((item) =>
                                item.code === c.code
                                  ? {
                                      ...item,
                                      status: item.status === 'Active' ? 'Paused' : 'Active',
                                    }
                                  : item
                              )
                            )
                          }
                          className={`font-semibold ${
                            c.status === 'Active' ? 'text-[#0A5C3B]' : 'text-[#6B6B68]'
                          }`}
                        >
                          {c.status}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'campaigns' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Editorial Campaigns
              </h2>
              <div className="divide-y divide-[#E5E5E0]">
                {campaigns.map((camp) => (
                  <div
                    key={camp.id}
                    className="py-4 flex flex-wrap items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <div className="font-display text-sm font-bold text-[#171717]">
                        {camp.name}
                      </div>
                      <div className="text-[#6B6B68] mt-0.5">
                        {camp.placement} · {camp.startDate} – {camp.endDate} · CTR {camp.ctr}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setCampaigns((prev) =>
                          prev.map((c) =>
                            c.id === camp.id
                              ? { ...c, status: c.status === 'Live' ? 'Scheduled' : 'Live' }
                              : c
                          )
                        );
                        onShowToast(`Campaign "${camp.name}" updated.`);
                      }}
                      className={`px-3 py-1.5 rounded-md font-semibold ${
                        camp.status === 'Live'
                          ? 'bg-[#0A5C3B] text-white'
                          : 'border border-[#E5E5E0] text-[#171717]'
                      }`}
                    >
                      {camp.status}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                All Catalog Listings ({products.length})
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                      <th className="py-2.5 font-medium">Product</th>
                      <th className="py-2.5 font-medium">Seller</th>
                      <th className="py-2.5 font-medium">Category</th>
                      <th className="py-2.5 font-medium text-right">Stock</th>
                      <th className="py-2.5 font-medium text-right">Price</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E0]">
                    {products.map((p) => (
                      <tr key={p.id} className="h-11">
                        <td className="font-semibold text-[#171717]">{p.title}</td>
                        <td className="text-[#525250]">{p.sellerName}</td>
                        <td className="text-[#525250]">{p.category}</td>
                        <td className="text-right tabular-nums">{p.stock}</td>
                        <td className="text-right tabular-nums font-semibold">
                          {formatCurrency(p.price)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Marketplace Categories
              </h2>
              <div className="divide-y divide-[#E5E5E0] text-xs">
                {CATEGORY_TILES.map((c) => (
                  <div key={c.id} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-[#171717]">{c.name}</div>
                      <div className="text-[#6B6B68]">{c.subtitle}</div>
                    </div>
                    <span className="tabular-nums font-medium">{c.itemCount} items</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'brands' && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717]">
                Partner Brands
              </h2>
              <div className="divide-y divide-[#E5E5E0] text-xs">
                {FEATURED_BRANDS.map((b) => (
                  <div key={b.id} className="py-3 flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-[#171717]">{b.name}</div>
                      <div className="text-[#6B6B68]">
                        {b.origin} · {b.tagline}
                      </div>
                    </div>
                    <span className="tabular-nums font-medium">{b.productCount} SKUs</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeTab === 'orders' ||
            activeTab === 'customers' ||
            activeTab === 'payments' ||
            activeTab === 'reviews') && (
            <div className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4">
              <h2 className="font-display text-lg font-bold text-[#171717] capitalize">
                {activeTab} Overview
              </h2>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5E0] text-[#6B6B68]">
                    <th className="py-2.5 font-medium">Reference</th>
                    <th className="py-2.5 font-medium">Account</th>
                    <th className="py-2.5 font-medium">Date</th>
                    <th className="py-2.5 font-medium text-right">Amount</th>
                    <th className="py-2.5 font-medium text-right">State</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5E0]">
                  {SELLER_RECENT_ORDERS.map((o) => (
                    <tr key={o.id} className="h-11">
                      <td className="font-mono font-semibold">{o.id}</td>
                      <td>{o.customer}</td>
                      <td className="text-[#6B6B68]">{o.date}</td>
                      <td className="text-right tabular-nums font-semibold">
                        {formatCurrency(o.total)}
                      </td>
                      <td className="text-right text-[#0A5C3B] font-medium inline-flex items-center justify-end gap-1 w-full h-11">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{o.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(activeTab === 'commission' || activeTab === 'settings') && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onShowToast('Marketplace commission & platform settings saved.');
              }}
              className="p-6 rounded-xl bg-white border border-[#E5E5E0] space-y-4 max-w-lg"
            >
              <h2 className="font-display text-lg font-bold text-[#171717]">
                {activeTab === 'commission'
                  ? 'Commission Structure'
                  : 'Platform Settings'}
              </h2>
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Standard Marketplace Commission (%)
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={defaultCommission}
                  onChange={(e) => setDefaultCommission(e.target.value)}
                  className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                />
              </div>
              <button
                type="submit"
                className="h-10 px-5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
              >
                Save Configuration
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
};
