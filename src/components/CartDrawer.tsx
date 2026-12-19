import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, BUSINESS_INFO, formatINR } from '../data/catalog';
import { SafeImage, WhatsAppIcon } from './GeometricMotif';

export function CartDrawer() {
  const {
    cart,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    navigate,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const remainingForFree = Math.max(0, BUSINESS_INFO.freeShippingThreshold - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / BUSINESS_INFO.freeShippingThreshold) * 100);

  const whatsappSummary = cart
    .map(
      (item) =>
        `• ${item.name} (${item.color}, Size ${item.size}) × ${item.quantity} = ${formatINR(
          item.price * item.quantity
        )}`
    )
    .join('\n');

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="fixed inset-0 bg-[#141210]/55 backdrop-blur-[2px]"
        onClick={() => setIsCartDrawerOpen(false)}
      />
      <aside className="relative w-full max-w-md bg-[#FAF7F2] h-full shadow-2xl flex flex-col animate-slide-right">
        <div className="px-6 py-5 border-b border-[#DDD2C0] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#141210]">Your Shopping Bag</h2>
            <p className="text-xs text-[#6E6355] tabular-nums">
              {cart.reduce((s, i) => s + i.quantity, 0)} item(s) selected
            </p>
          </div>
          <button
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close bag"
            className="p-2 text-[#4F463B] hover:text-[#141210] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {cart.length > 0 && (
          <div className="px-6 py-3 bg-[#F3EDE2] border-b border-[#DDD2C0]">
            <p className="text-xs text-[#4F463B] mb-2">
              {remainingForFree === 0 ? (
                <span className="text-[#8C6B32] font-medium">
                  Complimentary insured delivery unlocked on your order.
                </span>
              ) : (
                <>
                  Add <strong className="tabular-nums text-[#141210]">{formatINR(remainingForFree)}</strong> more
                  for complimentary insured shipping across India.
                </>
              )}
            </p>
            <div className="h-1 w-full bg-[#DDD2C0] overflow-hidden rounded-full">
              <div
                className="h-full bg-[#B89352] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E8DFD1]">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F3EDE2] flex items-center justify-center mb-4">
                <ShoppingBag className="w-6 h-6 text-[#B89352]" strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-2xl text-[#141210] mb-2">Your bag is empty</h3>
              <p className="text-sm text-[#6E6355] max-w-xs mb-6">
                Explore our handcrafted Arabian abayas and silk hijabs to begin curating your wardrobe.
              </p>
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('shop', { category: 'All' });
                }}
                className="px-6 py-3 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.key} className="py-4 flex gap-4">
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(false);
                    navigate('product', { productId: item.productId });
                  }}
                  className="w-20 h-24 shrink-0 overflow-hidden bg-[#EFE8DC]"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    position={item.imagePosition || 'center top'}
                    className="w-full h-full object-cover"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-[17px] leading-snug font-semibold text-[#141210] truncate">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="p-1 text-[#8C8070] hover:text-[#141210] transition-colors shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="text-xs text-[#6E6355] mt-0.5">
                      {item.color} · Size {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="inline-flex items-center border border-[#DDD2C0] bg-[#FAF7F2]">
                      <button
                        onClick={() => updateCartQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#141210] hover:bg-[#F3EDE2]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateCartQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-[#141210] hover:bg-[#F3EDE2]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#141210] tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Summary footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#DDD2C0] bg-[#F3EDE2] px-6 py-5 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#4F463B]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#4F463B]">
                <span>Shipping</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-[#141210] pt-2 border-t border-[#DDD2C0] text-base">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(cartTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <button
                onClick={() => {
                  setIsCartDrawerOpen(false);
                  navigate('cart');
                }}
                className="w-full py-3.5 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
              >
                Proceed to Checkout
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Assalamu Alaikum! I would like to place an order:\n${whatsappSummary}\nTotal: ${formatINR(
                    cartTotal
                  )}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 border border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-[#FAF7F2] text-xs font-medium tracking-wide flex items-center justify-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
