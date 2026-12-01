import React, { useState } from 'react';
import {
  Bell,
  Check,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Star,
  Trash2,
  User,
} from 'lucide-react';
import type {
  Address,
  CustomerProfile,
  NotificationItem,
  Order,
  Product,
} from '../types/marketplace';
import { formatCurrency } from '../utils/marketplaceLogic';
import { ProductVisual } from './ProductVisual';

interface AccountPageProps {
  profile: CustomerProfile;
  addresses: Address[];
  orders: Order[];
  notifications: NotificationItem[];
  wishlistProducts: Product[];
  onUpdateProfile: (profile: CustomerProfile) => void;
  onAddAddress: (addr: Address) => void;
  onSetDefaultAddress: (id: string) => void;
  onRemoveAddress: (id: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onOpenProduct: (product: Product) => void;
  onShowToast: (msg: string) => void;
}

type AccountTab =
  | 'profile'
  | 'orders'
  | 'order-detail'
  | 'addresses'
  | 'wishlist'
  | 'reviews'
  | 'notifications';

export const AccountPage: React.FC<AccountPageProps> = ({
  profile,
  addresses,
  orders,
  notifications,
  wishlistProducts,
  onUpdateProfile,
  onAddAddress,
  onSetDefaultAddress,
  onRemoveAddress,
  onMarkNotificationRead,
  onToggleWishlist,
  onAddToCart,
  onOpenProduct,
  onShowToast,
}) => {
  const [isSignedIn, setIsSignedIn] = useState(true);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authEmail, setAuthEmail] = useState(profile.email);
  const [authPassword, setAuthPassword] = useState('••••••••••');
  const [authName, setAuthName] = useState(profile.name);
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AccountTab>('orders');
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders[0]?.id || '');

  const [editName, setEditName] = useState(profile.name);
  const [editPhone, setEditPhone] = useState(profile.phone);

  const [showNewAddress, setShowNewAddress] = useState(false);
  const [addrLabel, setAddrLabel] = useState('');
  const [addrStreet, setAddrStreet] = useState('');
  const [addrCity, setAddrCity] = useState('');
  const [addrPostal, setAddrPostal] = useState('');

  const selectedOrder =
    orders.find((o) => o.id === selectedOrderId) || orders[0] || null;

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) {
      setAuthError('Please enter your email and password.');
      return;
    }
    if (authMode === 'register' && !authName.trim()) {
      setAuthError('Please enter your full name to register.');
      return;
    }
    setAuthError('');
    if (authMode === 'register') {
      onUpdateProfile({ ...profile, name: authName.trim(), email: authEmail.trim() });
    }
    setIsSignedIn(true);
    onShowToast(authMode === 'login' ? 'Signed in to SOSTAH.' : 'Account created.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editName.trim()) return;
    onUpdateProfile({ ...profile, name: editName.trim(), phone: editPhone.trim() });
    onShowToast('Profile details saved.');
  };

  const handleCreateAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!addrLabel.trim() || !addrStreet.trim() || !addrCity.trim()) return;
    onAddAddress({
      id: `addr-${Date.now()}`,
      label: addrLabel.trim(),
      recipient: profile.name,
      phone: profile.phone,
      street: addrStreet.trim(),
      city: addrCity.trim(),
      postalCode: addrPostal.trim() || '94107',
      country: 'United States',
      isDefault: addresses.length === 0,
    });
    setAddrLabel('');
    setAddrStreet('');
    setAddrCity('');
    setAddrPostal('');
    setShowNewAddress(false);
    onShowToast('Address added to your book.');
  };

  if (!isSignedIn) {
    return (
      <div className="bg-[#F7F7F5] min-h-[75vh] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md bg-white border border-[#E5E5E0] rounded-xl p-8 space-y-6">
          <div className="flex items-center justify-center gap-2.5">
            <img
              src="/assets/aistudio/image_ff5eae1b.png"
              alt="SOSTAH"
              className="h-11 w-11 rounded-full object-contain bg-white"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight text-[#0A5C3B]">
              SOSTAH
            </span>
          </div>

          <div className="flex border-b border-[#E5E5E0]">
            <button
              type="button"
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
              className={`flex-1 pb-3 text-sm font-semibold border-b-2 ${
                authMode === 'login'
                  ? 'border-[#0A5C3B] text-[#0A5C3B]'
                  : 'border-transparent text-[#6B6B68]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
              }}
              className={`flex-1 pb-3 text-sm font-semibold border-b-2 ${
                authMode === 'register'
                  ? 'border-[#0A5C3B] text-[#0A5C3B]'
                  : 'border-transparent text-[#6B6B68]'
              }`}
            >
              Create Account
            </button>
          </div>

          <div>
            <h1 className="font-display text-2xl font-bold text-[#171717]">
              {authMode === 'login' ? 'Welcome back' : 'Join SOSTAH'}
            </h1>
            <p className="text-xs text-[#6B6B68] mt-1">
              {authMode === 'login'
                ? 'Access your orders, saved addresses, and curated wishlist.'
                : 'Create a unified marketplace profile for seamless checkout.'}
            </p>
          </div>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-[#525250] mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full h-11 px-3 rounded-md border border-[#E5E5E0] text-sm"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-medium text-[#525250] mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full h-11 px-3 rounded-md border border-[#E5E5E0] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#525250] mb-1">
                Password
              </label>
              <input
                type="password"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                className="w-full h-11 px-3 rounded-md border border-[#E5E5E0] text-sm"
              />
            </div>

            {authError && <p className="text-xs text-[#D9411E]">{authError}</p>}

            <button
              type="submit"
              className="w-full h-11 rounded-md bg-[#0A5C3B] text-white text-sm font-semibold hover:bg-[#D9411E] transition-colors"
            >
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const navItems: { id: AccountTab; label: string; icon: React.ReactNode }[] = [
    { id: 'orders', label: 'Orders', icon: <Package className="w-4 h-4" /> },
    { id: 'profile', label: 'Profile', icon: <User className="w-4 h-4" /> },
    { id: 'addresses', label: 'Address Book', icon: <MapPin className="w-4 h-4" /> },
    { id: 'wishlist', label: `Wishlist (${wishlistProducts.length})`, icon: <Heart className="w-4 h-4" /> },
    { id: 'reviews', label: 'Reviews', icon: <Star className="w-4 h-4" /> },
    {
      id: 'notifications',
      label: `Notifications (${notifications.filter((n) => !n.read).length})`,
      icon: <Bell className="w-4 h-4" />,
    },
  ];

  return (
    <div className="bg-white min-h-[75vh] pb-16">
      <div className="bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0A5C3B]">
              {profile.tier} · Member since {profile.memberSince}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#171717] mt-1">
              {profile.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setIsSignedIn(false)}
            className="self-start sm:self-auto h-9 px-4 rounded-md border border-[#E5E5E0] bg-white text-xs font-medium text-[#171717] hover:bg-[#EFEFED] inline-flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar Navigation (Desktop) & Horizontal Scroll Tabs (Mobile) */}
          <aside className="lg:col-span-3">
            <nav
              aria-label="Account sections"
              className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-2 lg:pb-0"
            >
              {navItems.map((item) => {
                const isActive =
                  activeTab === item.id ||
                  (activeTab === 'order-detail' && item.id === 'orders');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#0A5C3B] text-white'
                        : 'text-[#525250] hover:bg-[#F7F7F5] hover:text-[#0A5C3B]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Content Area */}
          <div className="lg:col-span-9">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  Order History
                </h2>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-5 rounded-xl border border-[#E5E5E0] bg-white space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5E5E0] text-xs">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-semibold text-[#171717]">
                            #{order.id}
                          </span>
                          <span className="text-[#6B6B68]">{order.date}</span>
                          <span className="font-semibold text-[#0A5C3B]">
                            {order.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="font-semibold text-[#171717] tabular-nums">
                            Total: {formatCurrency(order.total)}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedOrderId(order.id);
                              setActiveTab('order-detail');
                            }}
                            className="font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline"
                          >
                            View Details
                          </button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={`${order.id}-${item.productId}`} className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-md overflow-hidden bg-[#EFEFED] border border-[#E5E5E0] shrink-0">
                              <ProductVisual visual={item.visual} alt={item.title} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-semibold text-[#171717] truncate">
                                {item.title}
                              </div>
                              <div className="text-xs text-[#6B6B68]">
                                {item.color} · {item.size} · Qty {item.quantity}
                              </div>
                            </div>
                            <div className="text-sm font-medium text-[#171717] tabular-nums">
                              {formatCurrency(item.price)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'order-detail' && selectedOrder && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline mb-2"
                    >
                      Back to Orders
                    </button>
                    <h2 className="font-display text-xl font-bold text-[#171717]">
                      Order #{selectedOrder.id}
                    </h2>
                  </div>
                  <span className="text-xs font-semibold text-[#0A5C3B]">
                    {selectedOrder.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] text-sm">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6B68]">
                      Shipping Address
                    </div>
                    <p className="text-[#171717] mt-1">{selectedOrder.shippingAddress}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#6B6B68]">
                      Payment Method
                    </div>
                    <p className="text-[#171717] mt-1">{selectedOrder.paymentMethod}</p>
                  </div>
                </div>

                <div className="border border-[#E5E5E0] rounded-xl divide-y divide-[#E5E5E0]">
                  {selectedOrder.items.map((item) => (
                    <div key={item.productId} className="p-4 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-md overflow-hidden bg-[#EFEFED] shrink-0">
                        <ProductVisual visual={item.visual} alt={item.title} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-semibold text-[#171717]">{item.title}</div>
                        <div className="text-xs text-[#6B6B68]">
                          {item.brand} · {item.color} · {item.size} × {item.quantity}
                        </div>
                      </div>
                      <div className="text-sm font-semibold tabular-nums">
                        {formatCurrency(item.price * item.quantity)}
                      </div>
                    </div>
                  ))}
                  <div className="p-4 bg-[#F7F7F5] space-y-1.5 text-sm">
                    <div className="flex justify-between text-[#525250]">
                      <span>Subtotal</span>
                      <span className="tabular-nums">{formatCurrency(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#525250]">
                      <span>Discount</span>
                      <span className="tabular-nums">-{formatCurrency(selectedOrder.discount)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#171717] pt-2 border-t border-[#E5E5E0]">
                      <span>Total</span>
                      <span className="tabular-nums">{formatCurrency(selectedOrder.total)}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <form
                onSubmit={handleSaveProfile}
                className="max-w-lg p-6 rounded-xl border border-[#E5E5E0] space-y-4"
              >
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  Personal Profile
                </h2>
                <div>
                  <label className="block text-xs font-medium text-[#525250] mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#525250] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] bg-[#F7F7F5] text-sm text-[#6B6B68]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#525250] mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full h-10 px-3 rounded-md border border-[#E5E5E0] text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                >
                  Save Changes
                </button>
              </form>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-[#171717]">
                    Saved Addresses
                  </h2>
                  <button
                    type="button"
                    onClick={() => setShowNewAddress((s) => !s)}
                    className="h-9 px-4 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors inline-flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Address</span>
                  </button>
                </div>

                {showNewAddress && (
                  <form
                    onSubmit={handleCreateAddress}
                    className="p-5 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <input
                      type="text"
                      placeholder="Label (e.g. Studio)"
                      value={addrLabel}
                      onChange={(e) => setAddrLabel(e.target.value)}
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Street & Apartment"
                      value={addrStreet}
                      onChange={(e) => setAddrStreet(e.target.value)}
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    />
                    <input
                      type="text"
                      placeholder="City, State"
                      value={addrCity}
                      onChange={(e) => setAddrCity(e.target.value)}
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Postal Code"
                      value={addrPostal}
                      onChange={(e) => setAddrPostal(e.target.value)}
                      className="h-10 px-3 rounded-md bg-white border border-[#E5E5E0] text-sm"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 h-10 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                    >
                      Save New Address
                    </button>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="p-5 rounded-xl border border-[#E5E5E0] flex flex-col justify-between gap-4"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="font-display text-sm font-bold text-[#171717]">
                            {addr.label}
                          </span>
                          {addr.isDefault && (
                            <span className="text-[11px] font-semibold text-[#0A5C3B] inline-flex items-center gap-1">
                              <Check className="w-3 h-3" /> Default
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#525250] mt-2 leading-relaxed">
                          {addr.recipient}
                          <br />
                          {addr.street}
                          <br />
                          {addr.city} {addr.postalCode}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#E5E5E0] text-xs">
                        {!addr.isDefault ? (
                          <button
                            type="button"
                            onClick={() => onSetDefaultAddress(addr.id)}
                            className="font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline"
                          >
                            Set as Default
                          </button>
                        ) : (
                          <span className="text-[#8A8A86]">Primary Delivery</span>
                        )}
                        <button
                          type="button"
                          onClick={() => onRemoveAddress(addr.id)}
                          aria-label={`Delete ${addr.label} address`}
                          className="text-[#8A8A86] hover:text-[#D9411E]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  Saved Wishlist ({wishlistProducts.length})
                </h2>
                {wishlistProducts.length === 0 ? (
                  <div className="p-12 text-center border border-[#E5E5E0] rounded-xl bg-[#F7F7F5] text-sm text-[#6B6B68]">
                    Your wishlist is empty. Tap the heart icon on any product to save it here.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {wishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="border border-[#E5E5E0] rounded-lg overflow-hidden flex flex-col"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenProduct(p)}
                          className="aspect-[4/3] bg-[#EFEFED] overflow-hidden"
                        >
                          <ProductVisual visual={p.visual} alt={p.title} />
                        </button>
                        <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                          <div>
                            <div className="text-[11px] uppercase text-[#6B6B68]">{p.brand}</div>
                            <div className="font-display text-sm font-semibold text-[#171717] mt-0.5">
                              {p.title}
                            </div>
                            <div className="text-sm font-bold text-[#171717] tabular-nums mt-1">
                              {formatCurrency(p.price)}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => onAddToCart(p)}
                              className="flex-1 h-9 rounded-md bg-[#0A5C3B] text-white text-xs font-semibold hover:bg-[#D9411E] transition-colors"
                            >
                              Move to Bag
                            </button>
                            <button
                              type="button"
                              onClick={() => onToggleWishlist(p.id)}
                              aria-label={`Remove ${p.title}`}
                              className="h-9 w-9 rounded-md border border-[#E5E5E0] flex items-center justify-center text-[#6B6B68] hover:text-[#D9411E]"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  My Reviews
                </h2>
                <div className="p-5 rounded-xl border border-[#E5E5E0] space-y-2">
                  <div className="flex items-center justify-between text-xs text-[#6B6B68]">
                    <span className="font-semibold text-[#171717]">
                      Sculptural Ceramic &amp; Linen Table Lamp
                    </span>
                    <span>Nov 14, 2026</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[#D9411E] text-[#D9411E]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#525250]">
                    Warm ambient glow and tactile raw stoneware finish. Arrived in zero-plastic molded pulp packaging.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#171717]">
                  Notifications
                </h2>
                <div className="border border-[#E5E5E0] rounded-xl divide-y divide-[#E5E5E0]">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-4 flex items-start justify-between gap-4 ${
                        n.read ? 'bg-white' : 'bg-[#F7F7F5]'
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#171717]">
                          {n.title}
                        </div>
                        <p className="text-xs text-[#525250] mt-1">{n.message}</p>
                        <div className="text-[11px] text-[#8A8A86] mt-1.5">{n.time}</div>
                      </div>
                      {!n.read && (
                        <button
                          type="button"
                          onClick={() => onMarkNotificationRead(n.id)}
                          className="text-xs font-semibold text-[#0A5C3B] hover:text-[#D9411E] hover:underline whitespace-nowrap shrink-0"
                        >
                          Mark read
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
