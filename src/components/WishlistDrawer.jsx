import React from 'react';
import { X, Heart, Plus } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatIDR } from '../data/i18n';

export default function WishlistDrawer({
  open,
  onClose,
  products = PRODUCTS,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  navigate,
}) {
  if (!open) return null;

  const items = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#F4DFBB]/12 bg-[#0D0A09] p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-5 border-b border-[#F4DFBB]/10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
              Saved Accords
            </p>
            <h3 className="font-serif text-3xl text-[#F4DFBB]">
              Your <span className="serif-italic">Wishlist</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#F4DFBB]/15 p-2 text-[#98897B] hover:text-[#F4DFBB] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-6">
              <Heart className="w-8 h-8 text-[#98897B]/50 mb-4" strokeWidth={1.3} />
              <p className="font-serif text-2xl text-[#F4DFBB]">No fragrances saved yet</p>
              <p className="mt-2 text-xs text-[#98897B]">
                Tap the heart on any Vaelux flacon to keep your preferred accords close.
              </p>
            </div>
          ) : (
            items.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-4 rounded-xl border border-[#F4DFBB]/10 bg-[#140E0C] p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate({ page: 'product', id: product.id });
                  }}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#0A0807] cursor-pointer"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-[10px] tracking-[0.2em] text-[#98897B]">
                        {product.number}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          navigate({ page: 'product', id: product.id });
                        }}
                        className="font-serif text-xl text-[#F4DFBB] hover:text-[#F4843A] transition-colors cursor-pointer"
                      >
                        {product.name}
                      </button>
                    </div>
                    <span className="text-xs font-medium text-[#F4DFBB] whitespace-nowrap">
                      {formatIDR(product.price)}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onAddToBag({
                          product,
                          size: product.sizes[0],
                          quantity: 1,
                        })
                      }
                      className="btn-fire inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] cursor-pointer"
                    >
                      <Plus className="w-3 h-3" /> Add to bag
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product.id)}
                      className="text-[11px] text-[#98897B] hover:text-[#F4DFBB] px-2 py-1 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
