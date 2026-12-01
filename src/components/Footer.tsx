import React from 'react';
import type { ViewRoute } from '../types/marketplace';

interface FooterProps {
  onNavigateCategory: (category: string) => void;
  onNavigateView: (view: ViewRoute, sellerId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateCategory, onNavigateView }) => {
  return (
    <footer className="bg-[#072B1D] text-white border-t border-[#0E4831] pb-20 md:pb-0">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* About SOSTAH */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2 pr-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/image_ff5eae1b.png"
                alt="SOSTAH logo"
                className="h-12 w-12 rounded-full bg-white p-0.5 object-contain"
              />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                SOSTAH
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed mt-3.5 max-w-sm">
              A multi-category digital marketplace connecting discerning shoppers with
              independent design houses, acoustic engineers, and global lifestyle brands.
            </p>
            <div className="flex items-center gap-4 mt-5 text-xs text-white/80">
              <a href="#instagram" onClick={(e) => e.preventDefault()} className="hover:text-[#F58569] transition-colors">
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a href="#x" onClick={(e) => e.preventDefault()} className="hover:text-[#F58569] transition-colors">
                X / Twitter
              </a>
              <span aria-hidden="true">·</span>
              <a href="#linkedin" onClick={(e) => e.preventDefault()} className="hover:text-[#F58569] transition-colors">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              {['Women', 'Men', 'Electronics', 'Home & Living', 'Beauty', 'Accessories', 'Kids'].map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onNavigateCategory(cat)}
                      className="hover:text-[#F58569] transition-colors text-left"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Customer Service & Help */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
              Customer Service
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  My Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Track Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('cart')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Shopping Bag
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateCategory('Offers')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Promotions &amp; Offers
                </button>
              </li>
              <li>
                <span className="text-white/70">support@sostah.com</span>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
              Policies
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Shipping &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Privacy Notice
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Terms of Use
                </button>
              </li>
            </ul>
          </div>

          {/* Seller & Platform */}
          <div>
            <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-white/60 mb-4">
              Marketplace Portals
            </h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('seller-store', 's-kova')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Featured Seller Store
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('seller-dashboard')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Seller Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigateView('admin-dashboard')}
                  className="hover:text-[#F58569] transition-colors text-left"
                >
                  Admin Console
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 SOSTAH Marketplace. All rights reserved.</p>
          <p>Curated multi-vendor commerce · San Francisco · Copenhagen · Tokyo</p>
        </div>
      </div>
    </footer>
  );
};
