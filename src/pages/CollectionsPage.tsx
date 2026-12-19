import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ALL_CATEGORIES, FEATURED_COLLECTIONS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OrnamentalDivider, SafeImage } from '../components/GeometricMotif';

export function CollectionsPage() {
  const { navigate } = useStore();

  return (
    <div className="animate-fade-in">
      <section className="bg-[#141210] text-[#FAF7F2] islamic-pattern-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OrnamentalDivider light className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal mb-4">
            Signature Collections
          </h1>
          <p className="text-sm sm:text-base text-[#CFC4B2] max-w-2xl mx-auto">
            Each capsule is composed around a distinct fabric story—from sun-warmed Dubai silks
            to obsidian evening velvets.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-20">
        {FEATURED_COLLECTIONS.map((col, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={col.id}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-14"
            >
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-[#EFE8DC]">
                  <SafeImage
                    src={col.image}
                    alt={col.title}
                    position={col.imagePosition}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                <p className="text-xs tracking-[0.2em] uppercase text-[#8C6B32] mb-3">
                  0{idx + 1}. {col.itemCountLabel}
                </p>
                <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210] mb-5">
                  {col.title}
                </h2>
                <p className="text-base leading-relaxed text-[#4F463B] max-w-lg mb-8">
                  {col.subtitle} Thoughtfully cut with full modest coverage, breathable lining, and
                  coordinating Medina silk shaylas included in every presentation box.
                </p>
                <button
                  onClick={() => navigate('shop', { category: col.category })}
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                >
                  Shop {col.category}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Complete 10-Category Directory */}
      <section className="bg-[#F3EDE2] border-t border-[#DDD2C0] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-center text-[#141210] mb-12">
            Complete Category Directory
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {ALL_CATEGORIES.map((category) => {
              const count = PRODUCTS.filter(
                (p) => p.category === category || p.categories.includes(category)
              ).length;
              return (
                <button
                  key={category}
                  onClick={() => navigate('shop', { category })}
                  className="p-6 bg-[#FAF7F2] border border-[#DDD2C0] hover:border-[#141210] text-left transition-colors group"
                >
                  <p className="font-serif text-xl text-[#141210] group-hover:text-[#8C6B32] mb-2">
                    {category}
                  </p>
                  <p className="text-xs text-[#6E6355] tabular-nums">
                    {count} {count === 1 ? 'design' : 'designs'} →
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
