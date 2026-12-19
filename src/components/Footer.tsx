import React from 'react';
import { Facebook, Instagram, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_CATEGORIES, BUSINESS_INFO, buildWhatsAppUrl } from '../data/catalog';
import { BrandEmblem, WhatsAppIcon } from './GeometricMotif';

export function Footer() {
  const { navigate, setActivePolicy } = useStore();

  return (
    <footer className="bg-[#141210] text-[#E8DFD1] islamic-pattern-dark border-t border-[#B89352]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#F3EDE2]/12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-2.5 text-left group"
            >
              <BrandEmblem className="w-6 h-6 text-[#D4B982]" />
              <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#FAF7F2]">
                {BUSINESS_INFO.brandName}
              </span>
            </button>
            <p className="text-sm leading-relaxed text-[#CFC4B2] max-w-sm">
              Handcrafted Arabian luxury abayas, Dubai silhouettes, Turkish pleated crepes,
              and Medina silk hijabs tailored in Hyderabad for women who prize timeless modest elegance.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Al-Noor Atelier on Instagram"
                className="w-10 h-10 rounded-full border border-[#D4B982]/35 flex items-center justify-center text-[#D4B982] hover:bg-[#B89352] hover:text-[#141210] hover:border-[#B89352] transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BUSINESS_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Al-Noor Atelier on Facebook"
                className="w-10 h-10 rounded-full border border-[#D4B982]/35 flex items-center justify-center text-[#D4B982] hover:bg-[#B89352] hover:text-[#141210] hover:border-[#B89352] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={buildWhatsAppUrl('Assalamu Alaikum! I would like to enquire about Al-Noor Atelier abayas.')}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="w-10 h-10 rounded-full border border-[#D4B982]/35 flex items-center justify-center text-[#D4B982] hover:bg-[#25D366] hover:text-[#141210] hover:border-[#25D366] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#FAF7F2]">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-[#CFC4B2]">
              {[
                { label: 'Home', route: 'home' as const },
                { label: 'Shop All', route: 'shop' as const },
                { label: 'New Arrivals', route: 'new-arrivals' as const },
                { label: 'Collections', route: 'collections' as const },
                { label: 'About Us', route: 'about' as const },
                { label: 'Contact Us', route: 'contact' as const },
                { label: 'My Account', route: 'account' as const },
                { label: 'Order Tracking', route: 'tracking' as const },
                { label: 'Wishlist', route: 'wishlist' as const },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() =>
                      link.route === 'shop'
                        ? navigate('shop', { category: 'All' })
                        : navigate(link.route)
                    }
                    className="hover:text-[#D4B982] transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* All 10 Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#FAF7F2]">Categories</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2 text-sm text-[#CFC4B2]">
              {ALL_CATEGORIES.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => navigate('shop', { category })}
                    className="text-left hover:text-[#D4B982] transition-colors"
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-serif text-lg tracking-wide text-[#FAF7F2]">Visit &amp; Contact</h3>
            <div className="space-y-3.5 text-sm text-[#CFC4B2]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4B982] shrink-0 mt-0.5" />
                <p className="leading-relaxed">{BUSINESS_INFO.location}</p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4B982] shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-[#D4B982] transition-colors tabular-nums font-medium text-[#FAF7F2]"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-[#A69A87]">{BUSINESS_INFO.hours}</p>
              <a
                href={buildWhatsAppUrl(
                  'Assalamu Alaikum! I would like assistance choosing an abaya from Al-Noor Atelier.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B89352] hover:bg-[#D4B982] text-[#141210] text-xs font-semibold tracking-wide rounded-sm transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp Concierge
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A69A87]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-[#D4B982] transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => setActivePolicy('terms')}
              className="hover:text-[#D4B982] transition-colors"
            >
              Terms &amp; Conditions
            </button>
            <button
              onClick={() => setActivePolicy('shipping')}
              className="hover:text-[#D4B982] transition-colors"
            >
              Shipping &amp; Returns
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
