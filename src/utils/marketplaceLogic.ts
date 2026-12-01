import type {
  CartItem,
  CategoryTile,
  FilterState,
  Product,
  SortOption,
} from '../types/marketplace';

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function calculateDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) {
    return 0;
  }
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function formatCountdown(totalSeconds: number): {
  hours: string;
  minutes: string;
  seconds: string;
} {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return {
    hours: String(hrs).padStart(2, '0'),
    minutes: String(mins).padStart(2, '0'),
    seconds: String(secs).padStart(2, '0'),
  };
}

export function filterProducts(products: Product[], filters: FilterState): Product[] {
  const query = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    if (query) {
      const matchesQuery =
        product.title.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.subcategory.toLowerCase().includes(query) ||
        product.sellerName.toLowerCase().includes(query);
      if (!matchesQuery) return false;
    }

    if (filters.category && filters.category !== 'All') {
      if (filters.category === 'Fashion') {
        const fashionCats = ['Fashion', 'Men', 'Women'];
        if (!fashionCats.includes(product.category)) return false;
      } else if (filters.category === 'New Arrivals') {
        if (!product.isNewArrival && product.badge !== 'New') return false;
      } else if (filters.category === 'Offers') {
        if (!product.originalPrice || product.originalPrice <= product.price) return false;
      } else if (product.category !== filters.category) {
        return false;
      }
    }

    if (filters.newArrivalsOnly && !product.isNewArrival && product.badge !== 'New') {
      return false;
    }

    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    if (product.price < filters.minPrice || product.price > filters.maxPrice) {
      return false;
    }

    if (filters.minRating > 0 && product.rating < filters.minRating) {
      return false;
    }

    if (filters.colors.length > 0) {
      const productColorNames = product.colors.map((c) => c.name);
      const hasColor = filters.colors.some((c) => productColorNames.includes(c));
      if (!hasColor) return false;
    }

    if (filters.sizes.length > 0) {
      const hasSize = filters.sizes.some((s) => product.sizes.includes(s));
      if (!hasSize) return false;
    }

    if (filters.inStockOnly && product.stock <= 0) {
      return false;
    }

    if (filters.discountOnly) {
      if (!product.originalPrice || product.originalPrice <= product.price) {
        return false;
      }
    }

    return true;
  });
}

export function sortProducts(products: Product[], sortBy: SortOption): Product[] {
  const copy = [...products];
  switch (sortBy) {
    case 'price-asc':
      return copy.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return copy.sort((a, b) => b.price - a.price);
    case 'rating':
      return copy.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
    case 'discount':
      return copy.sort(
        (a, b) =>
          calculateDiscountPercent(b.price, b.originalPrice) -
          calculateDiscountPercent(a.price, a.originalPrice)
      );
    case 'newest':
      return copy.sort((a, b) => Number(Boolean(b.isNewArrival)) - Number(Boolean(a.isNewArrival)));
    case 'featured':
    default:
      return copy;
  }
}

export interface SearchSuggestionsResult {
  products: Product[];
  categories: CategoryTile[];
  queries: string[];
}

export function getSearchSuggestions(
  query: string,
  products: Product[],
  categories: CategoryTile[],
  popularQueries: string[]
): SearchSuggestionsResult {
  const trimmed = query.trim().toLowerCase();

  if (!trimmed) {
    return {
      products: products.slice(0, 4),
      categories: categories.slice(0, 4),
      queries: popularQueries.slice(0, 5),
    };
  }

  const matchedProducts = products
    .filter(
      (p) =>
        p.title.toLowerCase().includes(trimmed) ||
        p.brand.toLowerCase().includes(trimmed) ||
        p.category.toLowerCase().includes(trimmed) ||
        p.subcategory.toLowerCase().includes(trimmed)
    )
    .slice(0, 5);

  const matchedCategories = categories
    .filter(
      (c) =>
        c.name.toLowerCase().includes(trimmed) ||
        c.subtitle.toLowerCase().includes(trimmed)
    )
    .slice(0, 3);

  const matchedQueries = popularQueries
    .filter((q) => q.toLowerCase().includes(trimmed))
    .slice(0, 4);

  return {
    products: matchedProducts,
    categories: matchedCategories,
    queries: matchedQueries,
  };
}

export const FREE_SHIPPING_THRESHOLD = 150;

export interface CartTotals {
  subtotal: number;
  discountAmount: number;
  shippingCost: number;
  total: number;
  itemCount: number;
  freeShippingRemaining: number;
  couponApplied: boolean;
  couponMessage: string;
}

const VALID_COUPONS: Record<string, number> = {
  SOSTAH15: 0.15,
  WELCOME10: 0.1,
  STUDIO20: 0.2,
};

export function calculateCartTotals(
  items: CartItem[],
  couponCode: string,
  shippingMethod: 'standard' | 'express'
): CartTotals {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const normalizedCoupon = couponCode.trim().toUpperCase();
  const discountRate = VALID_COUPONS[normalizedCoupon] ?? 0;
  const couponApplied = discountRate > 0 && subtotal > 0;
  const discountAmount = couponApplied ? Number((subtotal * discountRate).toFixed(2)) : 0;

  let couponMessage = '';
  if (normalizedCoupon && !couponApplied && subtotal > 0) {
    couponMessage = 'Invalid code. Try SOSTAH15 or WELCOME10.';
  } else if (couponApplied) {
    couponMessage = `${normalizedCoupon} applied (${Math.round(discountRate * 100)}% off)`;
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - discountedSubtotal);

  let shippingCost = 0;
  if (items.length > 0) {
    if (shippingMethod === 'express') {
      shippingCost = 14;
    } else {
      shippingCost = discountedSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 9;
    }
  }

  const total = Number((discountedSubtotal + shippingCost).toFixed(2));

  return {
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount,
    shippingCost,
    total,
    itemCount,
    freeShippingRemaining: Number(freeShippingRemaining.toFixed(2)),
    couponApplied,
    couponMessage,
  };
}
