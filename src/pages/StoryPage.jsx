import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function StoryPage({ navigate }) {
  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-4">
              Maison Vaelux · Grasse & Paris
            </p>
            <h1 className="font-serif text-6xl sm:text-7xl leading-[0.95] text-[#F4DFBB]">
              About the <br />
              <span className="serif-italic">maison</span>
            </h1>
            <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#98897B]">
              Vaelux was born from a quiet rebellion against disposable fragrance. We believe
              scent is not an accessory, but an <span className="text-[#F4843A]">emotion</span>{' '}
              — made tactile through heavy black glass, raw wood, smoke, and light.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#98897B]">
              Every accord is compounded in small numbered batches in Grasse at Extrait and high
              Eau de Parfum concentrations, macerated for twelve weeks in cool stone cellars
              before being poured by hand.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-sm border border-[#F4DFBB]/12 aspect-[4/4.2] bg-[#110B0A]">
              <img
                src="/images/vaelux-portrait.webp"
                alt="VAELUX Eau de Parfum Craftsmanship"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Three Pillars — Inspired by "The challenge" slide */}
        <section className="mt-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <h2 className="font-serif text-5xl sm:text-6xl text-[#F4DFBB]">
              The <span className="serif-italic">philosophy</span>
            </h2>
            <p className="max-w-sm text-xs sm:text-sm text-[#98897B] leading-relaxed">
              Perfume is the one craft you cannot touch through a screen. Every detail had to
              make scent feel physical — heavy glass, smoke, wood, light.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border border-[#F4DFBB]/15 divide-y md:divide-y-0 md:divide-x divide-[#F4DFBB]/15">
            {[
              {
                num: '01',
                title: 'Make it tactile',
                body: 'Heavy smoked-black flacons with finely ribbed matte caps, designed to feel substantial in the palm before the first spray.',
              },
              {
                num: '02',
                title: 'One bottle, a collection',
                body: 'A single architectural black flacon becomes six distinct worlds through the colour of light, the juice, and rare raw materials.',
              },
              {
                num: '03',
                title: 'A name you carve yourself',
                body: 'Every full-size flacon includes complimentary hand-engraving in three classic letterings — turning scent into a permanent keepsake.',
              },
            ].map((item) => (
              <div key={item.num} className="p-8 sm:p-10 bg-[#0D0A09]">
                <span className="font-serif text-5xl text-[#F4843A]">{item.num}</span>
                <h3 className="mt-6 font-serif text-3xl text-[#F4DFBB]">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#98897B]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom Metadata Bar */}
        <div className="mt-20 pt-10 border-t border-[#F4DFBB]/12 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { label: 'ATELIER', value: 'Grasse, France' },
            { label: 'CONCENTRATION', value: '22% – 28% Extrait' },
            { label: 'COLLECTION', value: 'Six Accords · One Flacon' },
            { label: 'FOUNDED', value: '2026' },
          ].map((meta) => (
            <div key={meta.label}>
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#98897B]">
                {meta.label}
              </p>
              <p className="mt-1.5 text-sm text-[#F4DFBB]">{meta.value}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button
            type="button"
            onClick={() => navigate({ page: 'products' })}
            className="btn-fire inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm cursor-pointer"
          >
            <span>Explore the six accords</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
