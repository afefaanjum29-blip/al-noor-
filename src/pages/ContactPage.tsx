import React, { useState } from 'react';
import { CheckCircle2, Clock, Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/catalog';
import { OrnamentalDivider, WhatsAppIcon } from '../components/GeometricMotif';

export function ContactPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Sizing & Custom Length');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappDirectMsg = `Assalamu Alaikum! My name is ${name || 'a customer'}. Subject: ${subject}. ${message}`;

  return (
    <div className="animate-fade-in">
      <section className="bg-[#F3EDE2] islamic-pattern-light border-b border-[#DDD2C0] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <OrnamentalDivider className="mb-4" />
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-[#141210] mb-3">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#6E6355]">
            Visit our Hyderabad boutique or connect directly with our stylists on WhatsApp.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#141210] text-[#FAF7F2] islamic-pattern-dark p-8 sm:p-10 space-y-6">
              <h2 className="font-serif text-3xl text-[#FAF7F2]">Al-Noor Atelier Boutique</h2>

              <div className="space-y-5 text-sm text-[#E8DFD1]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#D4B982] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-wider uppercase text-[#D4B982] mb-1">Location</p>
                    <p className="leading-relaxed">{BUSINESS_INFO.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#D4B982] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-wider uppercase text-[#D4B982] mb-1">
                      Contact Number
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.phoneDisplay.replace(/\s+/g, '')}`}
                      className="text-base font-medium text-[#FAF7F2] hover:text-[#D4B982] tabular-nums transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#D4B982] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-wider uppercase text-[#D4B982] mb-1">Email</p>
                    <p>{BUSINESS_INFO.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-5 h-5 text-[#D4B982] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs tracking-wider uppercase text-[#D4B982] mb-1">
                      Atelier Hours
                    </p>
                    <p>{BUSINESS_INFO.hours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F3EDE2]/15 space-y-4">
                <a
                  href={buildWhatsAppUrl(
                    'Assalamu Alaikum! I would like to connect with Al-Noor Atelier Hyderabad.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-[#25D366] hover:bg-[#1FB858] text-[#141210] text-xs font-semibold tracking-[0.12em] uppercase flex items-center justify-center gap-2 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  Chat on WhatsApp · {BUSINESS_INFO.phoneDisplay}
                </a>

                <div className="flex items-center gap-3">
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 border border-[#D4B982]/40 text-xs text-[#E8DFD1] hover:border-[#D4B982] hover:text-[#D4B982] flex items-center justify-center gap-2 transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    Instagram
                  </a>
                  <a
                    href={BUSINESS_INFO.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2.5 border border-[#D4B982]/40 text-xs text-[#E8DFD1] hover:border-[#D4B982] hover:text-[#D4B982] flex items-center justify-center gap-2 transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-[#FAF7F2] border border-[#DDD2C0] p-8 sm:p-10">
            <h2 className="font-serif text-3xl text-[#141210] mb-2">Send an Enquiry</h2>
            <p className="text-sm text-[#6E6355] mb-8">
              Ask about custom abaya lengths, bridal trousseaus, bulk gifting, or order assistance.
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-5">
                <CheckCircle2 className="w-12 h-12 text-[#8C6B32] mx-auto" strokeWidth={1.5} />
                <h3 className="font-serif text-3xl text-[#141210]">
                  Thank you, {name}
                </h3>
                <p className="text-sm text-[#4F463B] max-w-md mx-auto">
                  Your message regarding <strong>{subject}</strong> is ready. For the fastest
                  response, forward it directly to our stylist on WhatsApp.
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(whatsappDirectMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-[#25D366] text-[#141210] text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-2"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    Send via WhatsApp
                  </a>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-6 py-3 border border-[#141210] text-xs font-semibold tracking-wider uppercase text-[#141210]"
                  >
                    New Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-[#141210] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#141210] mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#141210] mb-1.5">
                    Enquiry Topic
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352]"
                  >
                    <option>Sizing &amp; Custom Length</option>
                    <option>Bridal &amp; Party Wear Appointment</option>
                    <option>Order Status &amp; Delivery</option>
                    <option>Exchanges &amp; Returns</option>
                    <option>Wholesale &amp; Gifting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#141210] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share the abaya name, preferred size, or question..."
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#DDD2C0] text-sm focus:outline-none focus:border-[#B89352] resize-y"
                  />
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-[#141210] hover:bg-[#B89352] hover:text-[#141210] text-[#FAF7F2] text-xs font-semibold tracking-[0.14em] uppercase transition-colors"
                  >
                    Submit Enquiry
                  </button>
                  <a
                    href={buildWhatsAppUrl(whatsappDirectMsg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 border border-[#141210] text-[#141210] hover:bg-[#141210] hover:text-[#FAF7F2] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#1E8E4E]" />
                    Message Directly
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
