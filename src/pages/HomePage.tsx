import React from 'react';
import { ArrowRight, Heart, Instagram, ShieldCheck, Star, Truck } from 'lucide-react';
import {
  ALL_CATEGORIES,
  ASSETS,
  BUSINESS_INFO,
  FEATURED_COLLECTIONS,
  INSTAGRAM_GALLERY,
  PRODUCTS,
  TESTIMONIALS,
  buildWhatsAppUrl,
  formatINR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OrnamentalDivider, SafeImage, WhatsAppIcon } from '../components/GeometricMotif';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const { navigate } = useStore();

  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 3);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 3);
  const exclusivePiece = PRODUCTS.find((p) => p.id === 'an-004') || PRODUCTS[0];

  return (
    <div className="animate-fade-in">
      {/* 1. Luxury Hero Banner */}
      <section className="relative min-h-[580px] sm:min-h-[650px] lg:min-h-[760px] flex items-center overflow-hidden bg-[#141210]">
        <img
          src={ASSETS.hero}
          alt="Arabian luxury models wearing black embroidered and champagne silk abayas in a sunlit palace courtyard"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-[72%_25%]"
        />
        {/* Measured scrim ensuring strong WCAG AA contrast on left typography */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#141210]/90 via-[#141210]/65 to-[#141210]/15"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#141210]/65 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20 lg:py-28">
          <div className="max-w-xl">
            <p className="text-[13px] tracking-[0.2em] uppercase text-[#D4B982] font-medium mb-5">
              Hyderabad Atelier · Est. Heritage Craft
            </p>
            <h1 className="font-serif text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[1.06] font-normal text-[#FAF7F2] mb-6">
              Elegance Woven in Every Abaya
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#E8DFD1] max-w-md mb-10">
              Discover Timeless Arabian Luxury &amp; Modest Fashion.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate('shop', { category: 'All' })}
                className="px-8 py-4 bg-[#B89352] hover:bg-[#D4B982] text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
              >
                Shop Now
              </button>
              <button
                onClick={() => navigate('collections')}
                className="px-8 py-4 border border-[#FAF7F2]/60 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
              >
                Explore Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Subtle Trust Strip */}
      <section className="bg-[#F3EDE2] border-b border-[#DDD2C0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Truck className="w-5 h-5 text-[#8C6B32] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#141210]">
                Complimentary Delivery Over ₹5,000
              </p>
              <p className="text-xs text-[#6E6355]">Express Hyderabad &amp; pan-India shipping</p>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#8C6B32] shrink-0" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#141210]">
                Authentic Korean Nida &amp; Silk
              </p>
              <p className="text-xs text-[#6E6355]">Opaque, breathable, heirloom finishing</p>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <WhatsAppIcon className="w-5 h-5 text-[#8C6B32] shrink-0" />
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#141210]">
                Personal WhatsApp Styling
              </p>
              <p className="text-xs text-[#6E6355] tabular-nums">{BUSINESS_INFO.phoneDisplay}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Collections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <OrnamentalDivider className="mb-4" />
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210] mb-3">
            Featured Collections
          </h2>
          <p className="text-sm sm:text-base text-[#6E6355]">
            Four signature silhouettes uniting Gulf palace modesty with refined modern tailoring.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURED_COLLECTIONS.map((col) => (
            <button
              key={col.id}
              onClick={() => navigate('shop', { category: col.category })}
              className="group relative aspect-[3/4] overflow-hidden bg-[#141210] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
            >
              <SafeImage
                src={col.image}
                alt={col.title}
                position={col.imagePosition}
                fallbackTitle={col.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-[#FAF7F2]">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#D4B982] mb-1.5">
                  {col.itemCountLabel}
                </p>
                <h3 className="font-serif text-2xl leading-tight font-medium mb-1.5">
                  {col.title}
                </h3>
                <p className="text-xs text-[#E8DFD1]/90 line-clamp-2 mb-3">{col.subtitle}</p>
                <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#D4B982] group-hover:gap-2.5 transition-all">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Best-Selling Abayas */}
      <section className="bg-[#F3EDE2]/65 border-y border-[#E8DFD1] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C6B32] font-medium mb-2">
                Most Loved
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210]">
                Best-Selling Abayas
              </h2>
            </div>
            <button
              onClick={() => navigate('shop', { category: 'All' })}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#141210] hover:text-[#8C6B32] border-b border-[#141210] hover:border-[#8C6B32] pb-1 self-start sm:self-auto transition-colors whitespace-nowrap"
            >
              View All Designs
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Exclusive Luxury Collection Spotlight */}
      <section className="bg-[#141210] text-[#FAF7F2] islamic-pattern-dark overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 items-stretch">
            <div className="py-16 lg:py-24 lg:pr-16 flex flex-col justify-center">
              <p className="text-xs tracking-[0.2em] uppercase text-[#D4B982] mb-4">
                Exclusive Couture Edition
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.08] font-normal mb-6">
                {exclusivePiece.name}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#D8CDBE] max-w-lg mb-6">
                {exclusivePiece.description}
              </p>
              <p className="font-serif text-3xl text-[#D4B982] tabular-nums mb-8">
                {formatINR(exclusivePiece.price)}
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => navigate('product', { productId: exclusivePiece.id })}
                  className="px-7 py-3.5 bg-[#B89352] hover:bg-[#D4B982] text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
                >
                  View Couture Piece
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `Assalamu Alaikum! I would like to enquire about the Exclusive ${exclusivePiece.name} (${formatINR(
                      exclusivePiece.price
                    )}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-7 py-3.5 border border-[#D4B982]/55 text-[#FAF7F2] hover:bg-[#FAF7F2] hover:text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Bespoke Enquiry
                </a>
              </div>
            </div>

            <div className="relative min-h-[420px] lg:min-h-[580px] -mx-4 sm:-mx-6 lg:mx-0">
              <SafeImage
                src={exclusivePiece.image}
                alt={exclusivePiece.name}
                position="center top"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs tracking-[0.18em] uppercase text-[#8C6B32] font-medium mb-2">
              Fresh from the Atelier
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210]">
              New Arrivals
            </h2>
          </div>
          <button
            onClick={() => navigate('new-arrivals')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#141210] hover:text-[#8C6B32] border-b border-[#141210] hover:border-[#8C6B32] pb-1 self-start sm:self-auto transition-colors whitespace-nowrap"
          >
            Explore New Arrivals
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Shop by All 10 Categories */}
      <section className="bg-[#F3EDE2] border-y border-[#DDD2C0] islamic-pattern-light py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141210] mb-2">
              Shop by Category
            </h2>
            <p className="text-sm text-[#6E6355]">
              Navigate directly to your preferred silhouette, fabric, or occasion.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#DDD2C0]">
            {ALL_CATEGORIES.map((category, idx) => (
              <button
                key={category}
                onClick={() => navigate('shop', { category })}
                className="group p-5 sm:p-6 bg-[#FAF7F2]/80 hover:bg-[#141210] border-r border-b border-[#DDD2C0] text-left transition-colors flex flex-col justify-between min-h-[112px]"
              >
                <span className="text-[11px] tabular-nums text-[#8C6B32] group-hover:text-[#D4B982]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="font-serif text-lg leading-snug text-[#141210] group-hover:text-[#FAF7F2] mt-3">
                  {category}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Customer Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <OrnamentalDivider className="mb-4" />
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210] mb-3">
            Voices of Our Patrons
          </h2>
          <p className="text-sm sm:text-base text-[#6E6355]">
            Trusted by discerning women across Hyderabad, Mumbai, Bengaluru, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="bg-[#FAF7F2] border border-[#DDD2C0] p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-5" aria-label={`${t.rating} out of 5 stars`}>
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3.5 h-3.5 fill-[#B89352] text-[#B89352]" />
                  ))}
                </div>
                <p className="font-serif text-xl leading-relaxed text-[#141210] italic mb-6">
                  “{t.quote}”
                </p>
              </div>
              <footer className="pt-4 border-t border-[#E8DFD1]">
                <p className="text-sm font-semibold text-[#141210]">{t.name}</p>
                <p className="text-xs text-[#6E6355] mt-0.5">{t.role}</p>
                <p className="text-xs text-[#8C6B32] mt-1">{t.product}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 8. Instagram-Inspired Fashion Gallery */}
      <section className="bg-[#F3EDE2]/60 border-t border-[#DDD2C0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C6B32] font-medium mb-2">
                {BUSINESS_INFO.instagramHandle}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#141210]">
                From the Journal &amp; Lookbook
              </h2>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-[#141210] hover:text-[#8C6B32] border-b border-[#141210] pb-1 self-start sm:self-auto transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Follow on Instagram
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {INSTAGRAM_GALLERY.map((post) => (
              <button
                key={post.id}
                onClick={() => navigate('product', { productId: post.productId })}
                className="group relative aspect-[3/4] overflow-hidden bg-[#141210] text-left"
                aria-label={post.caption}
              >
                <SafeImage
                  src={post.image}
                  alt={post.caption}
                  position={post.position}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#141210]/0 group-hover:bg-[#141210]/60 transition-colors flex flex-col items-center justify-center p-4 text-center opacity-0 group-hover:opacity-100">
                  <Heart className="w-5 h-5 text-[#D4B982] mb-1.5" fill="currentColor" />
                  <span className="text-xs font-medium text-[#FAF7F2] tabular-nums">
                    {post.likes}
                  </span>
                  <span className="text-[11px] text-[#E8DFD1] line-clamp-2 mt-2">
                    Shop This Look
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
