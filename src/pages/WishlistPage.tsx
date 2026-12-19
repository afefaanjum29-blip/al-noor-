import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OrnamentalDivider, SafeImage } from '../components/GeometricMotif';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart, navigate } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#141210] mb-2">
            My Wishlist
          </h1>
          <p className="text-sm text-[#6E6355] tabular-nums">
            {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {savedProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#DDD2C0] bg-[#FAF7F2]">
            <Heart className="w-10 h-10 text-[#B89352] mx-auto mb-4" strokeWidth={1.4} />
            <h2 className="font-serif text-3xl text-[#141210] mb-2">
              Your wishlist is empty
            </h2>
            <p className="text-sm text-[#6E6355] mb-6 max-w-md mx-auto">
              Tap the heart icon on any abaya or hijab to curate your personal favorites list.
            </p>
            <button
              onClick={() => navigate('shop', { category: 'All' })}
              className="px-7 py-3.5 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
            >
              Explore Abayas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                className="bg-[#FAF7F2] border border-[#DDD2C0] flex flex-col"
              >
                <button
                  onClick={() => navigate('product', { productId: product.id })}
                  className="aspect-[3/4] overflow-hidden bg-[#EFE8DC]"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.name}
                    position={product.imagePosition}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6E6355] mb-1">{product.category}</p>
                    <h2 className="font-serif text-xl font-semibold text-[#141210]">
                      {product.name}
                    </h2>
                    <p className="text-sm font-semibold text-[#141210] tabular-nums mt-1">
                      {formatINR(product.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() =>
                        addToCart(product, product.colors[0]?.name, product.sizes[0], 1, true)
                      }
                      className="flex-1 py-2.5 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase flex items-center justify-center gap-2 transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      Move to Bag
                    </button>
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="p-2.5 border border-[#DDD2C0] text-[#6E6355] hover:text-[#141210] hover:border-[#141210]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
