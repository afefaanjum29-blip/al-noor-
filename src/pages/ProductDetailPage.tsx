import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  X,
} from 'lucide-react';
import {
  PRODUCTS,
  SIZE_GUIDE_ROWS,
  buildWhatsAppUrl,
  formatINR,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage, WhatsAppIcon } from '../components/GeometricMotif';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const {
    selectedProductId,
    navigate,
    addToCart,
    toggleWishlist,
    isInWishlist,
    reviews,
    addReview,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0],
    [selectedProductId]
  );

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || '');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'shipping' | null>('fabric');
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  // Review form state
  const [revName, setRevName] = useState('');
  const [revLocation, setRevLocation] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    setActiveImgIdx(0);
    setSelectedColor(product.colors[0]?.name || '');
    setSelectedSize(product.sizes[0] || '');
    setQuantity(1);
  }, [product]);

  const saved = isInWishlist(product.id);
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const avgRating = productReviews.length
    ? (
        productReviews.reduce((s, r) => s + r.rating, 0) / productReviews.length
      ).toFixed(1)
    : product.rating.toFixed(1);

  const related = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category ||
            p.categories.some((c) => product.categories.includes(c)))
      ).slice(0, 3),
    [product]
  );

  const currentMedia = product.gallery[activeImgIdx] || {
    src: product.image,
    position: product.imagePosition,
    caption: product.name,
  };

  const whatsappMessage = `Assalamu Alaikum! I would like to enquire about:\n${product.name} (${product.sku})\nColor: ${selectedColor}\nSize: ${selectedSize}\nPrice: ${formatINR(
    product.price
  )}`;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview(product.id, revName, revLocation, revRating, revComment);
    setRevName('');
    setRevLocation('');
    setRevRating(5);
    setRevComment('');
  };

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 text-xs text-[#6E6355] flex flex-wrap items-center gap-2"
      >
        <button onClick={() => navigate('home')} className="hover:text-[#141210]">
          Home
        </button>
        <span aria-hidden="true">/</span>
        <button
          onClick={() => navigate('shop', { category: product.category })}
          className="hover:text-[#141210]"
        >
          {product.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="text-[#141210] truncate">{product.name}</span>
      </nav>

      {/* Main Contiguous PDP Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Sticky Gallery Left */}
          <div className="lg:col-span-7 lg:sticky lg:top-28 space-y-4">
            <div className="aspect-[3/4] max-h-[680px] w-full overflow-hidden bg-[#EFE8DC]">
              <SafeImage
                src={currentMedia.src}
                alt={currentMedia.caption}
                position={currentMedia.position || 'center top'}
                className="w-full h-full object-cover"
              />
            </div>

            {product.gallery.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {product.gallery.map((media, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`aspect-[4/3] overflow-hidden bg-[#EFE8DC] border-2 transition-colors ${
                      idx === activeImgIdx ? 'border-[#141210]' : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={media.src}
                      alt={media.caption}
                      position={media.position || 'center top'}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Purchase Module Right */}
          <div className="lg:col-span-5 space-y-6">
            <div className="border-b border-[#E8DFD1] pb-5">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6E6355] mb-2">
                <span>
                  {product.category} · {product.sku}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums text-[#8C6B32] font-medium">
                  <Star className="w-3.5 h-3.5 fill-[#B89352] text-[#B89352]" />
                  {avgRating} ({productReviews.length + product.reviewCount} reviews)
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl leading-tight font-medium text-[#141210] mb-2">
                {product.name}
              </h1>
              <p className="text-sm text-[#6E6355] mb-4">{product.subtitle}</p>

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-semibold text-[#141210]">
                  {formatINR(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-[#8C8070] line-through">
                    {formatINR(product.compareAtPrice)}
                  </span>
                )}
                <span className="text-xs text-[#8C6B32] font-medium">
                  Inclusive of all taxes
                </span>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#4F463B]">{product.description}</p>

            {/* Color Selector */}
            <div>
              <p className="text-xs font-medium text-[#141210] mb-2.5">
                Color: <span className="text-[#6E6355] font-normal">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => {
                  const active = selectedColor === c.name;
                  return (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c.name)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 border text-xs transition-colors ${
                        active
                          ? 'border-[#141210] bg-[#F3EDE2] text-[#141210] font-medium'
                          : 'border-[#DDD2C0] text-[#4F463B] hover:border-[#141210]'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full ring-1 ring-[#141210]/20"
                        style={{ backgroundColor: c.hex }}
                      />
                      {c.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <p className="text-xs font-medium text-[#141210]">
                  Size (Length in inches):{' '}
                  <span className="text-[#6E6355] font-normal">{selectedSize}</span>
                </p>
                {product.sizes.length > 1 && (
                  <button
                    onClick={() => setShowSizeGuide(true)}
                    className="inline-flex items-center gap-1 text-xs text-[#8C6B32] hover:text-[#141210] underline underline-offset-4"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    Size Guide
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] px-3.5 py-2.5 text-xs font-medium border transition-colors tabular-nums ${
                      selectedSize === size
                        ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                        : 'bg-[#FAF7F2] text-[#141210] border-[#DDD2C0] hover:border-[#141210]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity + Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#DDD2C0] bg-[#FAF7F2] h-12">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center hover:bg-[#F3EDE2]"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium tabular-nums">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center hover:bg-[#F3EDE2]"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, selectedColor, selectedSize, quantity, true)}
                  className="flex-1 h-12 bg-[#141210] hover:bg-[#2A241E] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D4B982]" />
                  Add to Cart
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-12 h-12 border flex items-center justify-center shrink-0 transition-colors ${
                    saved
                      ? 'bg-[#141210] border-[#141210] text-[#D4B982]'
                      : 'border-[#DDD2C0] text-[#141210] hover:border-[#141210]'
                  }`}
                >
                  <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(product, selectedColor, selectedSize, quantity, false);
                  navigate('cart');
                }}
                className="w-full h-12 bg-[#B89352] hover:bg-[#D4B982] text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                Buy Now
              </button>

              <a
                href={buildWhatsAppUrl(whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 border border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
                WhatsApp Enquiry
              </a>
            </div>

            {/* Trust Micro-strip */}
            <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#E8DFD1] text-[11px] text-[#4F463B]">
              <div className="flex flex-col items-center text-center gap-1.5">
                <Truck className="w-4 h-4 text-[#8C6B32]" strokeWidth={1.5} />
                <span>Free Shipping ₹5k+</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-[#8C6B32]" strokeWidth={1.5} />
                <span>7-Day Exchanges</span>
              </div>
              <div className="flex flex-col items-center text-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#8C6B32]" strokeWidth={1.5} />
                <span>Authentic Fabrics</span>
              </div>
            </div>

            {/* Fabric & Delivery Accordions */}
            <div className="divide-y divide-[#DDD2C0] border-b border-[#DDD2C0]">
              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'fabric' ? null : 'fabric')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-xl text-[#141210]">Fabric &amp; Craft Details</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8C6B32] transition-transform ${
                      openAccordion === 'fabric' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'fabric' && (
                  <div className="pb-5 text-sm text-[#4F463B] space-y-2.5">
                    <ul className="list-disc pl-5 space-y-1.5">
                      {product.fabricDetails.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <p className="pt-1">
                      <strong className="text-[#141210]">Included:</strong> {product.includedItems}
                    </p>
                    <p>
                      <strong className="text-[#141210]">Care:</strong> {product.careInstructions}
                    </p>
                    <p className="text-xs text-[#6E6355]">Origin: {product.origin}</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="w-full py-4 flex items-center justify-between text-left"
                >
                  <span className="font-serif text-xl text-[#141210]">Delivery &amp; Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#8C6B32] transition-transform ${
                      openAccordion === 'shipping' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <div className="pb-5 text-sm text-[#4F463B] space-y-2 leading-relaxed">
                    <p>
                      <strong>Hyderabad Delivery:</strong> 1–2 business days via our dedicated hand
                      courier from Bandlaguda.
                    </p>
                    <p>
                      <strong>Pan-India Shipping:</strong> 3–5 business days insured air dispatch.
                      Complimentary on orders above ₹5,000.
                    </p>
                    <p>
                      <strong>Returns &amp; Exchanges:</strong> Unworn pieces with original tags may
                      be exchanged or returned within 7 days of delivery.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="bg-[#F3EDE2]/70 border-y border-[#DDD2C0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#141210] mb-1">
                  Customer Reviews
                </h2>
                <p className="text-sm text-[#6E6355] tabular-nums">
                  {avgRating} average rating across verified buyers
                </p>
              </div>

              {productReviews.length === 0 ? (
                <p className="text-sm text-[#6E6355] py-6 border-t border-[#DDD2C0]">
                  Be the first to share your experience wearing the {product.name}.
                </p>
              ) : (
                <div className="space-y-4">
                  {productReviews.map((rev) => (
                    <article key={rev.id} className="bg-[#FAF7F2] border border-[#DDD2C0] p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: rev.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="w-3.5 h-3.5 fill-[#B89352] text-[#B89352]"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#6E6355]">{rev.date}</span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#4F463B] mb-3">{rev.comment}</p>
                      <p className="text-xs text-[#141210] font-medium">
                        {rev.authorName}
                        <span className="text-[#6E6355] font-normal">
                          {' '}
                          · {rev.location}
                          {rev.verified ? ' · Verified Buyer' : ''}
                        </span>
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Write a Review */}
            <div className="lg:col-span-5">
              <form
                onSubmit={handleReviewSubmit}
                className="bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-8 space-y-4"
              >
                <h3 className="font-serif text-2xl text-[#141210]">Write a Review</h3>
                <div>
                  <p className="text-xs font-medium text-[#141210] mb-2">Your Rating</p>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRevRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className="p-0.5"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= revRating
                              ? 'fill-[#B89352] text-[#B89352]'
                              : 'text-[#DDD2C0]'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  required
                  value={revName}
                  onChange={(e) => setRevName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                />
                <input
                  type="text"
                  value={revLocation}
                  onChange={(e) => setRevLocation(e.target.value)}
                  placeholder="City (e.g., Hyderabad)"
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                />
                <textarea
                  rows={4}
                  required
                  value={revComment}
                  onChange={(e) => setRevComment(e.target.value)}
                  placeholder="Share how the fabric, fit, and drape felt... *"
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352] resize-y"
                />
                <button
                  type="submit"
                  className="w-full py-3 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                >
                  Submit Review
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <h2 className="font-serif text-3xl sm:text-4xl text-[#141210]">You May Also Admire</h2>
          <button
            onClick={() => navigate('shop', { category: 'All' })}
            className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8C6B32] hover:text-[#141210]"
          >
            View All →
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Size Guide Modal */}
      {showSizeGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#141210]/60 backdrop-blur-[2px]"
            onClick={() => setShowSizeGuide(false)}
          />
          <div className="relative w-full max-w-lg bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-[#DDD2C0]">
              <h2 className="font-serif text-2xl text-[#141210]">Abaya Size Guide</h2>
              <button
                onClick={() => setShowSizeGuide(false)}
                aria-label="Close size guide"
                className="p-1.5 text-[#4F463B] hover:text-[#141210]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-[#6E6355] py-3">
              Standard modest sizing measured shoulder-to-hem. For custom petite or tall lengths,
              message us on WhatsApp after ordering.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs tabular-nums border-collapse">
                <thead>
                  <tr className="border-b border-[#141210] text-[#141210]">
                    <th className="py-2.5 pr-3 font-semibold">Size</th>
                    <th className="py-2.5 pr-3 font-semibold">Height</th>
                    <th className="py-2.5 pr-3 font-semibold">Length</th>
                    <th className="py-2.5 pr-3 font-semibold">Chest</th>
                    <th className="py-2.5 font-semibold">Sleeve</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8DFD1] text-[#4F463B]">
                  {SIZE_GUIDE_ROWS.map((row) => (
                    <tr key={row.size}>
                      <td className="py-2.5 pr-3 font-semibold text-[#141210]">{row.size}</td>
                      <td className="py-2.5 pr-3">{row.height}</td>
                      <td className="py-2.5 pr-3">{row.length}</td>
                      <td className="py-2.5 pr-3">{row.chest}</td>
                      <td className="py-2.5">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
