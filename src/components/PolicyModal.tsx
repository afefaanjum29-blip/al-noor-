import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUSINESS_INFO } from '../data/catalog';

const POLICY_CONTENT = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you place an order, save items to your wishlist, or contact our Hyderabad concierge, we use only the details you choose to provide—such as your name, delivery address, email, and phone number—to fulfill your order and provide personalized styling assistance.',
      },
      {
        heading: 'Local Browser Preferences',
        body: 'Shopping bag items, saved wishlist favorites, reviews, and order tracking history are stored locally in your browser so you can return to them smoothly on this device.',
      },
      {
        heading: 'Concierge & WhatsApp Enquiries',
        body: `Direct messages sent to ${BUSINESS_INFO.phoneDisplay} via WhatsApp are used solely to assist with sizing, custom length alterations, order confirmations, and after-care.`,
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: 'Artisanal Variations',
        body: 'Every embroidered Al-Noor Atelier abaya is finished by hand in Hyderabad. Subtle variations in zari placement, pearl setting, and drape reflect authentic craftsmanship rather than defects.',
      },
      {
        heading: 'Pricing & Orders',
        body: 'All prices listed are in Indian Rupees (INR) inclusive of applicable taxes. Orders placed with Cash on Delivery may be briefly confirmed over WhatsApp prior to dispatch.',
      },
      {
        heading: 'Custom Sizing',
        body: 'Length alterations (such as petite 50" or tall 62") can be requested via WhatsApp immediately after ordering and are non-returnable once tailored to your exact measurements.',
      },
    ],
  },
  shipping: {
    title: 'Shipping & Returns',
    updated: 'Effective December 2026',
    sections: [
      {
        heading: 'Domestic & Hyderabad Delivery',
        body: 'Orders within Hyderabad (including Chandrayangutta, Bandlaguda, Banjara Hills, and Jubilee Hills) arrive within 1–2 business days via our dedicated hand courier. Pan-India insured air delivery takes 3–5 business days.',
      },
      {
        heading: 'Complimentary Shipping',
        body: 'All orders above ₹5,000 qualify for complimentary insured shipping across India. Orders below ₹5,000 incur a flat ₹250 courier fee.',
      },
      {
        heading: '7-Day Easy Exchanges & Returns',
        body: `Unworn abayas with original tags and matching shayla may be exchanged or returned within 7 days of receipt. Simply message ${BUSINESS_INFO.phoneDisplay} on WhatsApp with your Order ID to schedule pickup.`,
      },
    ],
  },
};

export function PolicyModal() {
  const { activePolicy, setActivePolicy } = useStore();
  if (!activePolicy) return null;

  const content = POLICY_CONTENT[activePolicy];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-[#141210]/60 backdrop-blur-[2px]"
        onClick={() => setActivePolicy(null)}
      />
      <div className="relative w-full max-w-xl bg-[#FAF7F2] border border-[#DDD2C0] shadow-2xl p-6 sm:p-10 max-h-[85vh] overflow-y-auto animate-fade-in">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#DDD2C0]">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-[#141210]">{content.title}</h2>
            <p className="text-xs text-[#6E6355] mt-1">{content.updated}</p>
          </div>
          <button
            onClick={() => setActivePolicy(null)}
            aria-label="Close policy dialog"
            className="p-2 text-[#4F463B] hover:text-[#141210]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          {content.sections.map((section) => (
            <div key={section.heading}>
              <h3 className="font-serif text-xl font-semibold text-[#141210] mb-1.5">
                {section.heading}
              </h3>
              <p className="text-sm leading-relaxed text-[#4F463B]">{section.body}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#DDD2C0] flex justify-end">
          <button
            onClick={() => setActivePolicy(null)}
            className="px-6 py-2.5 bg-[#141210] text-[#FAF7F2] text-xs font-medium tracking-wider uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
