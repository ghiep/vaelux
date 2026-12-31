import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatIDR } from '../data/i18n';

const FONT_STYLES = [
  {
    id: 'serif',
    label: 'Serif italic',
    className: 'font-serif italic tracking-wide',
  },
  {
    id: 'roman',
    label: 'ROMAN CAPITALS',
    className: 'font-[Cinzel] uppercase tracking-[0.22em] text-[0.76em]',
  },
  {
    id: 'mono',
    label: 'Typewriter',
    className: 'font-mono tracking-wider text-[0.78em]',
  },
];

export default function EngravePage({
  products = [],
  siteMedia,
  initialProduct = 'bois-rouge',
  initialLine1 = '',
  initialLine2 = '',
  initialFont = 'serif',
  navigate,
  onAddToBag,
}) {
  const engravableFromStore = products.filter((p) => p.engravable);
  const engravableProducts =
    engravableFromStore.length > 0 ? engravableFromStore : [PRODUCTS[0]];

  const [selectedId, setSelectedId] = useState(
    engravableProducts.some((p) => p.id === initialProduct)
      ? initialProduct
      : 'bois-rouge'
  );
  const [line1, setLine1] = useState(initialLine1 || '');
  const [line2, setLine2] = useState(initialLine2 || '');
  const [fontId, setFontId] = useState(initialFont || 'serif');
  const [sizeIdx, setSizeIdx] = useState(0);

  const product =
    engravableProducts.find((p) => p.id === selectedId) || engravableProducts[0];
  const font = FONT_STYLES.find((f) => f.id === fontId) || FONT_STYLES[0];
  const selectedSize = product.sizes[sizeIdx] || product.sizes[0];

  const isTilted = product.id === 'bois-rouge' || product.id === 'ambre-nuit';
  const previewImage =
    product.id === 'bois-rouge'
      ? siteMedia?.engraveImage || '/images/vaelux-engrave-portrait.jpg'
      : product.image;

  const handleAddEngraved = () => {
    onAddToBag({
      product,
      size: selectedSize,
      quantity: 1,
      engraving:
        line1.trim() || line2.trim()
          ? {
              line1: line1.trim(),
              line2: line2.trim(),
              style: font.label,
            }
          : null,
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#98897B] mb-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#F4DFBB] cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <span className="text-[#F4DFBB]">Engrave</span>
        </div>

        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.0] text-[#F4DFBB]">
            The Engraving <span className="serif-italic">Atelier</span>
          </h1>
          <p className="mt-4 text-sm text-[#98897B] leading-relaxed">
            Write it once, keep it forever. Type your words below and watch them appear on the
            heavy black glass — exactly as our Grasse engraver will cut them.
          </p>
        </div>

        {/* Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Live Interactive Glass Canvas */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl border border-[#F4DFBB]/15 bg-[#110B0A] aspect-[4/4.5] shadow-2xl">
              <div
                className="pointer-events-none absolute inset-0 opacity-60 transition-all duration-500"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${product.glowSoft} 0%, transparent 72%)`,
                }}
              />

              <img
                src={previewImage}
                alt={product.name}
                className="relative z-10 h-full w-full object-cover transition-all duration-500"
              />

              {/* Live Preview Pill */}
              <div className="absolute top-5 left-5 z-20 inline-flex items-center gap-2 rounded-full border border-[#F4DFBB]/15 bg-[#0A0807]/80 backdrop-blur-md px-3.5 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F4843A] animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#F4DFBB]">
                  Live Preview
                </span>
              </div>

              {/* Bottle Identifier */}
              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between text-[11px] text-[#F4DFBB]/80 bg-[#0A0807]/65 backdrop-blur-md border border-[#F4DFBB]/12 rounded-full px-4 py-2">
                <span>
                  {product.number} · {product.name}
                </span>
                <span className="text-[#F4843A]">{font.label}</span>
              </div>

              {/* Perspective Etched Text (only shown when user types) */}
              {(line1 || line2) && (
                <div
                  className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center transition-transform duration-500"
                  style={{
                    transform:
                      product.id === 'bois-rouge'
                        ? 'translate(0%, 14%) rotate(25deg) skewX(-4deg)'
                        : product.id === 'ambre-nuit'
                        ? 'translate(0%, 3%) rotate(15deg) skewX(-4deg)'
                        : 'translate(0%, 4%)',
                  }}
                >
                  <div className="text-center max-w-[56%] px-2">
                    {line1 && (
                      <p
                        className={`engraved-text text-2xl sm:text-3xl leading-tight break-words ${font.className}`}
                      >
                        {line1}
                      </p>
                    )}
                    {line2 && (
                      <p
                        className={`engraved-text mt-1.5 text-sm sm:text-base opacity-90 ${font.className}`}
                      >
                        {line2}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Atelier Controls */}
          <div className="lg:col-span-6 space-y-8 rounded-2xl border border-[#F4DFBB]/12 bg-[#0E0A09] p-6 sm:p-8">
            {/* 1. Choose Accord */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#98897B] mb-3">
                01 · Choose Your Flacon
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                {engravableProducts.map((p) => {
                  const active = p.id === selectedId;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedId(p.id)}
                      className={`group flex flex-col items-center rounded-xl border p-1.5 transition-all cursor-pointer ${
                        active
                          ? 'border-[#F4843A] bg-[#F4843A]/10'
                          : 'border-[#F4DFBB]/12 bg-[#0A0807] opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-lg">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span className="mt-1.5 truncate w-full text-center text-[10px] text-[#F4DFBB]">
                        {p.name.split(' ')[0]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Choose Lettering */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#98897B] mb-3">
                02 · Select Lettering
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FONT_STYLES.map((style) => {
                  const active = style.id === fontId;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => setFontId(style.id)}
                      className={`rounded-full px-5 py-2.5 text-xs transition-all cursor-pointer ${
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
            </div>

            {/* 3. Compose Inscription */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#98897B]">
                  03 · Compose Your Inscription
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setLine1('');
                    setLine2('');
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-[#98897B] hover:text-[#F4843A] cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Clear
                </button>
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-[#98897B] mb-1.5">
                  <span>First Line (Name, phrase, or memory)</span>
                  <span>{line1.length}/18</span>
                </div>
                <input
                  type="text"
                  maxLength={18}
                  value={line1}
                  onChange={(e) => setLine1(e.target.value)}
                  placeholder="Type your name or phrase..."
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between text-[11px] text-[#98897B] mb-1.5">
                  <span>Second Line (Date, coordinates, or initials)</span>
                  <span>{line2.length}/14</span>
                </div>
                <input
                  type="text"
                  maxLength={14}
                  value={line2}
                  onChange={(e) => setLine2(e.target.value)}
                  placeholder="Date or initials..."
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              {/* Inspiration Chips */}
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { l1: 'VAELUX', l2: 'NO. 01' },
                  { l1: 'For You,', l2: 'always' },
                  { l1: 'Paris, 3 a.m.', l2: '— V.' },
                  { l1: 'Leave a trace', l2: '2026' },
                ].map((chip) => (
                  <button
                    key={chip.l1}
                    type="button"
                    onClick={() => {
                      setLine1(chip.l1);
                      setLine2(chip.l2);
                    }}
                    className="rounded-full border border-[#F4DFBB]/12 bg-[#140E0C] px-3 py-1 text-[11px] text-[#98897B] hover:border-[#F4843A]/60 hover:text-[#F4DFBB] transition-colors cursor-pointer"
                  >
                    “{chip.l1}”
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Select Volume */}
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#98897B] mb-3">
                04 · Flacon Volume
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.sizes.slice(0, 2).map((sz, idx) => (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setSizeIdx(idx)}
                    className={`rounded-full px-4 py-2 text-xs transition-all cursor-pointer ${
                      sizeIdx === idx
                        ? 'border border-[#F4DFBB] bg-[#F4DFBB]/10 text-[#F4DFBB]'
                        : 'border border-[#F4DFBB]/15 text-[#98897B] hover:text-[#F4DFBB]'
                    }`}
                  >
                    {sz.label} — {formatIDR(sz.price)}
                  </button>
                ))}
              </div>
            </div>

            {/* Summary & CTA */}
            <div className="pt-4 border-t border-[#F4DFBB]/12 space-y-4">
              <div className="flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1.5 text-[#98897B]">
                  <Sparkles className="w-3.5 h-3.5 text-[#F4843A]" />
                  Hand-engraving in Grasse
                </span>
                <span className="text-[#F4DFBB]">Complimentary</span>
              </div>

              <button
                type="button"
                onClick={handleAddEngraved}
                className="btn-fire w-full inline-flex items-center justify-center gap-2 rounded-full py-4 px-6 text-sm cursor-pointer"
              >
                <span>
                  Add Engraved {product.name} to Bag — {formatIDR(selectedSize.price)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
