import React, { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

const CATEGORY_TABS = ['All Perfumes', 'Women', 'Men', 'Unisex', 'Sets'];
const SCENT_PILLS = ['Gourmand', 'Woody', 'Oriental', 'Hesperidic', 'Floral'];

export default function ProductsPage({
  products = PRODUCTS,
  initialFilter = 'All Perfumes',
  initialScent = null,
  navigate,
  wishlist,
  onToggleWishlist,
  onAddToBag,
  t,
}) {
  const [category, setCategory] = useState(initialFilter || 'All Perfumes');
  const [scent, setScent] = useState(initialScent || null);
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    setCategory(initialFilter || 'All Perfumes');
    setScent(initialScent || null);
  }, [initialFilter, initialScent]);

  const counts = useMemo(() => {
    const map = { 'All Perfumes': products.length };
    for (const tab of CATEGORY_TABS.slice(1)) {
      map[tab] = products.filter((p) => p.gender === tab).length;
    }
    return map;
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (category !== 'All Perfumes') {
      list = list.filter((p) => p.gender === category);
    }

    if (scent) {
      list = list.filter((p) => p.scentTypes.includes(scent));
    }

    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.overview.toLowerCase().includes(q) ||
          p.scentTypes.some((s) => s.toLowerCase().includes(q)) ||
          p.notes.top.title.toLowerCase().includes(q) ||
          p.notes.heart.title.toLowerCase().includes(q) ||
          p.notes.base.title.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);

    return list;
  }, [products, category, scent, query, sortBy]);

  return (
    <div className="min-h-screen bg-[#0A0807] pt-28 pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 text-xs text-[#98897B] mb-4">
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="hover:text-[#F4DFBB] transition-colors cursor-pointer"
          >
            {t?.products?.breadcrumbHome || 'Home'}
          </button>
          <span>/</span>
          <span className="text-[#F4DFBB]">{t?.products?.breadcrumbProducts || 'Products'}</span>
        </div>

        {/* Heading */}
        <h1 className="text-center font-serif text-5xl sm:text-6xl lg:text-7xl text-[#F4DFBB]">
          {t?.products?.heading1 || 'Our'}{' '}
          <span className="serif-italic">{t?.products?.heading2 || 'Products'}</span>
        </h1>

        {/* Pill Search Bar */}
        <div className="mx-auto mt-8 max-w-lg relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t?.products?.searchPlaceholder || 'Search a name, a note, a mood...'}
            className="w-full rounded-full border border-[#F4DFBB]/20 bg-[#120D0B] pl-6 pr-12 py-3.5 text-sm text-[#F4DFBB] placeholder:text-[#98897B]/75 focus:border-[#F4843A] focus:outline-none transition-colors"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#98897B] hover:text-[#F4DFBB] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <Search className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#98897B]" />
          )}
        </div>

        {/* Filter Bar: Category Tabs + Scent Family Pills + Sort */}
        <div className="mt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-[#F4DFBB]/10 pb-5">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-6">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCategory(tab)}
                  className={`relative pb-2 text-xs sm:text-sm transition-colors cursor-pointer ${
                    active
                      ? 'text-[#F4DFBB] border-b-2 border-[#F4DFBB]'
                      : 'text-[#98897B] hover:text-[#F4DFBB]'
                  }`}
                >
                  {tab}
                  <sup className="ml-1 text-[10px] text-[#98897B]">
                    {counts[tab]}
                  </sup>
                </button>
              );
            })}
          </div>

          {/* Scent Pills + Sort */}
          <div className="flex flex-wrap items-center gap-2">
            {SCENT_PILLS.map((pill) => {
              const active = scent === pill;
              return (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setScent(active ? null : pill)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-all cursor-pointer ${
                    active
                      ? 'bg-[#F4DFBB] text-[#0A0807] font-medium'
                      : 'border border-[#F4DFBB]/18 text-[#98897B] hover:border-[#F4DFBB]/45 hover:text-[#F4DFBB]'
                  }`}
                >
                  {pill}
                </button>
              );
            })}

            <div className="ml-auto lg:ml-3 flex items-center gap-2 text-xs text-[#98897B]">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-[#0A0807] text-[#F4DFBB] border border-[#F4DFBB]/18 rounded-full px-3 py-1.5 text-xs focus:border-[#F4843A] focus:outline-none cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Result Count & Active Filter Reset */}
        <div className="mt-5 mb-8 flex items-center justify-between text-xs text-[#98897B]">
          <span>
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'fragrance' : 'fragrances'}
          </span>
          {(scent || category !== 'All Perfumes' || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory('All Perfumes');
                setScent(null);
                setQuery('');
              }}
              className="text-[#F4843A] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Product Grid with Focus Blur Effect */}
        {products.length === 0 ? (
          <div className="rounded-xl border border-[#F4DFBB]/14 bg-[#0D0A09] py-24 px-6 text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#F4843A] mb-3">
              VAELUX Collection
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#F4DFBB]">
              {t?.products?.emptyTitle1 || 'Koleksi Parfum'}{' '}
              <span className="serif-italic">
                {t?.products?.emptyTitle2 || 'Sedang Disiapkan'}
              </span>
            </h2>
            <p className="mt-3 text-xs sm:text-sm text-[#98897B] max-w-md mx-auto leading-relaxed">
              {t?.products?.emptyDesc}
            </p>
            <button
              type="button"
              onClick={() => navigate({ page: 'login' })}
              className="btn-fire mt-7 inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs cursor-pointer"
            >
              <span>{t?.products?.manageInAdmin || 'Kelola Produk di Portal Admin →'}</span>
            </button>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#0D0A09] py-20 text-center">
            <p className="font-serif text-3xl text-[#F4DFBB]">
              No accords match your search
            </p>
            <p className="mt-2 text-xs text-[#98897B]">
              Try searching for sandalwood, saffron, plum, ink, or clear your filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('All Perfumes');
                setScent(null);
                setQuery('');
              }}
              className="btn-ghost mt-6 rounded-full px-6 py-2.5 text-xs cursor-pointer"
            >
              View all fragrances
            </button>
          </div>
        ) : (
          <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToBag={onAddToBag}
                onOpenProduct={(id) => navigate({ page: 'product', id })}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
