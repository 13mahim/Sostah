import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import type {
  Address,
  CartItem,
  CustomerProfile,
  FilterState,
  NotificationItem,
  Order,
  Product,
  SortOption,
  ViewRoute,
} from './types/marketplace';
import {
  INITIAL_ADDRESSES,
  INITIAL_CUSTOMER_PROFILE,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  PRODUCTS,
} from './data/mockData';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { AccountPage } from './components/AccountPage';
import { SellerDashboard, SellerStoreView } from './components/SellerViews';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { Footer } from './components/Footer';

const DEFAULT_FILTERS: FilterState = {
  search: '',
  category: 'All',
  brands: [],
  minPrice: 0,
  maxPrice: 450,
  minRating: 0,
  colors: [],
  sizes: [],
  inStockOnly: false,
  discountOnly: false,
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewRoute>('home');
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Wool Overcoat',
    'Aether Audio',
  ]);

  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([
    PRODUCTS[1].id,
    PRODUCTS[2].id,
  ]);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      productId: PRODUCTS[0].id,
      title: PRODUCTS[0].title,
      brand: PRODUCTS[0].brand,
      price: PRODUCTS[0].price,
      originalPrice: PRODUCTS[0].originalPrice,
      quantity: 1,
      selectedColor: PRODUCTS[0].colors[0].name,
      selectedSize: PRODUCTS[0].sizes[1] || 'M',
      visual: PRODUCTS[0].visual,
      sellerName: PRODUCTS[0].sellerName,
    },
  ]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);

  const [wishlistIds, setWishlistIds] = useState<string[]>([
    PRODUCTS[1].id,
    PRODUCTS[5].id,
  ]);

  const [profile, setProfile] = useState<CustomerProfile>(INITIAL_CUSTOMER_PROFILE);
  const [addresses, setAddresses] = useState<Address[]>(INITIAL_ADDRESSES);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  const [activeSellerId, setActiveSellerId] = useState<string>('s-kova');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToast(msg);
  };

  const navigateView = (view: ViewRoute, sellerId?: string) => {
    if (sellerId) setActiveSellerId(sellerId);
    setCurrentView(view);
    scrollToTop();
  };

  const navigateCategory = (category: string) => {
    setFilters({ ...DEFAULT_FILTERS, category, search: '' });
    setSearchQuery('');
    setCurrentView('shop');
    scrollToTop();
  };

  const navigateBrand = (brand: string) => {
    setFilters({ ...DEFAULT_FILTERS, category: 'All', brands: [brand] });
    setCurrentView('shop');
    scrollToTop();
  };

  const submitSearch = (query: string) => {
    const trimmed = query.trim();
    if (trimmed) {
      setRecentSearches((prev) =>
        [trimmed, ...prev.filter((q) => q.toLowerCase() !== trimmed.toLowerCase())].slice(
          0,
          5
        )
      );
    }
    setFilters({ ...DEFAULT_FILTERS, category: 'All', search: trimmed });
    setCurrentView('shop');
    scrollToTop();
  };

  const openProduct = (product: Product) => {
    setSelectedProductId(product.id);
    setRecentlyViewedIds((prev) =>
      [product.id, ...prev.filter((id) => id !== product.id)].slice(0, 6)
    );
    setCurrentView('product');
    scrollToTop();
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from wishlist.' : 'Saved to wishlist.');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (
    product: Product,
    color?: string,
    size?: string,
    quantity = 1
  ) => {
    const selectedColor = color || product.colors[0]?.name || 'Standard';
    const selectedSize = size || product.sizes[0] || 'One Size';

    setCartItems((prev) => {
      const idx = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.selectedColor === selectedColor &&
          item.selectedSize === selectedSize
      );
      if (idx >= 0) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          title: product.title,
          brand: product.brand,
          price: product.price,
          originalPrice: product.originalPrice,
          quantity,
          selectedColor,
          selectedSize,
          visual: product.visual,
          sellerName: product.sellerName,
        },
      ];
    });

    setCartDrawerOpen(true);
    showToast(`Added ${product.title} to your bag.`);
  };

  const buyNow = (
    product: Product,
    color: string,
    size: string,
    quantity: number
  ) => {
    addToCart(product, color, size, quantity);
    setCartDrawerOpen(false);
    setCurrentView('cart');
    scrollToTop();
  };

  const updateCartQuantity = (
    productId: string,
    color: string,
    size: string,
    delta: number
  ) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.selectedColor === color &&
          item.selectedSize === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, color: string, size: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
    showToast('Item removed from bag.');
  };

  const handlePlaceOrder = (order: Order) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    showToast(`Order #${order.id} confirmed.`);
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const selectedProduct =
    products.find((p) => p.id === selectedProductId) || products[0];
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const isPortalChromeHidden =
    currentView === 'seller-dashboard' || currentView === 'admin-dashboard';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#171717]">
      {!isPortalChromeHidden && (
        <Header
          currentView={currentView}
          activeCategory={filters.category}
          searchQuery={searchQuery}
          recentSearches={recentSearches}
          products={products}
          cartCount={cartCount}
          wishlistCount={wishlistIds.length}
          onSearchChange={setSearchQuery}
          onSubmitSearch={submitSearch}
          onNavigateView={navigateView}
          onNavigateCategory={navigateCategory}
          onOpenProduct={openProduct}
          onOpenCartDrawer={() => setCartDrawerOpen(true)}
        />
      )}

      <main className="flex-1">
        {currentView === 'home' && (
          <HomePage
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onQuickView={setQuickViewProduct}
            onAddToCart={(p) => addToCart(p)}
            onNavigateCategory={navigateCategory}
            onNavigateBrand={navigateBrand}
            onShowToast={showToast}
          />
        )}

        {currentView === 'shop' && (
          <ShopPage
            products={products}
            filters={filters}
            sortBy={sortBy}
            wishlistIds={wishlistIds}
            onChangeFilters={setFilters}
            onChangeSort={setSortBy}
            onResetFilters={() => {
              setFilters(DEFAULT_FILTERS);
              setSearchQuery('');
            }}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onQuickView={setQuickViewProduct}
            onAddToCart={(p) => addToCart(p)}
            onNavigateHome={() => navigateView('home')}
          />
        )}

        {currentView === 'product' && (
          <ProductDetailPage
            key={selectedProduct.id}
            product={selectedProduct}
            allProducts={products}
            recentlyViewedIds={recentlyViewedIds}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onAddToCart={addToCart}
            onBuyNow={buyNow}
            onOpenProduct={openProduct}
            onQuickView={setQuickViewProduct}
            onNavigateCategory={navigateCategory}
            onOpenSellerStore={(sellerId) => navigateView('seller-store', sellerId)}
            onShowToast={showToast}
          />
        )}

        {currentView === 'cart' && (
          <CartPage
            items={cartItems}
            recommendedProducts={products.filter((p) => p.isRecommended)}
            wishlistIds={wishlistIds}
            onUpdateQuantity={updateCartQuantity}
            onRemoveItem={removeCartItem}
            onContinueShopping={() => navigateCategory('All')}
            onPlaceOrder={handlePlaceOrder}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onQuickView={setQuickViewProduct}
            onAddToCart={(p) => addToCart(p)}
            onViewOrderAccount={() => navigateView('account')}
          />
        )}

        {currentView === 'account' && (
          <AccountPage
            profile={profile}
            addresses={addresses}
            orders={orders}
            notifications={notifications}
            wishlistProducts={wishlistProducts}
            onUpdateProfile={setProfile}
            onAddAddress={(addr) => setAddresses((prev) => [...prev, addr])}
            onSetDefaultAddress={(id) =>
              setAddresses((prev) =>
                prev.map((a) => ({ ...a, isDefault: a.id === id }))
              )
            }
            onRemoveAddress={(id) =>
              setAddresses((prev) => prev.filter((a) => a.id !== id))
            }
            onMarkNotificationRead={(id) =>
              setNotifications((prev) =>
                prev.map((n) => (n.id === id ? { ...n, read: true } : n))
              )
            }
            onToggleWishlist={toggleWishlist}
            onAddToCart={(p) => addToCart(p)}
            onOpenProduct={openProduct}
            onShowToast={showToast}
          />
        )}

        {currentView === 'seller-store' && (
          <SellerStoreView
            sellerId={activeSellerId}
            products={products}
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onOpenProduct={openProduct}
            onQuickView={setQuickViewProduct}
            onAddToCart={(p) => addToCart(p)}
            onOpenSellerDashboard={() => navigateView('seller-dashboard')}
            onBackHome={() => navigateView('home')}
          />
        )}

        {currentView === 'seller-dashboard' && (
          <SellerDashboard
            products={products}
            onAddProduct={(p) => setProducts((prev) => [p, ...prev])}
            onUpdateStock={(id, nextStock) => {
              setProducts((prev) =>
                prev.map((p) => (p.id === id ? { ...p, stock: nextStock } : p))
              );
              showToast('Inventory updated.');
            }}
            onOpenStorefront={() => navigateView('seller-store', 's-kova')}
            onBackMarketplace={() => navigateView('home')}
            onShowToast={showToast}
          />
        )}

        {currentView === 'admin-dashboard' && (
          <AdminDashboard
            products={products}
            onBackMarketplace={() => navigateView('home')}
            onShowToast={showToast}
          />
        )}
      </main>

      {!isPortalChromeHidden && (
        <Footer
          onNavigateCategory={navigateCategory}
          onNavigateView={navigateView}
        />
      )}

      {/* Mini-Cart Slide-Over Drawer */}
      <CartDrawer
        isOpen={cartDrawerOpen}
        items={cartItems}
        onClose={() => setCartDrawerOpen(false)}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeCartItem}
        onViewCartPage={() => navigateView('cart')}
        onContinueShopping={() => navigateCategory('All')}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        key={quickViewProduct?.id || 'closed'}
        product={quickViewProduct}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={addToCart}
        onToggleWishlist={toggleWishlist}
        onViewFullDetails={openProduct}
      />

      {/* Toast Message */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 px-4 py-3 rounded-lg bg-[#072B1D] text-white text-xs font-medium shadow-xl flex items-center gap-2 border border-[#0A5C3B]"
        >
          <Check className="w-4 h-4 text-[#4ADE80] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
