import React, { useState, useEffect } from 'react';
import {
  Heart,
  Plus,
  Minus,
  ArrowRight,
  ZoomIn,
  X,
  Star,
  Check,
  Sparkles,
  Truck,
  Gift,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatIDR } from '../data/i18n';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage({
  products = PRODUCTS,
  productId,
  navigate,
  wishlist,
  onToggleWishlist,
  onAddToBag,
}) {
  const product = products.find((p) => p.id === productId) || products[0] || PRODUCTS[0];

  const [activeImage, setActiveImage] = useState(product.gallery[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('overview');
  const [enableEngraving, setEnableEngraving] = useState(false);
  const [engravingText, setEngravingText] = useState('');
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    setActiveImage(product.gallery[0]);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setOpenAccordion('overview');
    setEnableEngraving(false);
    setEngravingText('');
  }, [product.id]);

  const isWishlisted = wishlist.includes(product.id);
  const related = products.filter((p) => p.id !== product.id && p.id !== 'discovery-set').slice(0, 3);

  const handleAdd = () => {
    onAddToBag({
      product,
      size: selectedSize,
      quantity,
      engraving:
        product.engravable && enableEngraving && engravingText.trim()
          ? { line1: engravingText.trim(), line2: '', style: 'Serif italic' }
          : null,
    });
  };

  const accordions = [
    { id: 'overview', title: 'Overview', content: product.overview },
    {
      id: 'notes',
      title: 'Notes',
      content: `Top: ${product.notes.top.title}. Heart: ${product.notes.heart.title}. Base: ${product.notes.base.title}.`,
    },
    { id: 'ingredients', title: 'Ingredients', content: product.ingredients },
    { id: 'delivery', title: 'Details & Delivery', content: product.delivery },
  ];

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#98897B] mb-8">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#F4DFBB] cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className="hover:text-[#F4DFBB] cursor-pointer"
          >
            Products
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => navigate({ page: 'products', filter: product.gender })}
            className="hover:text-[#F4DFBB] cursor-pointer"
          >
            {product.gender}
          </button>
          <span>/</span>
          <span className="text-[#F4DFBB]">{product.name}</span>
        </div>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#0D0908] aspect-square">
              <div
                className="pointer-events-none absolute inset-0 opacity-60"
                style={{
                  background: `radial-gradient(circle at 50% 60%, ${product.glowSoft} 0%, transparent 72%)`,
                }}
              />
              <img
                src={activeImage}
                alt={product.name}
                className="relative z-10 h-full w-full object-cover transition-all duration-500"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#F4DFBB]/20 bg-[#0A0807]/75 backdrop-blur-md px-3.5 py-1.5 text-[11px] text-[#F4DFBB] hover:border-[#F4843A] transition-colors cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </button>
            </div>

            {/* 4-Thumbnail Strip */}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(img)}
                  className={`overflow-hidden rounded-sm border aspect-square cursor-pointer transition-all ${
                    activeImage === img
                      ? 'border-[#F4843A] opacity-100'
                      : 'border-[#F4DFBB]/12 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info & Decisions */}
          <div className="lg:col-span-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#98897B]">
                VAELUX {product.number} · {product.subtitle}
              </p>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F4DFBB]/20 hover:border-[#F4843A] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${
                    isWishlisted ? 'fill-[#F4843A] text-[#F4843A]' : 'text-[#F4DFBB]'
                  }`}
                />
              </button>
            </div>

            <h1 className="mt-2 font-serif text-5xl sm:text-6xl text-[#F4DFBB]">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-3 flex items-center gap-2.5 pb-6 border-b border-[#F4DFBB]/12">
              <div className="flex items-center gap-0.5 text-[#F4843A]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#F4843A]" />
                ))}
              </div>
              <span className="text-xs text-[#98897B]">
                {product.rating.toFixed(1)} ({product.reviews} REVIEWS)
              </span>
            </div>

            {/* Price */}
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-3xl font-medium text-[#F4DFBB]">
                {formatIDR(selectedSize.price)}
              </span>
              <span className="text-xs text-[#98897B]">PPN included</span>
            </div>

            {/* Size Radio Pills */}
            <div className="mt-5 flex flex-wrap gap-3">
              {product.sizes.map((sz) => {
                const active = selectedSize.label === sz.label;
                return (
                  <button
                    key={sz.label}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs transition-all cursor-pointer ${
                      active
                        ? 'border border-[#F4DFBB] bg-[#F4DFBB]/10 text-[#F4DFBB]'
                        : 'border border-[#F4DFBB]/15 text-[#98897B] hover:border-[#F4DFBB]/40 hover:text-[#F4DFBB]'
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full border flex items-center justify-center ${
                        active ? 'border-[#F4DFBB]' : 'border-[#98897B]'
                      }`}
                    >
                      {active && <span className="h-1.5 w-1.5 rounded-full bg-[#F4DFBB]" />}
                    </span>
                    <span>{sz.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Tagline */}
            <p className="mt-6 font-serif italic text-xl text-[#F6C59F]">
              {product.tagline}
            </p>

            {/* Accordions */}
            <div className="mt-6 divide-y divide-[#F4DFBB]/12 border-y border-[#F4DFBB]/12">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                      className="flex w-full items-center justify-between text-left text-xs uppercase tracking-[0.2em] text-[#F4DFBB] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <span className="text-[#98897B]">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm leading-relaxed text-[#98897B]">
                        {acc.content}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Complimentary Inline Engraving Box */}
            {product.engravable && (
              <div className="mt-6 rounded-xl border border-[#F4DFBB]/15 bg-[#120D0B] p-4">
                <label className="flex items-center justify-between gap-3 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={enableEngraving}
                      onChange={(e) => setEnableEngraving(e.target.checked)}
                      className="h-4 w-4 accent-[#F4843A] rounded cursor-pointer"
                    />
                    <span className="text-xs text-[#F4DFBB]">
                      Add a complimentary engraving —{' '}
                      <span className="text-[#98897B]">up to 18 characters</span>
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ page: 'engrave', initialProduct: product.id })
                    }
                    className="text-[11px] text-[#F4843A] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Live studio →
                  </button>
                </label>

                {enableEngraving && (
                  <div className="mt-3.5 relative">
                    <input
                      type="text"
                      maxLength={18}
                      value={engravingText}
                      onChange={(e) => setEngravingText(e.target.value)}
                      placeholder="Your custom engraving..."
                      className="w-full rounded-full border border-[#F4843A]/50 bg-[#0A0807] pl-4 pr-14 py-2.5 font-serif italic text-base text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-[#98897B]">
                      {engravingText.length}/18
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Quantity Stepper + Add to Bag CTA */}
            <div className="mt-6 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] px-2 py-2">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#F4DFBB] hover:bg-[#F4DFBB]/10 cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm text-[#F4DFBB]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-8 w-8 items-center justify-center rounded-full text-[#F4DFBB] hover:bg-[#F4DFBB]/10 cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-fire flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-sm cursor-pointer"
              >
                <span>
                  Add to bag — {formatIDR(selectedSize.price * quantity)}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Trust Row */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-[#98897B]">
              <div className="flex items-center gap-2">
                <Truck className="w-3.5 h-3.5 text-[#F4843A] shrink-0" />
                <span>Free delivery over Rp 500.000</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-3.5 h-3.5 text-[#F4843A] shrink-0" />
                <span>2ml sample with every order</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#F4843A] shrink-0" />
                <span>Free hand-engraving</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            "HOW IT UNFOLDS" — 3-Stage Olfactory Timeline
        ============================================================ */}
        <section className="mt-28 pt-20 border-t border-[#F4DFBB]/10">
          <div className="text-center mb-14">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-2">
              Olfactory Architecture
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl text-[#F4DFBB]">
              How it <span className="serif-italic">unfolds</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: '01 · TOP', data: product.notes.top, img: product.gallery[0] },
              { step: '02 · HEART', data: product.notes.heart, img: product.gallery[1] || product.gallery[0] },
              { step: '03 · BASE', data: product.notes.base, img: product.gallery[2] || product.gallery[0] },
            ].map((stage) => (
              <div
                key={stage.step}
                className="overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#0D0A09] flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#080605]">
                  <img
                    src={stage.img}
                    alt={stage.data.title}
                    className="h-full w-full object-cover opacity-85"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.22em]">
                      <span className="text-[#F4843A]">{stage.step}</span>
                      <span className="text-[#98897B]">{stage.data.timing}</span>
                    </div>
                    <h3 className="mt-3 font-serif text-3xl text-[#F4DFBB]">
                      {stage.data.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#98897B]">
                      {stage.data.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Related Fragrances */}
        <section className="mt-24 pt-16 border-t border-[#F4DFBB]/10">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-4xl text-[#F4DFBB]">
              You may also <span className="serif-italic">remember</span>
            </h2>
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="text-xs uppercase tracking-[0.2em] text-[#98897B] hover:text-[#F4843A] cursor-pointer"
            >
              View all →
            </button>
          </div>
          <div className="product-grid grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                isWishlisted={wishlist.includes(p.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
                onOpenProduct={(id) => navigate({ page: 'product', id })}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Zoom Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-6"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-6 right-6 rounded-full border border-[#F4DFBB]/25 p-2.5 text-[#F4DFBB] hover:border-[#F4843A] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={activeImage}
            alt={product.name}
            className="max-h-[85vh] max-w-[90vw] rounded-sm object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
