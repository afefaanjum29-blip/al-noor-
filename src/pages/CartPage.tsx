import React, { useState } from 'react';
import {
  CheckCircle2,
  Lock,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO, buildWhatsAppUrl, formatINR } from '../data/catalog';
import { Order } from '../types/store';
import { OrnamentalDivider, SafeImage, WhatsAppIcon } from '../components/GeometricMotif';

export function CartPage() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    account,
    placeOrder,
    navigate,
  } = useStore();

  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const [customerName, setCustomerName] = useState(account.name || '');
  const [email, setEmail] = useState(account.email || '');
  const [phone, setPhone] = useState(account.phone || '');
  const [address, setAddress] = useState(account.address || '');
  const [city, setCity] = useState(account.city || 'Hyderabad');
  const [state, setState] = useState(account.state || 'Telangana');
  const [pincode, setPincode] = useState(account.pincode || '500005');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'Cash on Delivery'>('UPI');

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) return;
    const order = placeOrder({
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      paymentMethod,
    });
    setConfirmedOrder(order);
    setCheckoutStep('confirmed');
  };

  if (checkoutStep === 'confirmed' && confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center animate-fade-in">
        <CheckCircle2 className="w-14 h-14 text-[#8C6B32] mx-auto mb-5" strokeWidth={1.4} />
        <p className="text-xs tracking-[0.2em] uppercase text-[#8C6B32] mb-2">
          Order Confirmed
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl text-[#141210] mb-3">
          Thank you, {confirmedOrder.customerName}
        </h1>
        <p className="text-sm text-[#6E6355] mb-8">
          Order <strong className="text-[#141210] tabular-nums">{confirmedOrder.id}</strong> is
          confirmed — preparing shipment from Hyderabad Atelier. Estimated delivery:{' '}
          <strong className="text-[#141210]">{confirmedOrder.estimatedDelivery}</strong>.
        </p>

        <div className="bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-8 text-left space-y-4 mb-8">
          <div className="flex flex-wrap justify-between gap-2 pb-3 border-b border-[#E8DFD1] text-xs text-[#6E6355]">
            <span>Payment: {confirmedOrder.paymentMethod}</span>
            <span>Status: Order Confirmed</span>
          </div>
          {confirmedOrder.items.map((item) => (
            <div key={item.key} className="flex justify-between gap-4 text-sm">
              <span className="text-[#141210]">
                {item.name} ({item.color}, Size {item.size}) × {item.quantity}
              </span>
              <span className="tabular-nums font-medium">
                {formatINR(item.price * item.quantity)}
              </span>
            </div>
          ))}
          <div className="pt-3 border-t border-[#E8DFD1] flex justify-between font-semibold text-[#141210]">
            <span>Total</span>
            <span className="tabular-nums">{formatINR(confirmedOrder.total)}</span>
          </div>
          <p className="text-xs text-[#6E6355] pt-1">
            Delivering to: {confirmedOrder.address}, {confirmedOrder.city}, {confirmedOrder.state}{' '}
            {confirmedOrder.pincode}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => navigate('tracking')}
            className="px-7 py-3.5 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
          >
            Track My Order
          </button>
          <a
            href={buildWhatsAppUrl(
              `Assalamu Alaikum! I have just placed order ${confirmedOrder.id} (${formatINR(
                confirmedOrder.total
              )}) via ${confirmedOrder.paymentMethod}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="px-7 py-3.5 border border-[#141210] text-[#141210] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 hover:bg-[#141210] hover:text-[#FAF7F2] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
            Confirm on WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#141210]">
            {checkoutStep === 'checkout' ? 'Secure Checkout' : 'Shopping Cart'}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {cart.length === 0 ? (
          <div className="py-20 text-center border border-[#DDD2C0] bg-[#FAF7F2]">
            <ShoppingBag className="w-10 h-10 text-[#B89352] mx-auto mb-4" strokeWidth={1.4} />
            <h2 className="font-serif text-3xl text-[#141210] mb-2">Your cart is empty</h2>
            <p className="text-sm text-[#6E6355] mb-6">
              Add your favorite Arabian abayas or hijabs to proceed to checkout.
            </p>
            <button
              onClick={() => navigate('shop', { category: 'All' })}
              className="px-7 py-3.5 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Cart Items or Checkout Form */}
            <div className="lg:col-span-7">
              {checkoutStep === 'cart' ? (
                <div className="divide-y divide-[#DDD2C0] border-t border-b border-[#DDD2C0]">
                  {cart.map((item) => (
                    <div key={item.key} className="py-6 flex gap-5">
                      <button
                        onClick={() => navigate('product', { productId: item.productId })}
                        className="w-24 h-32 shrink-0 bg-[#EFE8DC] overflow-hidden"
                      >
                        <SafeImage
                          src={item.image}
                          alt={item.name}
                          position={item.imagePosition}
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h2 className="font-serif text-xl font-semibold text-[#141210]">
                              {item.name}
                            </h2>
                            <button
                              onClick={() => removeFromCart(item.key)}
                              aria-label={`Remove ${item.name}`}
                              className="text-[#8C8070] hover:text-[#141210]"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="text-xs text-[#6E6355] mt-1">
                            {item.color} · Size {item.size} · {item.sku}
                          </p>
                        </div>
                        <div className="flex items-center justify-between pt-4">
                          <div className="inline-flex items-center border border-[#DDD2C0] bg-[#FAF7F2]">
                            <button
                              onClick={() => updateCartQuantity(item.key, -1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#F3EDE2]"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-10 text-center text-xs font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.key, 1)}
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#F3EDE2]"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <span className="text-base font-semibold text-[#141210] tabular-nums">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
                  <div className="flex items-center justify-between pb-3 border-b border-[#DDD2C0]">
                    <h2 className="font-serif text-2xl text-[#141210]">Delivery Details</h2>
                    <button
                      type="button"
                      onClick={() => setCheckoutStep('cart')}
                      className="text-xs text-[#8C6B32] underline underline-offset-4"
                    >
                      Edit Cart
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full Name *"
                      className="px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp Number *"
                      className="px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                  </div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address (for receipt)"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat, Street, Landmark *"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="City *"
                      className="px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="State *"
                      className="px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                    <input
                      type="text"
                      required
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="PIN Code *"
                      className="px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm tabular-nums focus:outline-none focus:border-[#B89352]"
                    />
                  </div>

                  <div className="pt-4">
                    <h2 className="font-serif text-2xl text-[#141210] pb-3 border-b border-[#DDD2C0] mb-4">
                      Payment Method
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {(['UPI', 'Card', 'Cash on Delivery'] as const).map((method) => (
                        <button
                          key={method}
                          type="button"
                          onClick={() => setPaymentMethod(method)}
                          className={`py-3.5 px-4 border text-xs font-semibold tracking-wide transition-colors ${
                            paymentMethod === method
                              ? 'bg-[#141210] text-[#FAF7F2] border-[#141210]'
                              : 'bg-[#FAF7F2] text-[#4F463B] border-[#DDD2C0] hover:border-[#141210]'
                          }`}
                        >
                          {method}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs text-[#6E6355] mt-3">
                      Orders are confirmed immediately and fulfilled by our Bandlaguda, Hyderabad atelier.
                      Cash on Delivery orders receive a quick WhatsApp confirmation before dispatch.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Order Summary */}
            <aside className="lg:col-span-5">
              <div className="bg-[#F3EDE2] border border-[#DDD2C0] p-6 sm:p-8 space-y-5 lg:sticky lg:top-28">
                <h2 className="font-serif text-2xl text-[#141210] pb-3 border-b border-[#DDD2C0]">
                  Order Summary
                </h2>
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#4F463B]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINR(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#4F463B]">
                    <span>Insured Delivery</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between font-semibold text-[#141210] text-lg pt-3 border-t border-[#DDD2C0]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatINR(cartTotal)}</span>
                  </div>
                </div>

                {cartSubtotal < BUSINESS_INFO.freeShippingThreshold && (
                  <p className="text-xs text-[#8C6B32]">
                    Add {formatINR(BUSINESS_INFO.freeShippingThreshold - cartSubtotal)} more for free shipping.
                  </p>
                )}

                {checkoutStep === 'cart' ? (
                  <button
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-4 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                  >
                    Proceed to Secure Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full py-4 bg-[#B89352] hover:bg-[#D4B982] text-[#141210] text-xs font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 transition-colors"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    Place Order · {formatINR(cartTotal)}
                  </button>
                )}

                <p className="text-[11px] text-[#6E6355] text-center flex items-center justify-center gap-1.5">
                  <Lock className="w-3 h-3" />
                  Protected checkout · 7-day easy exchanges
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </div>
  );
}
