import React, { useState, useRef } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Upload,
  Image as ImageIcon,
  Package,
  ShoppingBag,
  Users,
  LogOut,
  X,
  Check,
  RotateCcw,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import { readImageFileAsDataUrl, DEFAULT_SITE_MEDIA } from '../data/store';
import { formatIDR } from '../data/i18n';

const PRESET_IMAGES = [
  { label: 'VAELUX Portrait', url: '/images/vaelux-portrait.webp' },
  { label: 'VAELUX HD Wide', url: '/images/vaelux-hero-original.jpg?v=hd' },
  { label: 'Bois Rouge', url: '/images/bois-rouge.jpg' },
  { label: 'Ambre Nuit', url: '/images/ambre-nuit.jpg' },
  { label: 'Prune Velours', url: '/images/prune-velours.jpg' },
  { label: 'Encre', url: '/images/encre.jpg' },
  { label: 'Fumée', url: '/images/fumee.jpg' },
  { label: 'Vert Sauvage', url: '/images/vert-sauvage.jpg' },
  { label: 'Collection Lineup', url: '/images/collection-lineup.jpg' },
];

const SCENT_OPTIONS = ['Woody', 'Oriental', 'Gourmand', 'Hesperidic', 'Floral'];
const GENDER_OPTIONS = ['Unisex', 'Women', 'Men', 'Sets'];

function createEmptyProduct(nextNumber) {
  return {
    id: '',
    number: `NO. ${String(nextNumber).padStart(2, '0')}`,
    name: '',
    subtitle: 'Eau de Parfum',
    price: 485000,
    gender: 'Unisex',
    scentTypes: ['Woody'],
    tagline: 'An extraordinary expression of individuality, captured in every drop.',
    shortDescription: '',
    overview: '',
    topNote: 'Bergamot & Pink Pepper',
    heartNote: 'Jasmine & Damask Rose',
    baseNote: 'Amber, Sandalwood & Vanilla',
    image: '/images/vaelux-portrait.webp',
    glowColor: '#F4843A',
    engravable: true,
  };
}

export default function AdminDashboard({
  products,
  siteMedia,
  orders,
  resellers,
  affiliators = [],
  onSaveProduct,
  onDeleteProduct,
  onLoadSampleProducts,
  onClearProducts,
  onUpdateSiteMedia,
  onUpdateOrderStatus,
  onUpdateResellerTier,
  onUpdateAffiliatorRate,
  onApproveAffiliatorPayout,
  onLogout,
  navigate,
}) {
  const [tab, setTab] = useState('products'); // 'products' | 'media' | 'orders' | 'resellers' | 'affiliators'
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(createEmptyProduct(products.length + 1));
  const [uploading, setUploading] = useState(false);
  const [notice, setNotice] = useState('');
  const fileInputRef = useRef(null);

  const showNotice = (msg) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 3200);
  };

  const totalRevenue = orders.reduce((s, o) => s + (o.total || 0), 0);

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.number.toLowerCase().includes(search.toLowerCase()) ||
      p.gender.toLowerCase().includes(search.toLowerCase())
  );

  const openAddModal = () => {
    setEditingId(null);
    setForm(createEmptyProduct(products.length + 1));
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingId(product.id);
    setForm({
      id: product.id,
      number: product.number,
      name: product.name,
      subtitle: product.subtitle || 'Eau de Parfum',
      price: product.price,
      gender: product.gender || 'Unisex',
      scentTypes: product.scentTypes || ['Woody'],
      tagline: product.tagline || '',
      shortDescription: product.shortDescription || '',
      overview: product.overview || '',
      topNote: product.notes?.top?.title || 'Bergamot & Pink Pepper',
      heartNote: product.notes?.heart?.title || 'Jasmine & Rose',
      baseNote: product.notes?.base?.title || 'Amber & Sandalwood',
      image: product.image,
      glowColor: product.glowColor || '#F4843A',
      engravable: product.engravable !== false,
    });
    setModalOpen(true);
  };

  const handleProductImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      setForm((prev) => ({ ...prev, image: dataUrl }));
    } finally {
      setUploading(false);
    }
  };

  const handleQuickImageReplace = async (product, file) => {
    if (!file) return;
    const dataUrl = await readImageFileAsDataUrl(file);
    const updated = {
      ...product,
      image: dataUrl,
      gallery: [dataUrl, ...(product.gallery || []).slice(1)],
    };
    onSaveProduct(updated, true);
    showNotice(`Gambar "${product.name}" berhasil diperbarui.`);
  };

  const handleBannerUpload = async (key, file) => {
    if (!file) return;
    const dataUrl = await readImageFileAsDataUrl(file);
    onUpdateSiteMedia({ ...siteMedia, [key]: dataUrl });
    showNotice('Gambar banner website berhasil diperbarui.');
  };

  const handleSubmitProduct = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const priceNum = Number(form.price) || 185;
    const slug =
      editingId ||
      `${form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const existing = editingId ? products.find((p) => p.id === editingId) : null;

    const productPayload = {
      ...(existing || {}),
      id: slug,
      number: form.number.trim() || `NO. ${String(products.length + 1).padStart(2, '0')}`,
      name: form.name.trim(),
      subtitle: form.subtitle.trim() || 'Eau de Parfum',
      price: priceNum,
      sizes:
        form.gender === 'Sets'
          ? [{ label: '6 × 5 ml / 1.0 oz total', short: '6 × 5 ml', price: priceNum }]
          : [
              { label: '100 ml / 3.4 oz', short: '100 ml', price: priceNum },
              {
                label: '50 ml / 1.7 oz',
                short: '50 ml',
                price: Math.round(priceNum * 0.72),
              },
              {
                label: '30 ml / 1.0 oz',
                short: '30 ml',
                price: Math.round(priceNum * 0.52),
              },
            ],
      gender: form.gender,
      scentTypes: form.scentTypes.length > 0 ? form.scentTypes : ['Woody'],
      rating: existing?.rating || 4.9,
      reviews: existing?.reviews || 12,
      tagline: form.tagline.trim() || 'Captured in every drop.',
      shortDescription:
        form.shortDescription.trim() || `${form.topNote} & ${form.baseNote}.`,
      overview:
        form.overview.trim() ||
        `${form.name} blends ${form.topNote} into a heart of ${form.heartNote}, settling on ${form.baseNote}.`,
      notes: {
        top: {
          title: form.topNote,
          timing: 'First 10 minutes',
          description: `Opening accord featuring ${form.topNote}.`,
        },
        heart: {
          title: form.heartNote,
          timing: '1 to 4 hours',
          description: `Luminous core built around ${form.heartNote}.`,
        },
        base: {
          title: form.baseNote,
          timing: 'Until the morning after',
          description: `Long-lasting trail of ${form.baseNote}.`,
        },
      },
      ingredients:
        existing?.ingredients ||
        'Alcohol Denat., Parfum (Fragrance), Aqua (Water). Hand-poured in Grasse, France.',
      delivery:
        existing?.delivery ||
        'Complimentary express shipping on orders over €150. Includes a 2ml discovery vial.',
      glowColor: form.glowColor || '#F4843A',
      glowSoft: 'rgba(244, 132, 58, 0.35)',
      image: form.image || '/images/vaelux-portrait.webp',
      gallery: [
        form.image || '/images/vaelux-portrait.webp',
        '/images/vaelux-wide-hd.jpg',
        '/images/cap-detail.jpg',
      ],
      featured: existing?.featured || false,
      engravable: form.engravable,
    };

    onSaveProduct(productPayload, Boolean(editingId));
    setModalOpen(false);
    showNotice(
      editingId
        ? `Produk "${productPayload.name}" berhasil diperbarui.`
        : `Produk baru "${productPayload.name}" berhasil ditambahkan ke toko.`
    );
  };

  const toggleScent = (scent) => {
    setForm((prev) => {
      const has = prev.scentTypes.includes(scent);
      return {
        ...prev,
        scentTypes: has
          ? prev.scentTypes.filter((s) => s !== scent)
          : [...prev.scentTypes, scent],
      };
    });
  };

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#F4DFBB]/12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-2">
              VAELUX Maison · Admin Control
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl text-[#F4DFBB]">
              Admin <span className="serif-italic">Dashboard</span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => navigate({ page: 'products' })}
              className="btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Lihat Storefront</span>
            </button>
            <button
              type="button"
              onClick={openAddModal}
              className="btn-fire inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Produk</span>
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

        {/* Live Feedback Banner */}
        {notice && (
          <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#F4843A]/40 bg-[#F4843A]/12 px-5 py-3 text-xs text-[#F4DFBB]">
            <Check className="w-4 h-4 text-[#F4843A]" />
            <span>{notice}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Produk', value: products.length, icon: Package },
            { label: 'Total Pesanan', value: orders.length, icon: ShoppingBag },
            {
              label: 'Reseller & Affiliator',
              value: `${resellers.length} / ${affiliators.length}`,
              icon: Users,
            },
            { label: 'Total Omzet', value: formatIDR(totalRevenue), icon: Sparkles },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5"
              >
                <div className="flex items-center justify-between text-[#98897B]">
                  <span className="text-[10px] uppercase tracking-[0.22em]">
                    {stat.label}
                  </span>
                  <Icon className="w-4 h-4 text-[#F4843A]" />
                </div>
                <p className="mt-3 font-serif text-4xl text-[#F4DFBB]">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#F4DFBB]/12 pb-4">
          {[
            { id: 'products', label: 'Kelola Produk', count: products.length },
            { id: 'media', label: 'Media & Banner' },
            { id: 'orders', label: 'Pesanan Masuk', count: orders.length },
            { id: 'resellers', label: 'Mitra Reseller', count: resellers.length },
            { id: 'affiliators', label: 'Affiliator', count: affiliators.length },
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
              {t.count !== undefined && (
                <span className="ml-1.5 opacity-70">({t.count})</span>
              )}
            </button>
          ))}
        </div>

        {/* ============================================================
            TAB 1: PRODUCT MANAGEMENT (ADD / EDIT / CHANGE IMAGE / DELETE)
        ============================================================ */}
        {tab === 'products' && (
          <div className="mt-8">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-6">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#98897B]" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari nama parfum, nomor, atau kategori..."
                  className="w-full rounded-full border border-[#F4DFBB]/18 bg-[#120D0B] pl-11 pr-4 py-2.5 text-xs text-[#F4DFBB] placeholder:text-[#98897B]/60 focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {products.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      onClearProducts();
                      showNotice('Semua produk berhasil dikosongkan.');
                    }}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-500/30 px-4 py-2 text-xs text-red-300 hover:bg-red-500/10 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Kosongkan Semua</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onLoadSampleProducts();
                    showNotice('Contoh katalog VAELUX berhasil dimuat.');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F4DFBB]/15 px-4 py-2 text-xs text-[#98897B] hover:text-[#F4DFBB] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Muat Contoh Katalog</span>
                </button>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#F4DFBB]/20 bg-[#0F0B09] py-20 px-6 text-center">
                <Package className="w-9 h-9 text-[#F4843A]/70 mx-auto mb-4" />
                <h3 className="font-serif text-4xl text-[#F4DFBB]">
                  {products.length === 0
                    ? 'Belum Ada Produk Parfum'
                    : 'Produk Tidak Ditemukan'}
                </h3>
                <p className="mt-2 text-xs text-[#98897B] max-w-md mx-auto">
                  {products.length === 0
                    ? 'Katalog parfum masih kosong dan siap diisi dengan koleksi VAELUX Anda. Klik tombol di bawah untuk menambahkan parfum pertama.'
                    : 'Coba ubah kata kunci pencarian Anda.'}
                </p>
                {products.length === 0 && (
                  <button
                    type="button"
                    onClick={openAddModal}
                    className="btn-fire mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Tambah Produk Pertama</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09]"
                >
                  <div className="relative aspect-[16/11] bg-[#080605] overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#0A0807]/80 backdrop-blur-sm border border-[#F4DFBB]/15 px-3 py-1 text-[10px] tracking-[0.2em] text-[#F4DFBB]">
                      {product.number}
                    </span>

                    {/* Quick 1-click Change Image overlay button */}
                    <label className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#0A0807]/85 backdrop-blur-md border border-[#F4DFBB]/25 px-3 py-1.5 text-[11px] text-[#F4DFBB] hover:border-[#F4843A] hover:text-[#F4843A] transition-colors cursor-pointer">
                      <Upload className="w-3 h-3" />
                      <span>Ganti Foto</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleQuickImageReplace(product, e.target.files?.[0])
                        }
                      />
                    </label>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl text-[#F4DFBB]">
                          {product.name}
                        </h3>
                        <span className="text-sm font-medium text-[#F4843A] whitespace-nowrap">
                          {formatIDR(product.price)}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#98897B] mt-1">
                        {product.gender} · {(product.scentTypes || []).join(', ')}
                      </p>
                      <p className="mt-2.5 text-xs text-[#98897B] line-clamp-2">
                        {product.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F4DFBB]/10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(product)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#F4DFBB]/20 py-2 text-xs text-[#F4DFBB] hover:bg-[#F4DFBB] hover:text-[#0A0807] transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteProduct(product.id);
                          showNotice(`Produk "${product.name}" telah dihapus.`);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            )}
          </div>
        )}

        {/* ============================================================
            TAB 2: SITE MEDIA & BANNERS MANAGER
        ============================================================ */}
        {tab === 'media' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                key: 'heroImage',
                title: 'Hero Banner Utama',
                desc: 'Gambar pembuka layar penuh di halaman depan.',
              },
              {
                key: 'spotlightImage',
                title: 'Spotlight BOIS ROUGE',
                desc: 'Background gambar pada bagian unggulan BOIS ROUGE.',
              },
              {
                key: 'engraveImage',
                title: 'Foto Botol Engraving',
                desc: 'Foto pratinjau utama di Engraving Atelier & Homepage.',
              },
              {
                key: 'newsletterImage',
                title: 'Banner Newsletter Footer',
                desc: 'Foto botol sisi kanan pada kartu Be The First To Experience.',
              },
            ].map((slot) => (
              <div
                key={slot.key}
                className="overflow-hidden rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09]"
              >
                <div className="aspect-[16/9] bg-[#080605] overflow-hidden relative">
                  <img
                    src={siteMedia[slot.key]}
                    alt={slot.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-2xl text-[#F4DFBB]">{slot.title}</h3>
                  <p className="mt-1 text-xs text-[#98897B]">{slot.desc}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <label className="btn-fire inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Gambar Baru</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleBannerUpload(slot.key, e.target.files?.[0])
                        }
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        onUpdateSiteMedia({
                          ...siteMedia,
                          [slot.key]: DEFAULT_SITE_MEDIA[slot.key],
                        });
                        showNotice(`${slot.title} dikembalikan ke gambar bawaan.`);
                      }}
                      className="btn-ghost rounded-full px-4 py-2 text-xs cursor-pointer"
                    >
                      Reset Default
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ============================================================
            TAB 3: ORDERS MANAGEMENT (CUSTOMER & RESELLER)
        ============================================================ */}
        {tab === 'orders' && (
          <div className="mt-8 space-y-4">
            {orders.length === 0 ? (
              <p className="text-sm text-[#98897B]">Belum ada pesanan masuk.</p>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs text-[#F4DFBB]">
                        {order.id}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-wider ${
                          order.type === 'Reseller'
                            ? 'bg-[#F4843A]/20 text-[#F4843A] border border-[#F4843A]/35'
                            : 'bg-[#F4DFBB]/10 text-[#F4DFBB] border border-[#F4DFBB]/20'
                        }`}
                      >
                        {order.type}
                      </span>
                      <span className="text-xs text-[#98897B]">{order.date}</span>
                    </div>
                    <h4 className="mt-1.5 font-serif text-2xl text-[#F4DFBB]">
                      {order.customerName}
                    </h4>
                    <p className="text-xs text-[#98897B] mt-1">
                      {order.items
                        .map((i) => `${i.name} (${i.size}) ×${i.qty}`)
                        .join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-widest text-[#98897B]">
                        Total
                      </p>
                      <p className="font-serif text-2xl text-[#F4DFBB] whitespace-nowrap">
                        {formatIDR(order.total)}
                      </p>
                    </div>

                    <select
                      value={order.status}
                      onChange={(e) => {
                        onUpdateOrderStatus(order.id, e.target.value);
                        showNotice(`Status pesanan ${order.id} diubah ke ${e.target.value}.`);
                      }}
                      className="rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* ============================================================
            TAB 4: RESELLER PARTNERS MANAGEMENT
        ============================================================ */}
        {tab === 'resellers' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {resellers.map((res) => (
              <div
                key={res.id}
                className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F4843A]">
                      {res.tier} · {res.discount}% OFF
                    </span>
                    <span className="text-[11px] text-emerald-400">● {res.status}</span>
                  </div>
                  <h3 className="mt-4 font-serif text-2xl text-[#F4DFBB]">
                    {res.name}
                  </h3>
                  <p className="text-xs text-[#98897B] mt-1">
                    {res.owner} · {res.city}
                  </p>
                  <p className="text-xs text-[#F4DFBB]/75 mt-2">{res.email}</p>
                  <p className="mt-2 font-mono text-xs text-[#F4843A]">
                    Kode: {res.referralCode}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F4DFBB]/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#98897B]">Ubah Tier:</span>
                  <select
                    value={res.discount}
                    onChange={(e) => {
                      const disc = Number(e.target.value);
                      const tierMap = {
                        15: 'Silver Partner',
                        25: 'Gold Partner',
                        35: 'Platinum Partner',
                      };
                      onUpdateResellerTier(res.id, tierMap[disc], disc);
                      showNotice(`Tier ${res.name} diperbarui ke ${tierMap[disc]}.`);
                    }}
                    className="rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-3 py-1.5 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none cursor-pointer"
                  >
                    <option value={15}>Silver (15%)</option>
                    <option value={25}>Gold (25%)</option>
                    <option value={35}>Platinum (35%)</option>
                  </select>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ============================================================
            TAB 5: AFFILIATOR MANAGEMENT
        ============================================================ */}
        {tab === 'affiliators' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {affiliators.map((aff) => {
              const pendingPayouts = (aff.payouts || []).filter(
                (p) => p.status === 'Pending'
              );
              return (
                <div
                  key={aff.id}
                  className="rounded-xl border border-[#F4DFBB]/12 bg-[#0F0B09] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-[#F4843A]/40 bg-[#F4843A]/10 px-3 py-1 text-[10px] uppercase tracking-wider text-[#F4843A]">
                        Komisi {aff.commissionRate}%
                      </span>
                      <span className="text-[11px] text-emerald-400">● {aff.status}</span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl text-[#F4DFBB]">
                      {aff.name}
                    </h3>
                    <p className="text-xs text-[#98897B] mt-1">
                      {aff.handle} · {aff.platform}
                    </p>
                    <p className="text-xs text-[#F4DFBB]/75 mt-2">{aff.email}</p>
                    <p className="mt-2 font-mono text-xs text-[#F4843A]">
                      Kode: {aff.affiliateCode}
                    </p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-[#98897B]">
                      <span>Klik: {aff.clicks || 0}</span>
                      <span>Konversi: {aff.conversions || 0}</span>
                      <span>Saldo: {formatIDR(aff.balance || 0)}</span>
                    </div>

                    {pendingPayouts.length > 0 && (
                      <div className="mt-4 space-y-2 rounded-lg border border-[#F4843A]/30 bg-[#F4843A]/8 p-3">
                        {pendingPayouts.map((pay) => (
                          <div
                            key={pay.id}
                            className="flex items-center justify-between gap-2 text-xs"
                          >
                            <span className="text-[#F4DFBB]">
                              Cairkan {formatIDR(pay.amount)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onApproveAffiliatorPayout(aff.id, pay.id);
                                showNotice(
                                  `Pencairan ${pay.id} untuk ${aff.name} ditandai Paid.`
                                );
                              }}
                              className="btn-fire rounded-full px-3 py-1 text-[10px] cursor-pointer"
                            >
                              Setujui Paid
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#F4DFBB]/10 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-[#98897B]">Rate Komisi:</span>
                    <select
                      value={aff.commissionRate}
                      onChange={(e) => {
                        const rate = Number(e.target.value);
                        onUpdateAffiliatorRate(aff.id, rate);
                        showNotice(`Komisi ${aff.name} diubah menjadi ${rate}%.`);
                      }}
                      className="rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-3 py-1.5 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none cursor-pointer"
                    >
                      <option value={10}>10%</option>
                      <option value={12}>12%</option>
                      <option value={15}>15%</option>
                      <option value={20}>20%</option>
                    </select>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* ================================================================
          ADD / EDIT PRODUCT MODAL (WITH IMAGE UPLOAD & PRESET SELECTOR)
      ================================================================ */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative my-8 w-full max-w-2xl rounded-2xl border border-[#F4DFBB]/18 bg-[#100B09] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#F4DFBB]/12">
              <h2 className="font-serif text-3xl text-[#F4DFBB]">
                {editingId ? 'Edit Produk' : 'Tambah Produk Baru'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-full border border-[#F4DFBB]/15 p-2 text-[#98897B] hover:text-[#F4DFBB] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitProduct} className="mt-6 space-y-5">
              {/* Image Upload & Live Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center rounded-xl border border-[#F4DFBB]/12 bg-[#0A0807] p-4">
                <div className="sm:col-span-4 aspect-square overflow-hidden rounded-lg border border-[#F4DFBB]/15 bg-[#120D0B]">
                  <img
                    src={form.image}
                    alt="Preview"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#F4843A]">
                    Gambar Produk
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="btn-fire inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>{uploading ? 'Memproses...' : 'Upload dari Perangkat'}</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleProductImageUpload}
                      className="hidden"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      placeholder="Atau tempel URL gambar..."
                      className="w-full rounded-full border border-[#F4DFBB]/18 bg-[#120D0B] px-3.5 py-2 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_IMAGES.slice(0, 6).map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setForm({ ...form, image: preset.url })}
                        className="inline-flex items-center gap-1 rounded-full border border-[#F4DFBB]/14 px-2.5 py-1 text-[10px] text-[#98897B] hover:border-[#F4843A] hover:text-[#F4DFBB] cursor-pointer"
                      >
                        <ImageIcon className="w-2.5 h-2.5" />
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Core Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Nama Parfum *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Oud Velours"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Nomor Seri
                  </label>
                  <input
                    type="text"
                    value={form.number}
                    onChange={(e) => setForm({ ...form, number: e.target.value })}
                    placeholder="NO. 07"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Harga (Rp) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Kategori
                  </label>
                  <select
                    value={form.gender}
                    onChange={(e) => setForm({ ...form, gender: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  >
                    {GENDER_OPTIONS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Konsentrasi
                  </label>
                  <input
                    type="text"
                    value={form.subtitle}
                    onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
                    placeholder="Eau de Parfum"
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              {/* Scent Types */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-2">
                  Keluarga Aroma
                </label>
                <div className="flex flex-wrap gap-2">
                  {SCENT_OPTIONS.map((sc) => {
                    const active = form.scentTypes.includes(sc);
                    return (
                      <button
                        key={sc}
                        type="button"
                        onClick={() => toggleScent(sc)}
                        className={`rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                          active
                            ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                            : 'border border-[#F4DFBB]/20 text-[#98897B] hover:text-[#F4DFBB]'
                        }`}
                      >
                        {sc}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                  Deskripsi Singkat (Kartu Produk)
                </label>
                <input
                  type="text"
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm({ ...form, shortDescription: e.target.value })
                  }
                  placeholder="Smoked oud & warm saffron, poured in Grasse."
                  className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-4 py-2.5 text-sm text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Top Notes
                  </label>
                  <input
                    type="text"
                    value={form.topNote}
                    onChange={(e) => setForm({ ...form, topNote: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-3.5 py-2 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Heart Notes
                  </label>
                  <input
                    type="text"
                    value={form.heartNote}
                    onChange={(e) => setForm({ ...form, heartNote: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-3.5 py-2 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-[0.2em] text-[#98897B] mb-1.5">
                    Base Notes
                  </label>
                  <input
                    type="text"
                    value={form.baseNote}
                    onChange={(e) => setForm({ ...form, baseNote: e.target.value })}
                    className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#0A0807] px-3.5 py-2 text-xs text-[#F4DFBB] focus:border-[#F4843A] focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#F4DFBB]/12 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="btn-ghost rounded-full px-6 py-2.5 text-xs cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="btn-fire rounded-full px-7 py-2.5 text-xs cursor-pointer"
                >
                  {editingId ? 'Simpan Perubahan' : 'Tambahkan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
