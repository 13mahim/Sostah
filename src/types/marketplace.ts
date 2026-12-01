export type VisualArtworkKind =
  | 'coat'
  | 'knit'
  | 'bag'
  | 'sneaker'
  | 'headphones'
  | 'speaker'
  | 'keyboard'
  | 'watch'
  | 'lamp'
  | 'vase'
  | 'kettle'
  | 'serum'
  | 'fragrance'
  | 'sunglasses'
  | 'kids-set'
  | 'desk-tray';

export interface ProductVisualSpec {
  primaryImage?: string;
  secondaryImage?: string;
  artworkKind: VisualArtworkKind;
  accentTone: string;
}

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductSpecItem {
  label: string;
  value: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
}

export interface QuestionItem {
  id: string;
  author: string;
  question: string;
  answer: string;
  date: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  brand: string;
  category:
    | 'Fashion'
    | 'Men'
    | 'Women'
    | 'Kids'
    | 'Electronics'
    | 'Home & Living'
    | 'Beauty'
    | 'Accessories';
  department: 'ALL' | 'FASHION' | 'ELECTRONICS' | 'HOME';
  subcategory: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  badge?: 'New' | 'Best Seller' | 'Trending' | 'Flash Deal';
  isFlashSale?: boolean;
  isNewArrival?: boolean;
  isTrending?: boolean;
  isRecommended?: boolean;
  sellerId: string;
  sellerName: string;
  colors: ProductColorOption[];
  sizes: string[];
  description: string;
  specs: ProductSpecItem[];
  deliveryEstimate: string;
  visual: ProductVisualSpec;
  reviews: ReviewItem[];
  questions: QuestionItem[];
}

export interface CategoryTile {
  id: string;
  name: string;
  subtitle: string;
  itemCount: number;
  image?: string;
  artworkKind: VisualArtworkKind;
  accentTone: string;
  filterCategory: string;
}

export interface MegaMenuColumn {
  heading: string;
  links: { label: string; category: string }[];
}

export interface NavCategoryItem {
  id: string;
  label: string;
  categoryKey: string;
  columns?: MegaMenuColumn[];
  featuredTitle?: string;
  featuredSubtitle?: string;
  featuredImage?: string;
}

export interface BrandItem {
  id: string;
  name: string;
  origin: string;
  tagline: string;
  productCount: number;
}

export interface CartItem {
  productId: string;
  title: string;
  brand: string;
  price: number;
  originalPrice?: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  visual: ProductVisualSpec;
  sellerName: string;
}

export interface Address {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface OrderItemSummary {
  productId: string;
  title: string;
  brand: string;
  quantity: number;
  price: number;
  color: string;
  size: string;
  visual: ProductVisualSpec;
}

export interface Order {
  id: string;
  date: string;
  status: 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  paymentMethod: 'Card' | 'Cash on Delivery';
  shippingAddress: string;
  items: OrderItemSummary[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'order' | 'offer' | 'account';
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  memberSince: string;
  tier: string;
}

export interface SellerStore {
  id: string;
  name: string;
  handle: string;
  rating: number;
  reviewCount: number;
  followers: string;
  responseRate: string;
  shipOnTime: string;
  location: string;
  joined: string;
  bio: string;
  bannerImage: string;
  categories: string[];
}

export interface SellerOrder {
  id: string;
  customer: string;
  date: string;
  itemsCount: number;
  total: number;
  status: 'Pending' | 'Packed' | 'Shipped' | 'Delivered';
}

export interface AdminCoupon {
  code: string;
  discountPercent: number;
  uses: number;
  status: 'Active' | 'Paused';
  expiry: string;
}

export interface AdminCampaign {
  id: string;
  name: string;
  placement: string;
  startDate: string;
  endDate: string;
  ctr: string;
  status: 'Live' | 'Scheduled' | 'Draft';
}

export interface AdminSellerRow {
  id: string;
  storeName: string;
  owner: string;
  category: string;
  revenue: number;
  commissionRate: number;
  rating: number;
  status: 'Verified' | 'Pending Review' | 'Suspended';
}

export type SortOption =
  | 'featured'
  | 'newest'
  | 'price-asc'
  | 'price-desc'
  | 'rating'
  | 'discount';

export interface FilterState {
  search: string;
  category: string;
  brands: string[];
  minPrice: number;
  maxPrice: number;
  minRating: number;
  colors: string[];
  sizes: string[];
  inStockOnly: boolean;
  discountOnly: boolean;
  newArrivalsOnly?: boolean;
}

export type ViewRoute =
  | 'home'
  | 'shop'
  | 'product'
  | 'cart'
  | 'account'
  | 'seller-store'
  | 'seller-dashboard'
  | 'admin-dashboard';
