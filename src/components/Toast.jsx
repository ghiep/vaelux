import React from 'react';

export default function Toast({ toast, onViewBag, onDismiss, t }) {
  if (!toast) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md animate-[fadeIn_0.25s_ease-out]">
      <div className="flex items-center gap-3.5 rounded-full border border-[#F4DFBB]/18 bg-[#120D0B]/95 backdrop-blur-xl p-2 pr-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
        <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#F4DFBB]/15 bg-[#0A0807]">
          <img
            src={toast.image}
            alt={toast.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#F4843A]">
            {t?.toast?.added || 'Added to bag'}
          </p>
          <p className="truncate text-xs text-[#F4DFBB]">
            {toast.name} · {toast.size}
            {toast.engraving ? ' · engraved' : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onDismiss();
            onViewBag();
          }}
          className="btn-fire shrink-0 rounded-full px-4 py-2 text-xs cursor-pointer"
        >
          {t?.toast?.viewBag || 'View bag'}
        </button>
      </div>
    </div>
  );
}
