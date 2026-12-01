import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCartTotals,
  calculateDiscountPercent,
  filterProducts,
  formatCountdown,
  getSearchSuggestions,
  sortProducts,
} from './marketplaceLogic';
import type { CartItem, CategoryTile, FilterState, Product } from '../types/marketplace';

const sampleProducts: Product[] = [
  {
    id: 'p1',
    slug: 'wool-coat',
    title: 'Tailored Wool Overcoat',
    brand: 'Kova Studio',
    category: 'Women',
    department: 'FASHION',
    subcategory: 'Outerwear',
    price: 220,
    originalPrice: 280,
    rating: 4.9,
    reviewCount: 42,
    stock: 12,
    isNewArrival: true,
    sellerId: 's1',
    sellerName: 'Kova Studio',
    colors: [{ name: 'Charcoal', hex: '#262626' }],
    sizes: ['S', 'M', 'L'],
    description: 'Tailored Italian wool overcoat.',
    specs: [],
    deliveryEstimate: '2-3 days',
    visual: { artworkKind: 'coat', accentTone: '#171717' },
    reviews: [],
    questions: [],
  },
  {
    id: 'p2',
    slug: 'anc-headphones',
    title: 'Studio Reference Headphones',
    brand: 'Aether Audio',
    category: 'Electronics',
    department: 'ELECTRONICS',
    subcategory: 'Audio',
    price: 349,
    rating: 4.7,
    reviewCount: 118,
    stock: 0,
    isNewArrival: false,
    sellerId: 's2',
    sellerName: 'Aether Audio',
    colors: [{ name: 'Silver', hex: '#D4D4D8' }],
    sizes: ['One Size'],
    description: 'Active noise cancelling headphones.',
    specs: [],
    deliveryEstimate: 'Next day',
    visual: { artworkKind: 'headphones', accentTone: '#52525B' },
    reviews: [],
    questions: [],
  },
  {
    id: 'p3',
    slug: 'stoneware-lamp',
    title: 'Alabaster Table Lamp',
    brand: 'Nordic Form',
    category: 'Home & Living',
    department: 'HOME',
    subcategory: 'Lighting',
    price: 125,
    originalPrice: 150,
    rating: 4.5,
    reviewCount: 28,
    stock: 9,
    isNewArrival: true,
    sellerId: 's3',
    sellerName: 'Nordic Form',
    colors: [{ name: 'Sand', hex: '#E5DFD5' }],
    sizes: ['One Size'],
    description: 'Sculptural ceramic lamp.',
    specs: [],
    deliveryEstimate: '3-5 days',
    visual: { artworkKind: 'lamp', accentTone: '#78716C' },
    reviews: [],
    questions: [],
  },
];

const defaultFilters: FilterState = {
  search: '',
  category: 'All',
  brands: [],
  minPrice: 0,
  maxPrice: 1000,
  minRating: 0,
  colors: [],
  sizes: [],
  inStockOnly: false,
  discountOnly: false,
};

test('calculateDiscountPercent computes accurate integer discount', () => {
  assert.equal(calculateDiscountPercent(220, 280), 21);
  assert.equal(calculateDiscountPercent(100, 100), 0);
  assert.equal(calculateDiscountPercent(100, undefined), 0);
});

test('formatCountdown pads hours, minutes, and seconds', () => {
  assert.deepEqual(formatCountdown(3665), { hours: '01', minutes: '01', seconds: '05' });
  assert.deepEqual(formatCountdown(-10), { hours: '00', minutes: '00', seconds: '00' });
});

test('filterProducts respects Fashion rollup, stock, and discount filters', () => {
  const fashion = filterProducts(sampleProducts, { ...defaultFilters, category: 'Fashion' });
  assert.equal(fashion.length, 1);
  assert.equal(fashion[0].id, 'p1');

  const inStockDiscounted = filterProducts(sampleProducts, {
    ...defaultFilters,
    inStockOnly: true,
    discountOnly: true,
  });
  assert.deepEqual(
    inStockDiscounted.map((p) => p.id),
    ['p1', 'p3']
  );
});

test('sortProducts orders by price-asc, price-desc, and discount', () => {
  assert.deepEqual(
    sortProducts(sampleProducts, 'price-asc').map((p) => p.id),
    ['p3', 'p1', 'p2']
  );
  assert.deepEqual(
    sortProducts(sampleProducts, 'price-desc').map((p) => p.id),
    ['p2', 'p1', 'p3']
  );
  assert.deepEqual(
    sortProducts(sampleProducts, 'discount').map((p) => p.id),
    ['p1', 'p3', 'p2']
  );
});

test('getSearchSuggestions matches products and categories', () => {
  const categories: CategoryTile[] = [
    {
      id: 'c1',
      name: 'Electronics',
      subtitle: 'Audio & Tech',
      itemCount: 24,
      artworkKind: 'headphones',
      accentTone: '#171717',
      filterCategory: 'Electronics',
    },
  ];
  const res = getSearchSuggestions('audio', sampleProducts, categories, ['Audio Gear', 'Coats']);
  assert.equal(res.products.length, 1);
  assert.equal(res.products[0].id, 'p2');
  assert.equal(res.categories.length, 1);
});

test('calculateCartTotals applies coupon codes and free shipping threshold', () => {
  const items: CartItem[] = [
    {
      productId: 'p3',
      title: 'Alabaster Table Lamp',
      brand: 'Nordic Form',
      price: 125,
      quantity: 1,
      selectedColor: 'Sand',
      selectedSize: 'One Size',
      visual: { artworkKind: 'lamp', accentTone: '#78716C' },
      sellerName: 'Nordic Form',
    },
  ];

  const belowFree = calculateCartTotals(items, '', 'standard');
  assert.equal(belowFree.subtotal, 125);
  assert.equal(belowFree.shippingCost, 9);
  assert.equal(belowFree.freeShippingRemaining, 25);
  assert.equal(belowFree.total, 134);

  const withCoupon = calculateCartTotals(items, 'SOSTAH15', 'express');
  assert.equal(withCoupon.couponApplied, true);
  assert.equal(withCoupon.discountAmount, 18.75);
  assert.equal(withCoupon.shippingCost, 14);
  assert.equal(withCoupon.total, 120.25);

  const empty = calculateCartTotals([], 'SOSTAH15', 'standard');
  assert.equal(empty.total, 0);
  assert.equal(empty.shippingCost, 0);
});
