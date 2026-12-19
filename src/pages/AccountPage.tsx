import React, { useState } from 'react';
import { LogOut, Package, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/catalog';
import { OrnamentalDivider } from '../components/GeometricMotif';

export function AccountPage() {
  const { account, saveAccount, signOutAccount, orders, wishlist, navigate } = useStore();
  const [name, setName] = useState(account.name);
  const [email, setEmail] = useState(account.email);
  const [phone, setPhone] = useState(account.phone);
  const [address, setAddress] = useState(account.address);
  const [city, setCity] = useState(account.city || 'Hyderabad');
  const [pincode, setPincode] = useState(account.pincode || '500005');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveAccount({
      isSignedIn: true,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: 'Telangana',
      pincode: pincode.trim(),
    });
  };

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#141210] mb-2">
            My Account
          </h1>
          <p className="text-sm text-[#6E6355]">
            {account.isSignedIn
              ? `Welcome back, ${account.name}`
              : 'Save your delivery profile, view order history, and manage your wishlist.'}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Profile Form */}
          <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-4">
              <div className="flex items-center gap-2.5">
                <User className="w-5 h-5 text-[#B89352]" />
                <h2 className="font-serif text-2xl text-[#141210]">Profile &amp; Address</h2>
              </div>
              {account.isSignedIn && (
                <button
                  onClick={signOutAccount}
                  className="inline-flex items-center gap-1 text-xs text-[#6E6355] hover:text-[#141210]"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign out
                </button>
              )}
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name *"
                className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
              />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
              />
              <textarea
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Saved Delivery Address"
                className="w-full px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                />
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="PIN Code"
                  className="px-4 py-2.5 bg-[#FAF7F2] border border-[#DDD2C0] text-sm tabular-nums focus:outline-none focus:border-[#B89352]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
              >
                {account.isSignedIn ? 'Save Changes' : 'Save Profile'}
              </button>
            </form>
            <p className="text-[11px] text-[#6E6355]">
              Profile and order preferences are saved locally in this browser.
            </p>
          </div>

          {/* Orders & Wishlist Summary */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => navigate('tracking')}
                className="p-6 bg-[#F3EDE2] border border-[#DDD2C0] text-left hover:border-[#141210] transition-colors"
              >
                <p className="text-xs text-[#6E6355] mb-1">Orders Tracked</p>
                <p className="font-serif text-3xl text-[#141210] tabular-nums">{orders.length}</p>
              </button>
              <button
                onClick={() => navigate('wishlist')}
                className="p-6 bg-[#F3EDE2] border border-[#DDD2C0] text-left hover:border-[#141210] transition-colors"
              >
                <p className="text-xs text-[#6E6355] mb-1">Saved Wishlist</p>
                <p className="font-serif text-3xl text-[#141210] tabular-nums">{wishlist.length}</p>
              </button>
            </div>

            <div className="bg-[#FAF7F2] border border-[#DDD2C0] p-6 sm:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-[#E8DFD1] mb-4">
                <div className="flex items-center gap-2.5">
                  <Package className="w-5 h-5 text-[#B89352]" />
                  <h2 className="font-serif text-2xl text-[#141210]">Recent Orders</h2>
                </div>
                <button
                  onClick={() => navigate('tracking')}
                  className="text-xs text-[#8C6B32] hover:text-[#141210] underline underline-offset-4"
                >
                  Track by Order ID
                </button>
              </div>

              <div className="divide-y divide-[#E8DFD1]">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#141210] tabular-nums">
                        {order.id} ·{' '}
                        <span className="capitalize font-normal text-[#8C6B32]">
                          {order.status}
                        </span>
                      </p>
                      <p className="text-xs text-[#6E6355]">
                        {order.createdAt} · {order.items.length} item(s) · {order.paymentMethod}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold text-[#141210] tabular-nums">
                        {formatINR(order.total)}
                      </span>
                      <button
                        onClick={() => navigate('tracking')}
                        className="text-xs font-medium text-[#141210] border border-[#DDD2C0] px-3 py-1.5 hover:border-[#141210]"
                      >
                        Track
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
