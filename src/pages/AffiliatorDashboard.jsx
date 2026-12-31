import React, { useState } from 'react';
import {
  Copy,
  Check,
  Sparkles,
  LogOut,
  ExternalLink,
  Share2,
  MousePointerClick,
  TrendingUp,
  Wallet,
  Link2,
  ArrowUpRight,
  Package,
} from 'lucide-react';
import { formatIDR } from '../data/i18n';

export default function AffiliatorDashboard({
  affiliator,
  products,
  onRequestPayout,
  onLogout,
  navigate,
}) {
  const [tab, setTab] = useState('links'); // 'links' | 'payouts' | 'kit'
  const [copiedKey, setCopiedKey] = useState('');
  const [payoutMethod, setPayoutMethod] = useState('BCA / Bank Transfer');
  const [payoutAccount, setPayoutAccount] = useState('');
  const [payoutNotice, setPayoutNotice] = useState('');

  const baseUrl =
    typeof window !== 'undefined' && window.location.origin.startsWith('http')
      ? window.location.origin
      : 'https://vaelux-eta.vercel.app';

  const mainAffiliateLink = `${baseUrl}/?aff=${affiliator.affiliateCode}`;
  const conversionRate =
    affiliator.clicks > 0
      ? ((affiliator.conversions / affiliator.clicks) * 100).toFixed(1)
      : '0.0';

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const handleSubmitPayout = (e) => {
    e.preventDefault();
    if (!affiliator.balance || affiliator.balance <= 0) return;
    const methodText = payoutAccount.trim()
      ? `${payoutMethod} · ${payoutAccount.trim()}`
      : payoutMethod;
    onRequestPayout(affiliator.id, affiliator.balance, methodText);
    setPayoutAccount('');
    setPayoutNotice('Permintaan pencairan komisi berhasil dikirim ke Admin VAELUX.');
    setTimeout(() => setPayoutNotice(''), 4000);
  };

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#F4DFBB]/12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#F4843A] mb-3">
              <Sparkles className="w-3 h-3" />
              <span>Official Affiliator · Komisi {affiliator.commissionRate}%</span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#F4DFBB]">
              {affiliator.name}
            </h1>
            <p className="mt-1.5 text-xs text-[#98897B]">
              {affiliator.handle} · {affiliator.platform}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'home' })}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-200 hover:bg-red-500/20 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {payoutNotice && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#F4843A]/40 bg-[#F4843A]/12 px-5 py-3.5 text-xs text-[#F4DFBB]">
            <Check className="w-4 h-4 text-[#F4843A]" />
            <span>{payoutNotice}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Total Klik</span>
              <MousePointerClick className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-4xl text-[#F4DFBB]">
              {(affiliator.clicks || 0).toLocaleString()}
            </p>
          </div>

          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Konversi</span>
              <TrendingUp className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-4xl text-[#F4DFBB]">
              {affiliator.conversions || 0}{' '}
              <span className="text-xs font-sans text-[#98897B]">({conversionRate}%)</span>
            </p>
          </div>

          <div className="rounded-xl border border-[#F4843A]/30 bg-gradient-to-br from-[#1E100B] to-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Saldo Siap Cair</span>
              <Wallet className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-3xl text-[#F4DFBB]">
              {formatIDR(affiliator.balance || 0)}
            </p>
          </div>

          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Kode Affiliator</span>
              <Share2 className="w-4 h-4 text-[#F4843A]" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="font-mono text-sm text-[#F4DFBB] truncate">
                {affiliator.affiliateCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopy('code', affiliator.affiliateCode)}
                className="rounded-full border border-[#F4DFBB]/20 p-1.5 text-[#F4DFBB] hover:border-[#F4843A] cursor-pointer"
                aria-label="Salin kode affiliator"
              >
                {copiedKey === 'code' ? (
                  <Check className="w-3.5 h-3.5 text-[#F4843A]" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Main Share Link Bar */}
        <div className="mt-6 rounded-xl border border-[#F4DFBB]/14 bg-[#110C0A] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
              Tautan Affiliate Utama Anda (Komisi {affiliator.commissionRate}% per penjualan)
            </p>
            <p className="mt-1 truncate font-mono text-xs sm:text-sm text-[#F4DFBB]">
              {mainAffiliateLink}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy('main', mainAffiliateLink)}
            className="btn-fire shrink-0 inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs cursor-pointer"
          >
            {copiedKey === 'main' ? (
              <>
                <Check className="w-3.5 h-3.5" /> Link Tersalin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Salin Link Affiliate
              </>
            )}
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#F4DFBB]/12 pb-4">
          {[
            { id: 'links', label: `Link Produk (${products.length})` },
            { id: 'payouts', label: 'Pencairan Komisi' },
            { id: 'kit', label: 'Konten & Script Promosi' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full px-5 py-2 text-xs transition-all cursor-pointer ${
                tab === t.id
                  ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                  : 'border border-[#F4DFBB]/15 text-[#98897B] hover:text-[#F4DFBB]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: PRODUCT AFFILIATE LINKS */}
        {tab === 'links' && (
          <div className="mt-8">
            {products.length === 0 ? (
              <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-12 text-center">
                <Package className="w-8 h-8 text-[#98897B]/50 mx-auto mb-3" />
                <p className="font-serif text-3xl text-[#F4DFBB]">
                  Katalog Produk Sedang Disiapkan
                </p>
                <p className="mt-2 text-xs text-[#98897B] max-w-md mx-auto">
                  Begitu Admin VAELUX menambahkan parfum di Dashboard Admin, tautan affiliate
                  khusus per produk dan estimasi komisi per botol otomatis muncul di sini.
                  Sementara itu, Anda sudah bisa membagikan Tautan Affiliate Utama di atas.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {products.map((product) => {
                  const estCommission = Math.round(
                    (product.price * (affiliator.commissionRate || 12)) / 100
                  );
                  const productUrl = `${baseUrl}/?product=${product.id}&aff=${affiliator.affiliateCode}`;
                  return (
                    <div
                      key={product.id}
                      className="overflow-hidden rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] flex flex-col"
                    >
                      <div className="relative aspect-[16/10] bg-[#080605] overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                        <span className="absolute top-3 right-3 rounded-full bg-[#F4843A] px-2.5 py-0.5 text-[10px] font-bold text-[#0A0807]">
                          Komisi {formatIDR(estCommission)}/botol
                        </span>
                      </div>
                      <div className="p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="font-serif text-2xl text-[#F4DFBB]">
                              {product.name}
                            </h3>
                            <span className="text-xs text-[#98897B] whitespace-nowrap">
                              {formatIDR(product.price)}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs text-[#98897B] line-clamp-2">
                            {product.shortDescription}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(product.id, productUrl)}
                          className="btn-ghost mt-5 w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs cursor-pointer"
                        >
                          {copiedKey === product.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#F4843A]" /> Link Tersalin
                            </>
                          ) : (
                            <>
                              <Link2 className="w-3.5 h-3.5" /> Salin Link Produk
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PAYOUTS & WITHDRAW */}
        {tab === 'payouts' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmitPayout}
              className="lg:col-span-5 rounded-xl border border-[#F4DFBB]/14 bg-[#0F0B09] p-6 space-y-4"
            >
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                Ajukan Pencairan
              </p>
              <h3 className="font-serif text-3xl text-[#F4DFBB]">
                Saldo Tersedia: {formatIDR(affiliator.balance || 0)}
              </h3>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Metode Pencairan
                </label>
                <select
                  value={payoutMethod}
                  onChange={(e) => setPayoutMethod(e.target.value)}
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                >
                  <option>BCA / Bank Transfer</option>
                  <option>Mandiri / Bank Transfer</option>
                  <option>GoPay / OVO / DANA</option>
                  <option>PayPal / Wise</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Nomor Rekening / E-Wallet
                </label>
                <input
                  type="text"
                  required
                  value={payoutAccount}
                  onChange={(e) => setPayoutAccount(e.target.value)}
                  placeholder="Contoh: 1234567890 a.n. Alya"
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!affiliator.balance || affiliator.balance <= 0}
                className="btn-fire w-full inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Cairkan {formatIDR(affiliator.balance || 0)}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </form>

            <div className="lg:col-span-7 space-y-3">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#98897B] mb-2">
                Riwayat Pencairan Komisi
              </p>
              {(affiliator.payouts || []).length === 0 ? (
                <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-8 text-center text-xs text-[#98897B]">
                  Belum ada riwayat pencairan komisi.
                </div>
              ) : (
                (affiliator.payouts || []).map((pay) => (
                  <div
                    key={pay.id}
                    className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-4 flex items-center justify-between gap-4"
                  >
                    <div>
                      <p className="font-mono text-xs text-[#F4DFBB]">{pay.id}</p>
                      <p className="text-xs text-[#98897B] mt-0.5">
                        {pay.method} · {pay.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-serif text-2xl text-[#F4DFBB]">
                        {formatIDR(pay.amount)}
                      </span>
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-wider ${
                          pay.status === 'Paid'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                            : 'bg-[#F4843A]/15 text-[#F4843A] border border-[#F4843A]/35'
                        }`}
                      >
                        {pay.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PROMO SCRIPTS */}
        {tab === 'kit' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                id: 'tiktok',
                title: 'Hook Video TikTok / Reels',
                text: `“Parfum yang bikin orang nanya ‘kamu pakai apa?’ bahkan 8 jam kemudian ✨ VAELUX Eau de Parfum — bisa ukir nama langsung di botolnya! Cek link di bio atau pakai kode ${affiliator.affiliateCode}: ${mainAffiliateLink}”`,
              },
              {
                id: 'story',
                title: 'Instagram Story & Broadcast WA',
                text: `Glorify Fragrance in You ✨ Koleksi parfum mewah VAELUX sekarang sudah bisa dipesan online + gratis hand-engraving nama di botol kaca. Klik di sini: ${mainAffiliateLink}`,
              },
            ].map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-6"
              >
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                  Affiliate Script
                </p>
                <h3 className="mt-2 font-serif text-2xl text-[#F4DFBB]">
                  {item.title}
                </h3>
                <p className="mt-3 rounded-xl border border-[#F4DFBB]/10 bg-[#0A0807] p-4 text-xs text-[#F4DFBB]/85 leading-relaxed">
                  {item.text}
                </p>
                <button
                  type="button"
                  onClick={() => handleCopy(item.id, item.text)}
                  className="btn-ghost mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs cursor-pointer"
                >
                  {copiedKey === item.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#F4843A]" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin Script
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
