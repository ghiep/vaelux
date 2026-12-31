import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export default function CircularBadge({
  text = 'ENGRAVE YOUR STORY · ENGRAVE YOUR STORY · ',
  onClick,
  diagonal = false,
  size = 96,
  className = '',
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ width: size, height: size }}
      className={`group relative inline-flex items-center justify-center rounded-full border border-[#F4DFBB]/20 bg-[#0A0807]/70 backdrop-blur-sm transition-transform duration-300 hover:scale-105 cursor-pointer ${className}`}
      aria-label={text}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full animate-spin-slow p-1"
      >
        <defs>
          <path
            id="circleTextPath"
            d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
          />
        </defs>
        <text
          fill="#F4DFBB"
          fillOpacity="0.72"
          fontSize="7.3"
          letterSpacing="2.2"
          className="font-sans uppercase"
        >
          <textPath href="#circleTextPath" startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <span className="absolute flex h-10 w-10 items-center justify-center rounded-full btn-fire shadow-[0_0_24px_rgba(244,132,58,0.45)] transition-transform duration-300 group-hover:scale-110">
        {diagonal ? (
          <ArrowUpRight className="h-4 w-4 text-[#160904]" strokeWidth={2.2} />
        ) : (
          <ArrowRight className="h-4 w-4 text-[#160904]" strokeWidth={2.2} />
        )}
      </span>
    </button>
  );
}
