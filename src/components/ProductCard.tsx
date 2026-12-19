import React from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/store';
import { formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from './GeometricMotif';

export function ProductCard({ product }: { product: Product }) {
  const { navigate, addToCart, toggleWishlist, isInWishlist } = useStore();
  const saved = isInWishlist(product.id);

  return (
    <article className="group flex flex-col bg-transparent transition-transform duration-200 hover:-translate-y-0.5">
      {/* Uniform 3:4 Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE8DC] mb-4">
        <button
          onClick={() => navigate('product', { productId: product.id })}
          className="block w-full h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
          aria-label={`View ${product.name}`}
        >
          <SafeImage
            src={product.image}
            alt={product.name}
            position={product.imagePosition || 'center top'}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        </button>

        {/* Wishlist affordance */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-colors ${
            saved
              ? 'bg-[#141210] text-[#D4B982]'
              : 'bg-[#FAF7F2]/85 text-[#141210] hover:bg-[#141210] hover:text-[#D4B982]'
          }`}
        >
          <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.6} />
        </button>

        {/* Subtle Quick Add Bar on Hover */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, product.colors[0]?.name, product.sizes[0], 1, true);
            }}
            className="w-full py-2.5 px-4 bg-[#141210]/95 hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Quick Add · Size {product.sizes[0]}
          </button>
        </div>
      </div>

      {/* Clean Editorial Metadata — Zero Pill Enclosures */}
      <div className="flex flex-col flex-1 justify-between gap-2">
        <div>
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#6E6355] mb-1">
            <span className="truncate">
              {product.kicker ? `${product.kicker} · ` : ''}
              {product.category}
            </span>
            <span className="inline-flex items-center gap-1 shrink-0 tabular-nums text-[#8C6B32]">
              <Star className="w-3 h-3 fill-[#B89352] text-[#B89352]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <button
            onClick={() => navigate('product', { productId: product.id })}
            className="text-left w-full group-hover:text-[#8C6B32] transition-colors"
          >
            <h3 className="font-serif text-[20px] leading-snug font-semibold text-[#141210] group-hover:text-[#8C6B32] transition-colors">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <div className="flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#141210]">
              {formatINR(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[13px] text-[#8C8070] line-through">
                {formatINR(product.compareAtPrice)}
              </span>
            )}
          </div>

          {/* Color Swatches */}
          <div className="flex items-center gap-1.5" aria-label="Available colors">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={c.name}
                style={{ backgroundColor: c.hex }}
                className="w-3 h-3 rounded-full ring-1 ring-[#141210]/15 ring-offset-1 ring-offset-[#FAF7F2]"
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
