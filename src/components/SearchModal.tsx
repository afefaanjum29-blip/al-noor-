import React, { useEffect, useMemo, useRef } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ALL_CATEGORIES, formatINR, PRODUCTS } from '../data/catalog';
import { SafeImage } from './GeometricMotif';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, navigate } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.categories.some((c) => c.toLowerCase().includes(q)) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search boutique"
    >
      <div
        className="fixed inset-0 bg-[#141210]/60 backdrop-blur-[2px]"
        onClick={() => setIsSearchOpen(false)}
      />
      <div className="relative w-full max-w-2xl bg-[#FAF7F2] shadow-2xl border border-[#DDD2C0] p-6 sm:p-8 animate-fade-in">
        <div className="flex items-center gap-3 pb-4 border-b border-[#141210]">
          <Search className="w-5 h-5 text-[#B89352] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                navigate('shop', { category: 'All', query: searchQuery });
              }
              if (e.key === 'Escape') {
                setIsSearchOpen(false);
              }
            }}
            placeholder="Search Dubai abayas, black Nida, Turkish pleats, hijabs..."
            className="w-full bg-transparent text-base sm:text-lg text-[#141210] placeholder:text-[#8C8070] focus:outline-none"
          />
          <button
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[#4F463B] hover:text-[#141210]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick category links */}
        <div className="flex flex-wrap gap-x-4 gap-y-2 py-4 border-b border-[#E8DFD1] text-xs text-[#6E6355]">
          <span className="text-[#141210] font-medium">Popular:</span>
          {ALL_CATEGORIES.slice(0, 6).map((cat) => (
            <button
              key={cat}
              onClick={() => navigate('shop', { category: cat, query: '' })}
              className="hover:text-[#8C6B32] underline-offset-4 hover:underline transition-colors"
            >
              {cat.replace(' Abayas', '')}
            </button>
          ))}
        </div>

        {/* Matching products */}
        <div className="pt-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#6E6355]">
              {searchQuery.trim() ? `${results.length} matching pieces` : 'Curated Highlights'}
            </span>
            <button
              onClick={() => navigate('shop', { category: 'All', query: searchQuery })}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#8C6B32] hover:text-[#141210]"
            >
              View all in shop
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6E6355]">
              No pieces matched “{searchQuery}”. Try searching for “Black”, “Dubai”, “Pearl”, or “Silk”.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-80 overflow-y-auto pr-1">
              {results.slice(0, 6).map((product) => (
                <button
                  key={product.id}
                  onClick={() => navigate('product', { productId: product.id })}
                  className="flex items-center gap-3.5 p-2 text-left hover:bg-[#F3EDE2] transition-colors group"
                >
                  <div className="w-14 h-16 shrink-0 bg-[#EFE8DC] overflow-hidden">
                    <SafeImage
                      src={product.image}
                      alt={product.name}
                      position={product.imagePosition}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-base font-semibold text-[#141210] truncate group-hover:text-[#8C6B32]">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6E6355] truncate">{product.category}</p>
                    <p className="text-xs font-semibold text-[#141210] tabular-nums mt-0.5">
                      {formatINR(product.price)}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
