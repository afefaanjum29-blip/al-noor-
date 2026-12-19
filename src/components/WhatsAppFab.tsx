import React from 'react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/catalog';
import { WhatsAppIcon } from './GeometricMotif';

export function WhatsAppFab() {
  return (
    <a
      href={buildWhatsAppUrl(
        `Assalamu Alaikum! I am visiting ${BUSINESS_INFO.brandName} and would like to enquire about your abaya collection.`
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat on WhatsApp at ${BUSINESS_INFO.phoneDisplay}`}
      className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5 h-12 px-4 sm:px-5 rounded-full bg-[#141210] border border-[#B89352]/70 text-[#FAF7F2] shadow-[0_8px_28px_rgba(20,18,16,0.28)] hover:bg-[#1E1A16] hover:border-[#D4B982] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B89352]"
    >
      <WhatsAppIcon className="w-5 h-5 text-[#25D366] shrink-0" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide whitespace-nowrap">
        WhatsApp Us
      </span>
    </a>
  );
}
