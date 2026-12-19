import React from 'react';
import { ASSETS, BUSINESS_INFO, buildWhatsAppUrl } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OrnamentalDivider, SafeImage, WhatsAppIcon } from '../components/GeometricMotif';

export function AboutPage() {
  const { navigate } = useStore();

  return (
    <div className="animate-fade-in">
      <section className="relative py-24 sm:py-32 bg-[#141210] text-[#FAF7F2] overflow-hidden">
        <img
          src={ASSETS.hero}
          alt="Al-Noor Atelier courtyard editorial"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35"
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <OrnamentalDivider light className="mb-5" />
          <h1 className="font-serif text-4xl sm:text-6xl font-normal leading-tight mb-6">
            Where Gulf Heritage Meets Hyderabad Craftsmanship
          </h1>
          <p className="text-base sm:text-lg text-[#E8DFD1] max-w-2xl mx-auto leading-relaxed">
            Founded in Bandlaguda, Hyderabad, Al-Noor Atelier creates modest couture abayas that
            honor tradition through whisper-quiet luxury, noble fabrics, and hand-guided embroidery.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="aspect-[3/4] max-h-[600px] overflow-hidden bg-[#EFE8DC]">
            <SafeImage
              src={ASSETS.dubaiChampagne}
              alt="Hand-finished pearl details on champagne Dubai silk abaya"
              position="center top"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-6">
            <p className="text-xs tracking-[0.2em] uppercase text-[#8C6B32] font-medium">
              Our Philosophy
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#141210]">
              Dignity Tailored in Every Stitch
            </h2>
            <p className="text-base leading-relaxed text-[#4F463B]">
              True Arabian luxury never shouts. It reveals itself in the cool weight of authentic
              Korean Nida, the calm luminance of Medina silk, and the patience of master artisans
              hand-setting antique zari threads along a flaring cuff.
            </p>
            <p className="text-base leading-relaxed text-[#4F463B]">
              Every Al-Noor piece is cut, steamed, and inspected individually in our Hyderabad
              atelier in Chandrayangutta, Bandlaguda. Whether you are dressing for daily grace or a
              nikah celebration, each garment arrives ready to cherish in a breathable cotton
              garment cover.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#DDD2C0]">
              <div>
                <p className="font-serif text-3xl text-[#141210] tabular-nums">100%</p>
                <p className="text-xs text-[#6E6355] mt-1">Opaque Premium Fabrics</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#141210] tabular-nums">36+ hrs</p>
                <p className="text-xs text-[#6E6355] mt-1">Couture Handwork</p>
              </div>
              <div>
                <p className="font-serif text-3xl text-[#141210] tabular-nums">7 Days</p>
                <p className="text-xs text-[#6E6355] mt-1">Easy Exchanges</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={() => navigate('shop', { category: 'All' })}
                className="px-7 py-3.5 bg-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#B89352] hover:text-[#141210] transition-colors"
              >
                Explore the Boutique
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Assalamu Alaikum! I would like to book a styling consultation at ${BUSINESS_INFO.brandName}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 border border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
                Book Styling Call
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
