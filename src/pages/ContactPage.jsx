import React, { useState } from 'react';
import { ArrowRight, Check, MapPin, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: 'Private Fragrance Consultation',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-3">
            Client Concierge
          </p>
          <h1 className="font-serif text-5xl sm:text-7xl leading-[0.98] text-[#F4DFBB]">
            Speak with our <span className="serif-italic">atelier</span>
          </h1>
          <p className="mt-4 text-sm text-[#98897B] leading-relaxed">
            For bespoke engraving requests, private olfactory appointments in Paris, or
            assistance with your order, our concierge responds within 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Flagship Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0E0A09] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F4843A] mt-1 shrink-0" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F4DFBB]">Paris Flagship</h3>
                  <p className="mt-1 text-xs text-[#98897B] leading-relaxed">
                    18 Rue Saint-Honoré, 75001 Paris, France
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-[#F4DFBB]/10 flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#F4843A] mt-0.5 shrink-0" />
                <p className="text-xs text-[#98897B]">
                  Tuesday – Saturday · 11:00 – 19:30 CET
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0E0A09] p-6">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#F4843A] mt-1 shrink-0" />
                <div>
                  <h3 className="font-serif text-2xl text-[#F4DFBB]">Grasse Atelier</h3>
                  <p className="mt-1 text-xs text-[#98897B] leading-relaxed">
                    42 Chemin des Parfumeurs, 06130 Grasse, France
                  </p>
                </div>
              </div>
              <div className="mt-5 pt-5 border-t border-[#F4DFBB]/10 flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#F4843A] mt-0.5 shrink-0" />
                <p className="text-xs text-[#F4DFBB]">concierge@vaelux.com</p>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 rounded-2xl border border-[#F4DFBB]/12 bg-[#0E0A09] p-7 sm:p-10">
            {submitted ? (
              <div className="py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full btn-fire mb-5">
                  <Check className="w-6 h-6 text-[#160904]" />
                </div>
                <h2 className="font-serif text-4xl text-[#F4DFBB]">
                  Message <span className="serif-italic">received</span>
                </h2>
                <p className="mt-3 text-sm text-[#98897B] max-w-md mx-auto">
                  Thank you, {form.name || 'guest'}. A Vaelux fragrance specialist will reply to{' '}
                  <span className="text-[#F4DFBB]">{form.email}</span> shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      subject: 'Private Fragrance Consultation',
                      message: '',
                    });
                  }}
                  className="btn-ghost mt-7 rounded-full px-6 py-2.5 text-xs cursor-pointer"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Elena Laurent"
                      className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="elena@domain.com"
                      className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Subject
                  </label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  >
                    <option>Private Fragrance Consultation</option>
                    <option>Bespoke Bottle Engraving</option>
                    <option>Order & Delivery Assistance</option>
                    <option>Press & Partnerships</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what scent memory or occasion you are looking for..."
                    className="w-full rounded-2xl border border-[#F4DFBB]/20 bg-[#0A0807] px-5 py-3.5 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/50 focus:border-[#F4843A] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-fire inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm cursor-pointer"
                >
                  <span>Send inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
