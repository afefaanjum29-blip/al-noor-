import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ALL_CATEGORIES, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { OrnamentalDivider } from '../components/GeometricMotif';

export function ShopPage({ onlyNewArrivals = false }: { onlyNewArrivals?: boolean }) {
  const { selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useStore();
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating'>('featured');
  const [selectedSize, setSelectedSize] = useState<string>('All');
  const [priceCap, setPriceCap] = useState<number>(20000);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (onlyNewArrivals && !p.isNewArrival) return false;
      if (selectedCategory !== 'All' && !p.categories.includes(selectedCategory) && p.category !== selectedCategory) {
        return false;
      }
      if (selectedSize !== 'All' && !p.sizes.includes(selectedSize)) return false;
      if (p.price > priceCap) return false;
      if (q) {
        const hit =
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q));
        if (!hit) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [onlyNewArrivals, priceCap, searchQuery, selectedCategory, selectedSize, sortBy]);

  const clearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSelectedSize('All');
    setPriceCap(20000);
    setSortBy('featured');
  };

  return (
    <div className="animate-fade-in">
      {/* Page Header */}
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-14 sm:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#141210] mb-3">
            {onlyNewArrivals
              ? 'New Arrivals'
              : selectedCategory === 'All'
              ? 'Shop All Abayas'
              : selectedCategory}
          </h1>
          <p className="text-sm sm:text-base text-[#6E6355] max-w-2xl mx-auto">
            {onlyNewArrivals
              ? 'Newly tailored seasonal silhouettes crafted in Korean Nida, Turkish crepe, and champagne silk.'
              : 'Explore our complete curated wardrobe of Arabian modest fashion tailored in Hyderabad.'}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Category Interactive Filter Strip */}
        {!onlyNewArrivals && (
          <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#E8DFD1] -mx-4 px-4 sm:mx-0 sm:px-0">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors border ${
                selectedCategory === 'All'
                  ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                  : 'bg-transparent text-[#4F463B] border-[#DDD2C0] hover:border-[#141210] hover:text-[#141210]'
              }`}
            >
              All Designs
            </button>
            {ALL_CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 text-xs font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors border ${
                  selectedCategory === category
                    ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                    : 'bg-transparent text-[#4F463B] border-[#DDD2C0] hover:border-[#141210] hover:text-[#141210]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        {/* Toolbar: Search, Filter Toggle, Count, Sort */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#8C8070] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by style, fabric, or color..."
                className="w-full pl-10 pr-8 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm text-[#141210] placeholder:text-[#8C8070] focus:outline-none focus:border-[#B89352]"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C8070] hover:text-[#141210]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters((s) => !s)}
              className="px-4 py-2.5 border border-[#DDD2C0] text-xs font-medium text-[#141210] hover:border-[#141210] inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filters
            </button>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-5">
            <span className="text-xs text-[#6E6355] tabular-nums">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="Sort products"
              className="py-2 px-3 bg-[#FAF7F2] border border-[#DDD2C0] text-xs font-medium text-[#141210] focus:outline-none focus:border-[#B89352]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Expandable Secondary Filters */}
        {showFilters && (
          <div className="mb-8 p-6 bg-[#F3EDE2] border border-[#DDD2C0] grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#141210] mb-3">Size</p>
              <div className="flex flex-wrap gap-2">
                {['All', '52', '54', '56', '58', '60', 'Free Size'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 text-xs border transition-colors ${
                      selectedSize === size
                        ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                        : 'bg-[#FAF7F2] text-[#4F463B] border-[#DDD2C0] hover:border-[#141210]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="price-cap"
                className="flex justify-between text-xs font-semibold tracking-wide text-[#141210] mb-3"
              >
                <span>Max Price</span>
                <span className="tabular-nums text-[#8C6B32]">₹{priceCap.toLocaleString('en-IN')}</span>
              </label>
              <input
                id="price-cap"
                type="range"
                min={2000}
                max={20000}
                step={500}
                value={priceCap}
                onChange={(e) => setPriceCap(Number(e.target.value))}
                className="w-full accent-[#B89352]"
              />
              <div className="flex justify-between text-[11px] text-[#6E6355] tabular-nums mt-1">
                <span>₹2,000</span>
                <span>₹20,000</span>
              </div>
            </div>

            <div className="flex items-end justify-start md:justify-end">
              <button
                onClick={clearFilters}
                className="text-xs font-medium text-[#8C6B32] hover:text-[#141210] underline underline-offset-4"
              >
                Reset all filters
              </button>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#DDD2C0] bg-[#F3EDE2]/50">
            <h2 className="font-serif text-3xl text-[#141210] mb-2">No matching pieces found</h2>
            <p className="text-sm text-[#6E6355] mb-6">
              Try adjusting your category, search keyword, or price range.
            </p>
            <button
              onClick={clearFilters}
              className="px-6 py-3 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-wider uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
            >
              Show All Abayas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
