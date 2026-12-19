import React, { useState } from 'react';
import { CheckCircle2, Package, Search, Sparkles, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildWhatsAppUrl, formatINR } from '../data/catalog';
import { Order, OrderStatusStep } from '../types/store';
import { OrnamentalDivider, SafeImage, WhatsAppIcon } from '../components/GeometricMotif';

const STEPS: Array<{ id: OrderStatusStep; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'confirmed', label: 'Order Confirmed', icon: CheckCircle2 },
  { id: 'tailoring', label: 'Handcrafted & Pressed', icon: Sparkles },
  { id: 'dispatched', label: 'Dispatched', icon: Truck },
  { id: 'delivered', label: 'Delivered', icon: Package },
];

export function OrderTrackingPage() {
  const { orders, lastPlacedOrderId } = useStore();
  const [queryId, setQueryId] = useState(lastPlacedOrderId || orders[0]?.id || 'AN-2026-1042');
  const [activeOrder, setActiveOrder] = useState<Order | null>(
    orders.find((o) => o.id === (lastPlacedOrderId || orders[0]?.id)) || orders[0] || null
  );
  const [notFound, setNotFound] = useState(false);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const q = queryId.trim().toUpperCase();
    const found = orders.find((o) => o.id.toUpperCase() === q);
    if (found) {
      setActiveOrder(found);
      setNotFound(false);
    } else {
      setActiveOrder(null);
      setNotFound(true);
    }
  };

  const activeStepIndex = activeOrder
    ? STEPS.findIndex((s) => s.id === activeOrder.status)
    : -1;

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#141210] mb-3">
            Order Tracking
          </h1>
          <p className="text-sm sm:text-base text-[#6E6355]">
            Enter your Al-Noor Atelier Order ID to view live tailoring and courier status.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 space-y-10">
        <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#8C8070] absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="e.g. AN-2026-1042"
              className="w-full pl-11 pr-4 py-3.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm tabular-nums focus:outline-none focus:border-[#B89352]"
            />
          </div>
          <button
            type="submit"
            className="px-8 py-3.5 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors whitespace-nowrap"
          >
            Track Order
          </button>
        </form>

        {/* Quick Order Selectors */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#6E6355]">
          <span>Your orders:</span>
          {orders.map((o) => (
            <button
              key={o.id}
              onClick={() => {
                setQueryId(o.id);
                setActiveOrder(o);
                setNotFound(false);
              }}
              className="tabular-nums text-[#8C6B32] hover:text-[#141210] underline underline-offset-4"
            >
              {o.id}
            </button>
          ))}
        </div>

        {notFound && (
          <div className="p-8 border border-[#DDD2C0] bg-[#FAF7F2] text-center">
            <p className="font-serif text-2xl text-[#141210] mb-1">Order not found</p>
            <p className="text-sm text-[#6E6355]">
              Please verify the Order ID (for example, <strong>AN-2026-1042</strong>) or reach us on
              WhatsApp for help.
            </p>
          </div>
        )}

        {activeOrder && (
          <div className="bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-10 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E8DFD1]">
              <div>
                <p className="text-xs text-[#6E6355]">Order Reference</p>
                <h2 className="font-serif text-3xl font-semibold text-[#141210] tabular-nums">
                  {activeOrder.id}
                </h2>
                <p className="text-xs text-[#6E6355] mt-1">
                  Placed {activeOrder.createdAt} · Est. Delivery {activeOrder.estimatedDelivery}
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Assalamu Alaikum! Please share a status update for my order ${activeOrder.id}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#141210] text-xs font-semibold tracking-wider uppercase inline-flex items-center justify-center gap-2 hover:bg-[#141210] hover:text-[#FAF7F2] transition-colors self-start sm:self-auto"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
                Enquire Status
              </a>
            </div>

            {/* 4-Stage Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              {STEPS.map((step, idx) => {
                const Icon = step.icon;
                const reached = idx <= activeStepIndex;
                return (
                  <div
                    key={step.id}
                    className={`p-4 border transition-colors ${
                      reached
                        ? 'bg-[#F3EDE2] border-[#B89352]'
                        : 'bg-[#FAF7F2] border-[#E8DFD1] opacity-60'
                    }`}
                  >
                    <Icon
                      className={`w-5 h-5 mb-2 ${
                        reached ? 'text-[#8C6B32]' : 'text-[#8C8070]'
                      }`}
                    />
                    <p className="text-xs font-semibold text-[#141210]">{step.label}</p>
                    <p className="text-[11px] text-[#6E6355] mt-0.5">
                      {reached ? 'Completed / Active' : 'Upcoming'}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-[#F3EDE2] p-5 text-sm text-[#4F463B] space-y-1">
              <p className="font-medium text-[#141210]">{activeOrder.trackingNote}</p>
              <p className="text-xs text-[#6E6355]">{activeOrder.courier}</p>
            </div>

            {/* Items */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl text-[#141210]">Items in Shipment</h3>
              <div className="divide-y divide-[#E8DFD1] border-t border-b border-[#E8DFD1]">
                {activeOrder.items.map((item) => (
                  <div key={item.key} className="py-4 flex items-center gap-4">
                    <div className="w-14 h-16 shrink-0 bg-[#EFE8DC] overflow-hidden">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        position={item.imagePosition}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-lg font-semibold text-[#141210] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#6E6355]">
                        {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="text-sm font-semibold tabular-nums">
                      {formatINR(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#141210]">
                <span>Total ({activeOrder.paymentMethod})</span>
                <span className="tabular-nums">{formatINR(activeOrder.total)}</span>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
