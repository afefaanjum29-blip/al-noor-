import React, { useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/catalog';
import { PageRoute } from '../types/store';
import { BrandEmblem } from './GeometricMotif';

const PRIMARY_NAV: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Shop', route: 'shop' },
  { label: 'Collections', route: 'collections' },
  { label: 'New Arrivals', route: 'new-arrivals' },
  { label: 'About', route: 'about' },
];

export function Header() {
  const {
    route,
    navigate,
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    setIsSearchOpen,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  const handleNav = (nextRoute: PageRoute) => {
    setMobileMenuOpen(false);
    if (nextRoute === 'shop') {
      navigate('shop', { category: 'All' });
    } else {
      navigate(nextRoute);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#DDD2C0]">
      {!bannerDismissed && (
        <div className="bg-[#141210] text-[#F3EDE2] text-[12px] leading-none h-9 px-4 flex items-center justify-between">
          <span className="hidden sm:inline w-5" aria-hidden="true" />
          <p className="truncate text-center tracking-wide">
            Complimentary insured delivery across India on orders above ₹5,000
            <span className="mx-2 text-[#B89352]" aria-hidden="true">·</span>
            <button
              onClick={() => navigate('tracking')}
              className="underline underline-offset-4 decoration-[#B89352] hover:text-[#D4B982] transition-colors whitespace-nowrap"
            >
              Track Order
            </button>
          </p>
          <button
            onClick={() => setBannerDismissed(true)}
            aria-label="Dismiss announcement"
            className="p-1 text-[#B89352] hover:text-[#FAF7F2] transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#141210] hover:text-[#8C6B32] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352] rounded"
          >
            <BrandEmblem className="w-5 h-5 text-[#B89352] transition-transform duration-300 group-hover:rotate-45" />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] text-[#141210] whitespace-nowrap shrink-0">
              {BUSINESS_INFO.brandName}
            </span>
          </button>
        </div>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-[#4F463B]"
        >
          {PRIMARY_NAV.map((item) => {
            const active =
              route === item.route ||
              (item.route === 'shop' && route === 'product');
            return (
              <button
                key={item.route}
                onClick={() => handleNav(item.route)}
                data-active={active ? 'true' : 'false'}
                className={`nav-link-underline whitespace-nowrap shrink-0 transition-colors ${
                  active ? 'text-[#141210]' : 'hover:text-[#141210]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Essential shopping affordances */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search abayas"
            className="p-2.5 text-[#141210] hover:text-[#8C6B32] transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            onClick={() => handleNav('wishlist')}
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative p-2.5 text-[#141210] hover:text-[#8C6B32] transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
          >
            <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#B89352] text-[#FAF7F2] text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {wishlist.length}
              </span>
            )}
          </button>

          <button
            onClick={() => handleNav('account')}
            aria-label="My Account"
            className="hidden sm:flex p-2.5 text-[#141210] hover:text-[#8C6B32] transition-colors rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
          </button>

          <button
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative flex items-center gap-1.5 py-2 px-2.5 sm:px-3.5 text-[#FAF7F2] bg-[#141210] hover:bg-[#2A241E] transition-colors rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
          >
            <ShoppingBag className="w-4 h-4 text-[#D4B982]" strokeWidth={1.7} />
            <span className="text-[12px] font-medium tracking-wide tabular-nums">
              <span className="hidden sm:inline">Bag </span>({cartCount})
            </span>
          </button>
        </div>
      </div>

      {/* Mobile slide-in navigation drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#141210]/55 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-80 max-w-[85vw] bg-[#FAF7F2] h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[#DDD2C0]">
                <div className="flex items-center gap-2">
                  <BrandEmblem className="w-5 h-5 text-[#B89352]" />
                  <span className="font-serif text-xl font-semibold text-[#141210]">
                    {BUSINESS_INFO.brandName}
                  </span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#4F463B] hover:text-[#141210]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-1">
                {PRIMARY_NAV.map((item) => (
                  <button
                    key={item.route}
                    onClick={() => handleNav(item.route)}
                    className={`text-left py-3 px-2 font-serif text-2xl border-b border-[#E8DFD1] transition-colors ${
                      route === item.route ? 'text-[#8C6B32]' : 'text-[#141210] hover:text-[#8C6B32]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => handleNav('contact')}
                  className="text-left py-3 px-2 font-serif text-2xl border-b border-[#E8DFD1] text-[#141210] hover:text-[#8C6B32]"
                >
                  Contact Us
                </button>
                <button
                  onClick={() => handleNav('account')}
                  className="text-left py-3 px-2 font-serif text-2xl border-b border-[#E8DFD1] text-[#141210] hover:text-[#8C6B32]"
                >
                  My Account
                </button>
                <button
                  onClick={() => handleNav('tracking')}
                  className="text-left py-3 px-2 font-serif text-2xl border-b border-[#E8DFD1] text-[#141210] hover:text-[#8C6B32]"
                >
                  Order Tracking
                </button>
                <button
                  onClick={() => handleNav('cart')}
                  className="text-left py-3 px-2 font-serif text-2xl text-[#141210] hover:text-[#8C6B32]"
                >
                  Shopping Cart ({cartCount})
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DDD2C0] text-xs text-[#6E6355] space-y-1.5">
              <p className="font-medium text-[#141210]">{BUSINESS_INFO.phoneDisplay}</p>
              <p>{BUSINESS_INFO.location}</p>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
