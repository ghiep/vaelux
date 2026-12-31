import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { VaeluxLogoIcon } from './Navbar';

export default function Footer({ navigate, siteMedia, t }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative bg-[#0A0807] border-t border-[#F4DFBB]/10 overflow-hidden">
      {/* Newsletter Banner */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 pb-16">
        <div className="relative overflow-hidden rounded-2xl border border-[#F4DFBB]/12 bg-[#0E0907] p-8 sm:p-12 lg:p-16">
          {/* HD VAELUX Bottle Photo shifted cleanly to the right side */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[62%] overflow-hidden">
            <img
              src={siteMedia?.newsletterImage || '/images/vaelux-hero-original.jpg?v=hd2'}
              alt="VAELUX Eau de Parfum"
              className="h-full w-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0E0907] via-[#0E0907]/45 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0E0907]/60 via-transparent to-[#0E0907]/25" />
          </div>

          <div className="relative z-10 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#F4843A] mb-4">
              {t?.footer?.eyebrow || 'Private Editions · VAELUX'}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[56px] leading-[1.04] text-[#F4DFBB]">
              {t?.footer?.newsTitle1 || 'Be The First To'} <br />
              <span className="serif-italic">
                {t?.footer?.newsTitle2 || 'Experience The Essence.'}
              </span>
            </h2>
            <p className="mt-4 text-sm text-[#98897B] leading-relaxed max-w-md">
              {t?.footer?.newsDesc}
            </p>

            {subscribed ? (
              <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-5 py-3 text-sm text-[#F4DFBB]">
                <Check className="w-4 h-4 text-[#F4843A]" />
                <span>{t?.footer?.subscribed}</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-7 flex flex-col sm:flex-row gap-3 max-w-md"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t?.footer?.emailPlaceholder || 'Enter your email address...'}
                  className="flex-1 rounded-full border border-[#F4DFBB]/20 bg-[#0A0807]/80 px-5 py-3 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/70 focus:border-[#F4843A] focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="btn-fire inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer whitespace-nowrap"
                >
                  <span>{t?.footer?.subscribe || 'Subscribe'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-10 pb-16 border-b border-[#F4DFBB]/10">
          <div className="col-span-2 sm:col-span-1">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="flex items-center cursor-pointer"
              aria-label="VAELUX"
            >
              <img
                src="/images/vaelux-logo-white.png"
                alt="VAELUX"
                className="h-7 w-auto object-contain"
              />
            </button>
            <p className="mt-4 text-xs text-[#98897B] leading-relaxed max-w-[220px]">
              {t?.footer?.tagline}
            </p>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#98897B] mb-4">
              Maison
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F4DFBB]/80">
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'products' })}
                  className="hover:text-[#F4843A] transition-colors cursor-pointer"
                >
                  The Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'engrave' })}
                  className="hover:text-[#F4843A] transition-colors cursor-pointer"
                >
                  Engraving Atelier
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'story' })}
                  className="hover:text-[#F4843A] transition-colors cursor-pointer"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'contact' })}
                  className="hover:text-[#F4843A] transition-colors cursor-pointer"
                >
                  Boutiques & Concierge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ page: 'login' })}
                  className="text-[#F4843A] hover:underline transition-colors cursor-pointer"
                >
                  Admin, Reseller & Affiliator
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#98897B] mb-4">
              Fragrances
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F4DFBB]/80">
              {[
                { id: 'bois-rouge', label: '01 · Bois Rouge' },
                { id: 'ambre-nuit', label: '02 · Ambre Nuit' },
                { id: 'prune-velours', label: '03 · Prune Velours' },
                { id: 'encre', label: '04 · Encre' },
                { id: 'fumee', label: '05 · Fumée' },
                { id: 'vert-sauvage', label: '06 · Vert Sauvage' },
              ].map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'product', id: p.id })}
                    className="hover:text-[#F4843A] transition-colors cursor-pointer"
                  >
                    {p.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] uppercase tracking-[0.2em] text-[#98897B] mb-4">
              {t?.footer?.clientCare || 'Client Care'}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#F4DFBB]/80">
              <li className="text-[#98897B] text-xs">
                {t?.footer?.freeDelivery || 'Complimentary Delivery Over Rp 500.000'}
              </li>
              <li className="text-[#98897B] text-xs">
                {t?.footer?.freeSample || '2ml Sample With Every Flacon'}
              </li>
              <li className="text-[#98897B] text-xs">
                {t?.footer?.freeEngraving || 'Free Hand-Engraving'}
              </li>
              <li className="pt-2 text-xs text-[#F4DFBB]">concierge@vaelux.com</li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#98897B]">
          <p className="font-serif italic text-sm text-[#F4DFBB]/80">Leave an impression.</p>
          <p>© {new Date().getFullYear()} VAELUX Parfums. All rights reserved.</p>
        </div>
      </div>

      {/* Giant Cropped Monumental Wordmark */}
      <div className="relative h-28 sm:h-40 md:h-52 flex items-end justify-center overflow-hidden select-none pointer-events-none">
        <div className="font-serif text-[22vw] leading-[0.76] tracking-[0.04em] text-[#F4DFBB]/12 uppercase translate-y-4">
          VAELUX
        </div>
      </div>
    </footer>
  );
}
