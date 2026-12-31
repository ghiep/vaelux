import React from 'react';
import { Heart, Plus } from 'lucide-react';
import { formatIDR } from '../data/i18n';

export default function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onOpenProduct,
}) {
  return (
    <article
      className="product-card group relative flex flex-col overflow-hidden rounded-sm border border-[#F4DFBB]/12 bg-[#0D0A09] hover:border-[#F4DFBB]/35"
      style={{
        boxShadow: '0 0 0 0 transparent',
      }}
    >
      {/* Top Image Frame */}
      <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#080605]">
        {/* Ambient Hover Glow matching the bottle's juice color */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 62%, ${product.glowSoft} 0%, transparent 68%)`,
          }}
        />

        {/* Top Bar: Number + Wishlist */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <span className="text-[11px] tracking-[0.22em] text-[#98897B] group-hover:text-[#F4DFBB] transition-colors">
            {product.number}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(product.id);
            }}
            aria-label={`Toggle ${product.name} wishlist`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0A0807]/50 backdrop-blur-sm text-[#F4DFBB]/75 hover:text-[#F4843A] transition-colors cursor-pointer"
          >
            <Heart
              className={`h-4 w-4 transition-all ${
                isWishlisted
                  ? 'fill-[#F4843A] text-[#F4843A] scale-110'
                  : 'text-[#F4DFBB]/75'
              }`}
              strokeWidth={1.7}
            />
          </button>
        </div>

        {/* Bottle Image */}
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>

        {/* Quick Add Button (reveals smoothly on hover, always visible on touch) */}
        <div className="absolute inset-x-4 bottom-4 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onAddToBag({
                product,
                size: product.sizes[0],
                quantity: 1,
              });
            }}
            className="btn-fire flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs tracking-wide cursor-pointer shadow-lg"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
            <span>Add to bag</span>
          </button>
        </div>
      </div>

      {/* Card Footer */}
      <button
        type="button"
        onClick={() => onOpenProduct(product.id)}
        className="flex flex-1 flex-col justify-between p-5 text-left cursor-pointer"
      >
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="font-serif text-[26px] leading-tight text-[#F4DFBB] group-hover:text-[#F6C59F] transition-colors">
              {product.name}
            </h3>
            <span className="text-sm font-medium text-[#F4DFBB] whitespace-nowrap">
              {formatIDR(product.price)}
            </span>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-[#98897B]">
            {product.shortDescription}
          </p>
        </div>
      </button>
    </article>
  );
}
