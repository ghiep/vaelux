import React, { useState } from 'react';
import {
  Copy,
  Check,
  Store,
  ShoppingBag,
  Sparkles,
  LogOut,
  Plus,
  Minus,
  ArrowRight,
  ExternalLink,
  Share2,
  Percent,
} from 'lucide-react';
import { formatIDR } from '../data/i18n';

export default function ResellerDashboard({
  reseller,
  products,
  orders,
  onSubmitWholesaleOrder,
  onLogout,
  navigate,
}) {
  const [tab, setTab] = useState('catalog'); // 'catalog' | 'orders' | 'marketing'
  const [wsCart, setWsCart] = useState([]);
  const [copiedKey, setCopiedKey] = useState('');
  const [orderNotice, setOrderNotice] = useState('');

  const discount = reseller.discount || 25;
  const myOrders = orders.filter(
    (o) => o.type === 'Reseller' && o.resellerEmail === reseller.email
  );

  const getWholesalePrice = (retailPrice) =>
    Math.round(retailPrice * (1 - discount / 100));

  const handleCopy = (key, text) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const addToWholesaleCart = (product, qty = 5) => {
    const wsPrice = getWholesalePrice(product.price);
    setWsCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) =>
          i.productId === product.id ? { ...i, qty: i.qty + qty } : i
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          image: product.image,
          size: product.sizes?.[0]?.short || '100 ml',
          retailPrice: product.price,
          price: wsPrice,
          qty,
        },
      ];
    });
  };

  const updateWsQty = (productId, delta) => {
    setWsCart((prev) =>
      prev
        .map((i) =>
          i.productId === productId ? { ...i, qty: Math.max(0, i.qty + delta) } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const wsTotal = wsCart.reduce((s, i) => s + i.price * i.qty, 0);
  const wsRetailTotal = wsCart.reduce((s, i) => s + i.retailPrice * i.qty, 0);
  const wsSavings = wsRetailTotal - wsTotal;

  const handleCheckoutWholesale = () => {
    if (wsCart.length === 0) return;
    const newOrder = onSubmitWholesaleOrder({
      reseller,
      items: wsCart.map((i) => ({
        name: i.name,
        size: i.size,
        qty: i.qty,
        price: i.price,
      })),
      total: wsTotal,
    });
    setWsCart([]);
    setOrderNotice(`Pesanan grosir ${newOrder.id} berhasil dikirim ke Atelier VAELUX!`);
    setTab('orders');
    setTimeout(() => setOrderNotice(''), 5000);
  };

  const referralUrl = `https://vaelux.com/?ref=${reseller.referralCode}`;

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#F4DFBB]/12">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-3.5 py-1 text-[10px] uppercase tracking-[0.22em] text-[#F4843A] mb-3">
              <Store className="w-3 h-3" />
              <span>
                {reseller.tier} · Diskon Grosir {discount}%
              </span>
            </div>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#F4DFBB]">
              {reseller.name}
            </h1>
            <p className="mt-1.5 text-xs text-[#98897B]">
              {reseller.owner} · {reseller.city}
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

        {orderNotice && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#F4843A]/40 bg-[#F4843A]/12 px-5 py-3.5 text-xs text-[#F4DFBB]">
            <Check className="w-4 h-4 text-[#F4843A]" />
            <span>{orderNotice}</span>
          </div>
        )}

        {/* Partner KPI Row */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Diskon Mitra</span>
              <Percent className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-4xl text-[#F4DFBB]">{discount}%</p>
          </div>

          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Total Komisi</span>
              <Sparkles className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-3xl text-[#F4DFBB]">
              {formatIDR(reseller.commissionEarned || 0)}
            </p>
          </div>

          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Order Grosir</span>
              <ShoppingBag className="w-4 h-4 text-[#F4843A]" />
            </div>
            <p className="mt-3 font-serif text-4xl text-[#F4DFBB]">{myOrders.length}</p>
          </div>

          <div className="rounded-xl border border-[#F4843A]/25 bg-gradient-to-br from-[#1C100B] to-[#0F0B09] p-5">
            <div className="flex items-center justify-between text-[#98897B]">
              <span className="text-[10px] uppercase tracking-[0.2em]">Kode Referral</span>
              <Share2 className="w-4 h-4 text-[#F4843A]" />
            </div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="font-mono text-sm text-[#F4DFBB] truncate">
                {reseller.referralCode}
              </span>
              <button
                type="button"
                onClick={() => handleCopy('code', reseller.referralCode)}
                className="rounded-full border border-[#F4DFBB]/20 p-1.5 text-[#F4DFBB] hover:border-[#F4843A] cursor-pointer"
                aria-label="Salin kode referral"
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

        {/* Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#F4DFBB]/12 pb-4">
          {[
            { id: 'catalog', label: 'Katalog Harga Grosir' },
            { id: 'orders', label: `Riwayat Order (${myOrders.length})` },
            { id: 'marketing', label: 'Marketing Kit & Referral' },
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

        {/* ============================================================
            TAB 1: WHOLESALE CATALOG + STICKY PO CART
        ============================================================ */}
        {tab === 'catalog' && (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              {products.length === 0 ? (
                <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-12 text-center">
                  <p className="font-serif text-3xl text-[#F4DFBB]">
                    Katalog Grosir Sedang Disiapkan
                  </p>
                  <p className="mt-2 text-xs text-[#98897B] max-w-md mx-auto">
                    Begitu Admin VAELUX menambahkan parfum di Dashboard Admin, seluruh daftar
                    produk dengan diskon grosir {discount}% otomatis muncul di sini.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {products.map((product) => {
                const wsPrice = getWholesalePrice(product.price);
                return (
                  <div
                    key={product.id}
                    className="overflow-hidden rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] flex flex-col"
                  >
                    <div className="relative aspect-[16/11] bg-[#080605] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-[#0A0807]/80 px-3 py-1 text-[10px] tracking-[0.2em] text-[#F4DFBB]">
                        {product.number}
                      </span>
                      <span className="absolute top-3 right-3 rounded-full bg-[#F4843A] px-2.5 py-0.5 text-[10px] font-bold text-[#0A0807]">
                        -{discount}%
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-serif text-2xl text-[#F4DFBB]">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#98897B] mt-1">
                          {product.shortDescription}
                        </p>
                        <div className="mt-4 flex flex-wrap items-baseline gap-2">
                          <span className="text-lg font-medium text-[#F4843A]">
                            {formatIDR(wsPrice)}
                          </span>
                          <span className="text-xs text-[#98897B] line-through">
                            {formatIDR(product.price)}
                          </span>
                          <span className="text-[10px] text-[#98897B]">/ botol</span>
                        </div>
                      </div>

                      <div className="mt-5 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => addToWholesaleCart(product, 5)}
                          className="btn-fire flex-1 rounded-full py-2.5 text-xs cursor-pointer"
                        >
                          +5 pcs ({formatIDR(wsPrice * 5)})
                        </button>
                        <button
                          type="button"
                          onClick={() => addToWholesaleCart(product, 10)}
                          className="btn-ghost rounded-full px-3.5 py-2.5 text-xs cursor-pointer"
                        >
                          +10
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
                </div>
              )}
            </div>

            {/* Right Sticky Wholesale PO Summary */}
            <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-xl border border-[#F4DFBB]/15 bg-gradient-to-b from-[#20110C] to-[#110B09] p-6">
              <h2 className="font-serif text-3xl text-[#F4DFBB]">
                Order <span className="serif-italic">Grosir</span>
              </h2>
              <p className="text-xs text-[#98897B] mt-1">
                Harga otomatis terpotong {discount}% sesuai tier Anda.
              </p>

              {wsCart.length === 0 ? (
                <div className="py-10 text-center text-xs text-[#98897B]">
                  Pilih produk di sebelah kiri untuk mulai membuat Purchase Order grosir.
                </div>
              ) : (
                <>
                  <div className="my-5 divide-y divide-[#F4DFBB]/10 max-h-64 overflow-y-auto">
                    {wsCart.map((item) => (
                      <div
                        key={item.productId}
                        className="py-3 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-serif text-lg text-[#F4DFBB] truncate">
                            {item.name}
                          </p>
                          <p className="text-[11px] text-[#98897B]">
                            {formatIDR(item.price)} × {item.qty} pcs
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateWsQty(item.productId, -1)}
                            className="h-6 w-6 flex items-center justify-center rounded-full border border-[#F4DFBB]/20 text-[#F4DFBB] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-xs">{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateWsQty(item.productId, 1)}
                            className="h-6 w-6 flex items-center justify-center rounded-full border border-[#F4DFBB]/20 text-[#F4DFBB] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#F4DFBB]/12 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between text-[#98897B]">
                      <span>Harga Retail</span>
                      <span className="line-through">{formatIDR(wsRetailTotal)}</span>
                    </div>
                    <div className="flex justify-between text-[#F4843A]">
                      <span>Hemat Mitra ({discount}%)</span>
                      <span>-{formatIDR(wsSavings)}</span>
                    </div>
                    <div className="flex justify-between items-baseline pt-3 border-t border-[#F4DFBB]/15">
                      <span className="text-sm text-[#F4DFBB]">Total PO</span>
                      <span className="font-serif text-2xl text-[#F4DFBB]">
                        {formatIDR(wsTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCheckoutWholesale}
                    className="btn-fire mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 text-xs sm:text-sm cursor-pointer"
                  >
                    <span>Kirim Pesanan Grosir</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </>
              )}
            </aside>
          </div>
        )}

        {/* ============================================================
            TAB 2: MY WHOLESALE ORDERS
        ============================================================ */}
        {tab === 'orders' && (
          <div className="mt-8 space-y-4">
            {myOrders.length === 0 ? (
              <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-12 text-center">
                <p className="font-serif text-3xl text-[#F4DFBB]">
                  Belum ada pesanan grosir
                </p>
                <p className="mt-2 text-xs text-[#98897B]">
                  Mulai pesan stok dari Katalog Harga Grosir untuk melihat statusnya di sini.
                </p>
              </div>
            ) : (
              myOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-[#F4DFBB]">{order.id}</span>
                      <span className="text-xs text-[#98897B]">{order.date}</span>
                    </div>
                    <p className="mt-2 text-xs text-[#F4DFBB]/85">
                      {order.items
                        .map((i) => `${i.name} (${i.size}) ×${i.qty}`)
                        .join(' · ')}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-2xl text-[#F4DFBB]">
                      {formatIDR(order.total)}
                    </span>
                    <span className="rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-3.5 py-1 text-[11px] text-[#F4843A]">
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============================================================
            TAB 3: MARKETING KIT & REFERRAL LINK
        ============================================================ */}
        {tab === 'marketing' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                Tautan Referral Anda
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#F4DFBB]">
                Bagikan & Dapatkan Komisi 10%
              </h3>
              <p className="mt-2 text-xs text-[#98897B] leading-relaxed">
                Setiap pembelian pelanggan melalui tautan di bawah ini otomatis memberikan
                komisi 10% ke saldo mitra Anda.
              </p>
              <div className="mt-5 flex items-center gap-2 rounded-full border border-[#F4DFBB]/18 bg-[#0A0807] pl-4 pr-2 py-2">
                <span className="flex-1 truncate font-mono text-xs text-[#F4DFBB]">
                  {referralUrl}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy('url', referralUrl)}
                  className="btn-fire inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs cursor-pointer"
                >
                  {copiedKey === 'url' ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" /> Salin
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-6">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4843A]">
                Copywriting Siap Pakai
              </p>
              <h3 className="mt-2 font-serif text-3xl text-[#F4DFBB]">
                Caption WhatsApp & Instagram
              </h3>
              <p className="mt-3 rounded-xl border border-[#F4DFBB]/10 bg-[#0A0807] p-4 text-xs text-[#F4DFBB]/85 leading-relaxed">
                “Glorify Fragrance in You ✨ Temukan koleksi Eau de Parfum mewah dari VAELUX —
                aroma hangat kayu cendana & vanilla asap yang tahan hingga esok pagi, gratis
                ukiran nama di botol. Pesan melalui kode mitra {reseller.referralCode}!”
              </p>
              <button
                type="button"
                onClick={() =>
                  handleCopy(
                    'caption',
                    `Glorify Fragrance in You ✨ Temukan koleksi Eau de Parfum mewah dari VAELUX — aroma hangat kayu cendana & vanilla asap yang tahan hingga esok pagi, gratis ukiran nama di botol. Pesan melalui kode mitra ${reseller.referralCode}! ${referralUrl}`
                  )
                }
                className="btn-ghost mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs cursor-pointer"
              >
                {copiedKey === 'caption' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F4843A]" /> Caption Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> Salin Caption Promosi
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
