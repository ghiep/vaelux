import React, { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { PRODUCTS, SCENT_TYPES } from '../data/products';
import { formatIDR } from '../data/i18n';
import CircularBadge from '../components/CircularBadge';
import ProductCard from '../components/ProductCard';

const ENGRAVE_PRESETS = [
  {
    id: 'bois-rouge',
    name: 'Bois Rouge',
    image: '/images/vaelux-engrave-portrait.jpg',
    glow: 'rgba(168, 28, 31, 0.42)',
  },
  {
    id: 'ambre-nuit',
    name: 'Ambre Nuit',
    image: '/images/ambre-nuit.jpg',
    glow: 'rgba(244, 132, 58, 0.36)',
  },
  {
    id: 'prune-velours',
    name: 'Prune Velours',
    image: '/images/prune-velours.jpg',
    glow: 'rgba(168, 38, 130, 0.36)',
  },
];

const FONT_STYLES = [
  { id: 'serif', label: 'Serif italic', className: 'font-serif italic tracking-wide' },
  { id: 'roman', label: 'ROMAN CAPITALS', className: 'font-[Cinzel] uppercase tracking-[0.2em] text-[0.76em]' },
  { id: 'mono', label: 'Typewriter', className: 'font-mono tracking-wider text-[0.78em]' },
];

export default function HomePage({
  products = PRODUCTS,
  siteMedia,
  navigate,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  t,
}) {
  const [activeScent, setActiveScent] = useState(SCENT_TYPES[1]); // Woody default
  const [engravePreset, setEngravePreset] = useState(ENGRAVE_PRESETS[0]);
  const [engraveLine1, setEngraveLine1] = useState('');
  const [engraveLine2, setEngraveLine2] = useState('');
  const [engraveFont, setEngraveFont] = useState(FONT_STYLES[0]);

  const sixPerfumes = products.filter((p) => p.id !== 'discovery-set');
  const boisRouge = products[0] || PRODUCTS[0];

  return (
    <div className="bg-[#0A0807] text-[#F4DFBB]">
      {/* ================================================================
          1. HERO — Original Untouched VAELUX Hero Image
      ================================================================ */}
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-between pt-24 pb-10 px-6 lg:px-10 bg-[#0A0807]">
        {/* Original Untouched Hero Image (HD Upscaled / Admin Customizable) */}
        <img
          src={siteMedia?.heroImage || '/images/vaelux-hero-original.jpg?v=hd'}
          alt="VAELUX Eau de Parfum 30ml"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center"
        />

        {/* Spacer to push Bottom Row cleanly to bottom of viewport */}
        <div className="flex-1" />

        {/* Right Edge Vertical Scroll Cue */}
        <div className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3 pointer-events-none opacity-65">
          <span className="text-[9px] uppercase tracking-[0.35em] text-[#98897B] [writing-mode:vertical-rl]">
            SCROLL
          </span>
          <span className="h-12 w-px bg-gradient-to-b from-[#F4DFBB]/50 to-transparent" />
        </div>

        {/* LAYER 4 (UI): Hero Bottom Row */}
        <div className="relative z-30 mx-auto w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 items-end gap-8 pt-6">
          {/* Bottom Left */}
          <div className="hidden md:block">
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4843A]">
              {t?.hero?.eyebrow || 'Glorify Fragrance in You'}
            </p>
            <p className="mt-1.5 font-serif text-3xl leading-[1.08] text-[#F4DFBB]">
              {t?.hero?.titleLine1 || 'A scent'} <br />
              <span className="serif-italic">{t?.hero?.titleLine2 || 'that stays.'}</span>
            </p>
          </div>

          {/* Bottom Center CTA */}
          <div className="flex flex-col items-center text-center">
            <p className="max-w-xs text-xs sm:text-[13px] leading-relaxed text-[#F4DFBB]/85 drop-shadow">
              {t?.hero?.subtitle}
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="btn-fire mt-5 inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-sm tracking-wide cursor-pointer shadow-[0_0_32px_rgba(244,132,58,0.35)]"
            >
              <span>{t?.hero?.cta || 'Discover the fragrance'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Right Rotating Engraving Badge */}
          <div className="hidden md:flex justify-end">
            <CircularBadge
              text={t?.hero?.badge || 'ENGRAVE YOUR STORY · ENGRAVE YOUR STORY · '}
              onClick={() => navigate({ page: 'engrave' })}
              size={104}
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          2. EDITORIAL TICKER MARQUEE
      ================================================================ */}
      <div className="border-y border-[#F4DFBB]/10 bg-[#0D0908] py-4 overflow-hidden">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap font-serif text-lg sm:text-xl text-[#F4DFBB]/75">
          {[...Array(4)].map((_, i) => (
            <React.Fragment key={i}>
              <span>Red sandalwood</span>
              <span className="text-[#F4843A] text-xs">✦</span>
              <span className="italic text-[#F6C59F]">Smoked vanilla</span>
              <span className="text-[#F4843A] text-xs">✦</span>
              <span>Engraved by hand</span>
              <span className="text-[#F4843A] text-xs">✦</span>
              <span className="italic text-[#F6C59F]">Black glass, poured in Grasse</span>
              <span className="text-[#F4843A] text-xs">✦</span>
              <span>Six colours of light</span>
              <span className="text-[#F4843A] text-xs">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ================================================================
          3. EDITORIAL PHILOSOPHY STATEMENT (with inline visual pills)
      ================================================================ */}
      <section className="mx-auto max-w-5xl px-6 lg:px-10 py-24 sm:py-32 text-center">
        <p className="font-serif text-3xl sm:text-5xl lg:text-[58px] leading-[1.18] text-[#F4DFBB]">
          A scent is not worn{' '}
          <span className="inline-block align-middle mx-1.5 h-9 w-16 sm:h-11 sm:w-20 overflow-hidden rounded-full border border-[#F4DFBB]/25">
            <img
              src="/images/bois-rouge.jpg"
              alt="Flacon"
              className="h-full w-full object-cover scale-125"
            />
          </span>{' '}
          — it is <span className="serif-italic">remembered.</span> Rare woods,{' '}
          <span className="inline-block align-middle mx-1.5 h-9 w-16 sm:h-11 sm:w-20 overflow-hidden rounded-full border border-[#F4DFBB]/25">
            <img
              src="/images/ambre-nuit.jpg"
              alt="Rare woods"
              className="h-full w-full object-cover scale-125"
            />
          </span>{' '}
          black glass and a name{' '}
          <span className="inline-block align-middle mx-1.5 h-9 w-16 sm:h-11 sm:w-20 overflow-hidden rounded-full border border-[#F4DFBB]/25">
            <img
              src="/images/cap-detail.jpg"
              alt="Ribbed cap"
              className="h-full w-full object-cover scale-125"
            />
          </span>{' '}
          you carve yourself.
        </p>

        <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-[#98897B]">
          Each Vaelux flacon is cast in thick smoked black glass with a finely ribbed matte cap.
          Six accords, distinguished only by the colour of light within and the words etched onto
          its face.
        </p>

        <button
          type="button"
          onClick={() => navigate({ page: 'story' })}
          className="mt-7 inline-flex items-center gap-2 border-b border-[#F4DFBB]/35 pb-1 text-xs uppercase tracking-[0.22em] text-[#F4DFBB] hover:border-[#F4843A] hover:text-[#F4843A] transition-colors cursor-pointer"
        >
          <span>Explore our maison</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </section>

      {/* ================================================================
          4. COLLECTIONS BENTO GRID
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24">
        <div className="mb-12 text-center">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#98897B] mb-2">
            Curated Worlds
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl text-[#F4DFBB]">
            Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Left Tall Card: Bois Rouge */}
          <button
            type="button"
            onClick={() => navigate({ page: 'product', id: 'bois-rouge' })}
            className="group relative overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#110B09] aspect-[4/5] md:aspect-auto md:min-h-[500px] text-left cursor-pointer"
          >
            <img
              src="/images/vaelux-portrait.webp"
              alt="VAELUX Signature Bois Rouge"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                  No. 01 · Signature
                </p>
                <h3 className="font-serif text-3xl text-[#F4DFBB]">Bois Rouge</h3>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4DFBB]/25 text-[#F4DFBB] group-hover:bg-[#F4DFBB] group-hover:text-[#0A0807] transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>

          {/* Center Stacked Cards: Engraving + Discovery Set */}
          <div className="grid grid-rows-2 gap-5">
            <button
              type="button"
              onClick={() => navigate({ page: 'engrave' })}
              className="group relative overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#110B09] min-h-[240px] text-left cursor-pointer"
            >
              <img
                src="/images/cap-detail.jpg"
                alt="Bespoke Engraving"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                    Complimentary Atelier
                  </p>
                  <h3 className="font-serif text-3xl text-[#F4DFBB]">Engraving</h3>
                </div>
                <span className="h-3 w-3 rounded-full bg-[#F4843A] shadow-[0_0_14px_#F4843A]" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'product', id: 'discovery-set' })}
              className="group relative overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#110B09] min-h-[240px] text-left cursor-pointer"
            >
              <img
                src="/images/collection-lineup.jpg"
                alt="Discovery Set"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#98897B]">
                    6 × 5 ml Vials
                  </p>
                  <h3 className="font-serif text-3xl text-[#F4DFBB]">Discovery Set</h3>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F4DFBB]/25 text-[#F4DFBB] group-hover:bg-[#F4DFBB] group-hover:text-[#0A0807] transition-all">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          </div>

          {/* Right Tall Card: Ambre Nuit */}
          <button
            type="button"
            onClick={() => navigate({ page: 'product', id: 'ambre-nuit' })}
            className="group relative overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#110B09] aspect-[4/5] md:aspect-auto md:min-h-[500px] text-left cursor-pointer"
          >
            <img
              src="/images/ambre-nuit.jpg"
              alt="Ambre Nuit"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0807] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                  No. 02 · Amber
                </p>
                <h3 className="font-serif text-3xl text-[#F4DFBB]">Ambre Nuit</h3>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4DFBB]/25 text-[#F4DFBB] group-hover:bg-[#F4DFBB] group-hover:text-[#0A0807] transition-all">
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* ================================================================
          5. "ONE BOTTLE. SIX COLOURS OF LIGHT." — FULL LINEUP & GRID
      ================================================================ */}
      <section className="relative border-t border-[#F4DFBB]/10 bg-gradient-to-b from-[#160708] via-[#0A0807] to-[#0A0807] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="font-serif text-5xl sm:text-6xl lg:text-[72px] leading-[0.98] text-[#F4DFBB]">
                One bottle. <br />
                <span className="serif-italic">Six colours of light.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#98897B]">
              The VAELUX flacon — thick black glass, a ribbed square cap — stays the same. The
              juice, the light and the raw material change.
            </p>
          </div>

          {/* Wide Studio Lineup Photograph */}
          <div className="overflow-hidden rounded-sm border border-[#F4DFBB]/10 mb-10">
            <img
              src="/images/collection-lineup.jpg"
              alt="Six Vaelux Bottles Lineup"
              className="w-full h-auto max-h-[440px] object-cover"
            />
          </div>

          {/* Interactive Fragrances Grid (or clean empty state until Admin adds products) */}
          {sixPerfumes.length === 0 ? (
            <div className="rounded-xl border border-[#F4DFBB]/14 bg-[#0D0A09] py-16 px-6 text-center">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4843A] mb-2">
                Coming Soon · Atelier Grasse
              </p>
              <h3 className="font-serif text-4xl text-[#F4DFBB]">
                Koleksi Parfum <span className="serif-italic">Sedang Disiapkan</span>
              </h3>
              <p className="mt-3 text-xs text-[#98897B] max-w-md mx-auto">
                Tambahkan koleksi parfum VAELUX Anda kapan saja melalui Dashboard Admin — setiap
                produk yang ditambahkan akan langsung tampil di sini.
              </p>
              <button
                type="button"
                onClick={() => navigate({ page: 'login' })}
                className="btn-ghost mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs cursor-pointer"
              >
                <span>Buka Portal Admin</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {sixPerfumes.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={onToggleWishlist}
                  onAddToBag={onAddToBag}
                  onOpenProduct={(id) => navigate({ page: 'product', id })}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================================================================
          6. FEATURED SPOTLIGHT — "BOIS ROUGE" (Same HD Hero Image, Left-Aligned Editorial Layout)
      ================================================================ */}
      <section className="relative overflow-hidden py-24 sm:py-32 border-y border-[#F4DFBB]/10 bg-[#0A0807]">
        {/* Full-bleed HD Background matching the Hero Headline */}
        <img
          src={siteMedia?.spotlightImage || '/images/vaelux-hero-original.jpg?v=hd'}
          alt="VAELUX Bois Rouge Spotlight"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[62%_center] sm:object-center"
        />
        {/* Subtle Editorial Gradient Scrim for Left Headline & Bottom Details Readability */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0A0807]/85 via-[#0A0807]/30 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0807] via-[#0A0807]/45 to-[#0A0807]/35" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Left-Aligned Monumental Display Title framed beside the Bottle */}
          <div className="py-10 sm:py-16 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-4">
              Signature Accord · No. 01
            </p>
            <div className="select-none">
              <div className="font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[0.86] tracking-wide text-[#F4DFBB] uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
                BOIS
              </div>
              <div className="font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[0.86] tracking-wide text-[#F4DFBB] uppercase pl-8 sm:pl-16 drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]">
                ROUGE
              </div>
            </div>
          </div>

          {/* Bottom Details Row: Description + Notes Timeline + Circular Badge */}
          <div className="mt-16 sm:mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end border-t border-[#F4DFBB]/15 pt-10">
            <div className="lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#F4843A]">
                No. 01 · Eau de Parfum · {formatIDR(boisRouge.price)}
              </p>
              <h3 className="mt-2 font-serif text-4xl text-[#F4DFBB]">Bois Rouge</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F4DFBB]/75">
                {boisRouge.overview}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate({ page: 'product', id: 'bois-rouge' })}
                  className="btn-fire inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-wide cursor-pointer"
                >
                  <span>Discover more</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAddToBag({
                      product: boisRouge,
                      size: boisRouge.sizes[0],
                      quantity: 1,
                    })
                  }
                  className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs tracking-wide cursor-pointer"
                >
                  <span>Add to bag</span>
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {[
                { label: 'TOP', value: 'Bergamot, Pink Pepper' },
                { label: 'HEART', value: 'Jasmine, Damask Rose' },
                { label: 'BASE', value: 'Amber, Red Sandalwood, Smoked Vanilla' },
              ].map((note) => (
                <div
                  key={note.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#F4DFBB]/15 pb-3"
                >
                  <span className="text-[10px] uppercase tracking-[0.24em] text-[#98897B]">
                    {note.label}
                  </span>
                  <span className="font-serif text-xl sm:text-2xl text-[#F4DFBB] text-right">
                    {note.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="lg:col-span-2 flex lg:justify-end">
              <CircularBadge
                text="DISCOVER NO. 01 · DISCOVER NO. 01 · "
                diagonal
                onClick={() => navigate({ page: 'product', id: 'bois-rouge' })}
                size={96}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          7. ENGRAVE YOUR SCENT STORY — INTERACTIVE LIVE PREVIEW
      ================================================================ */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Live Engraved Bottle Preview */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-[#F4DFBB]/12 bg-[#120B0A] aspect-[4/4.4]">
              <img
                src={engravePreset.image}
                alt={engravePreset.name}
                className="h-full w-full object-cover transition-all duration-500"
              />
              {/* LIVE PREVIEW Pill */}
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full border border-[#F4DFBB]/15 bg-[#0A0807]/75 backdrop-blur-md px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F4843A] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#F4DFBB]">
                  Live Preview
                </span>
              </div>

              {/* Perspective Etched Text Overlay directly on the glass (only shown when user types) */}
              {(engraveLine1 || engraveLine2) && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  style={{
                    transform:
                      engravePreset.id === 'bois-rouge'
                        ? 'translate(0%, 14%) rotate(25deg) skewX(-4deg)'
                        : engravePreset.id === 'ambre-nuit'
                        ? 'translate(0%, 4%) rotate(15deg) skewX(-4deg)'
                        : 'translate(0%, 4%)',
                  }}
                >
                  <div className="text-center max-w-[54%] px-2">
                    {engraveLine1 && (
                      <p
                        className={`engraved-text text-xl sm:text-2xl md:text-[26px] leading-tight break-words ${engraveFont.className}`}
                      >
                        {engraveLine1}
                      </p>
                    )}
                    {engraveLine2 && (
                      <p
                        className={`engraved-text mt-1 text-xs sm:text-sm opacity-85 ${engraveFont.className}`}
                      >
                        {engraveLine2}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Engraving Controls */}
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-3">
              Complimentary Personalisation
            </p>
            <h2 className="font-serif text-5xl sm:text-6xl lg:text-[68px] leading-[0.98] text-[#F4DFBB]">
              Engrave your <br />
              <span className="serif-italic">scent story</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#98897B] max-w-lg">
              The engraving studio previews your words directly on the glass, in perspective, as
              you type. Three letterings, two lines, eighteen characters — and the bottle comes
              back with a name on it.
            </p>

            {/* Quick Live Typing Fields */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg">
              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#98897B] mb-1.5">
                  <span>Line 1</span>
                  <span>{engraveLine1.length}/18</span>
                </div>
                <input
                  type="text"
                  maxLength={18}
                  value={engraveLine1}
                  onChange={(e) => setEngraveLine1(e.target.value)}
                  placeholder="Type your name or phrase..."
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-4 py-2.5 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                />
              </div>
              <div>
                <div className="flex justify-between text-[10px] uppercase tracking-[0.18em] text-[#98897B] mb-1.5">
                  <span>Line 2 (Optional)</span>
                  <span>{engraveLine2.length}/14</span>
                </div>
                <input
                  type="text"
                  maxLength={14}
                  value={engraveLine2}
                  onChange={(e) => setEngraveLine2(e.target.value)}
                  placeholder="Date or initials..."
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-4 py-2.5 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                />
              </div>
            </div>

            {/* 3 Bottle Thumbnails */}
            <div className="mt-6 grid grid-cols-3 gap-3 max-w-lg">
              {ENGRAVE_PRESETS.map((preset) => {
                const selected = engravePreset.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setEngravePreset(preset)}
                    className={`group relative overflow-hidden rounded-xl border aspect-square cursor-pointer transition-all ${
                      selected
                        ? 'border-[#F4843A] ring-1 ring-[#F4843A]/60'
                        : 'border-[#F4DFBB]/12 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.image}
                      alt={preset.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 right-2 truncate text-[10px] text-[#F4DFBB] bg-[#0A0807]/70 backdrop-blur-sm rounded-full px-2 py-0.5 text-center">
                      {preset.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 3 Lettering Style Pills */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {FONT_STYLES.map((style) => {
                const active = engraveFont.id === style.id;
                return (
                  <button
                    key={style.id}
                    type="button"
                    onClick={() => setEngraveFont(style)}
                    className={`rounded-full px-5 py-2 text-xs transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                        : 'border border-[#F4DFBB]/20 text-[#98897B] hover:border-[#F4DFBB]/50 hover:text-[#F4DFBB]'
                    }`}
                  >
                    {style.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'engrave',
                    initialProduct: engravePreset.id,
                    initialLine1: engraveLine1,
                    initialLine2: engraveLine2,
                    initialFont: engraveFont.id,
                  })
                }
                className="btn-fire inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-sm cursor-pointer"
              >
                <span>Open The Engraving Atelier</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          8. SHOP BY THE SCENT TYPE (Interactive Flanking Photography)
      ================================================================ */}
      <section className="border-t border-[#F4DFBB]/10 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-center text-[11px] uppercase tracking-[0.26em] text-[#98897B] mb-12">
            Shop By The Scent Type
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-8">
            {/* Left Flanking Bottle */}
            <div className="hidden md:block md:col-span-3">
              <div className="overflow-hidden rounded-sm border border-[#F4DFBB]/12 aspect-[3/4] bg-[#0D0A09]">
                <img
                  key={activeScent.leftImage}
                  src={activeScent.leftImage}
                  alt={activeScent.name}
                  className="h-full w-full object-cover transition-all duration-500"
                />
              </div>
            </div>

            {/* Center Interactive Scent List */}
            <div className="md:col-span-6 flex flex-col items-center text-center space-y-2">
              {SCENT_TYPES.map((scent) => {
                const isActive = activeScent.name === scent.name;
                return (
                  <button
                    key={scent.name}
                    type="button"
                    onMouseEnter={() => setActiveScent(scent)}
                    onFocus={() => setActiveScent(scent)}
                    onClick={() =>
                      navigate({ page: 'products', filter: 'All Perfumes', scent: scent.name })
                    }
                    className={`font-serif text-4xl sm:text-5xl lg:text-6xl transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'italic text-[#F4DFBB] scale-105'
                        : 'text-[#98897B]/45 hover:text-[#F4DFBB]/80'
                    }`}
                  >
                    {scent.name}
                  </button>
                );
              })}

              <p className="pt-6 text-xs text-[#98897B] max-w-xs">
                {activeScent.description}
              </p>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    page: 'products',
                    filter: 'All Perfumes',
                    scent: activeScent.name,
                  })
                }
                className="pt-2 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#F4843A] hover:underline cursor-pointer"
              >
                <span>View {activeScent.name} accords</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Right Flanking Bottle */}
            <div className="hidden md:block md:col-span-3">
              <div className="overflow-hidden rounded-sm border border-[#F4DFBB]/12 aspect-[3/4] bg-[#0D0A09]">
                <img
                  key={activeScent.rightImage}
                  src={activeScent.rightImage}
                  alt={activeScent.name}
                  className="h-full w-full object-cover transition-all duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          9. SENSORY INTERLUDE — "An experience beyond the senses."
      ================================================================ */}
      <section className="relative overflow-hidden py-32 sm:py-44 text-center border-t border-[#F4DFBB]/10">
        <img
          src="/images/vaelux-wide-hd.jpg"
          alt="VAELUX Atmospheric Interlude"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0807] via-[#0A0807]/55 to-[#0A0807]" />

        <div className="relative z-10 mx-auto max-w-3xl px-6">
          <h2 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.04] text-[#F4DFBB]">
            An experience <br />
            beyond <span className="serif-italic">the senses.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-md text-xs sm:text-sm text-[#F4DFBB]/75">
            Glorify Fragrance in You. Hand-poured Extrait in Grasse. A quiet trail that lingers
            until the morning after.
          </p>
        </div>
      </section>
    </div>
  );
}
