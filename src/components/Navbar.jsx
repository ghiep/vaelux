import React, { useState, useEffect } from 'react';
import { Heart, Menu, X, ChevronDown, User, ShoppingBag } from 'lucide-react';

export function VaeluxLogoIcon({ className = 'w-5 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect
        x="7"
        y="1.5"
        width="10"
        height="5"
        rx="0.8"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <line x1="9.5" y1="1.5" x2="9.5" y2="6.5" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="12" y1="1.5" x2="12" y2="6.5" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      <line x1="14.5" y1="1.5" x2="14.5" y2="6.5" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.6" />
      <rect x="9.5" y="6.5" width="5" height="2" stroke="currentColor" strokeWidth="1.1" />
      <rect
        x="3.5"
        y="8.5"
        width="17"
        height="19.5"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M6.5 23.5C8.5 21.5 15.5 21.5 17.5 23.5"
        stroke="#F4843A"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.85"
      />
    </svg>
  );
}

export default function Navbar({
  route,
  navigate,
  bagCount,
  wishlistCount,
  onOpenWishlist,
  auth,
  lang = 'id',
  onToggleLang,
  t,
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsHover, setProductsHover] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { label: t?.nav?.home || 'Home', path: 'home' },
    { label: t?.nav?.engrave || 'Engrave', path: 'engrave' },
    { label: t?.nav?.products || 'Products', path: 'products', hasDropdown: true },
    { label: t?.nav?.story || 'Story', path: 'story' },
    { label: t?.nav?.contact || 'Contact', path: 'contact' },
  ];

  const isActive = (path) => {
    if (path === 'products' && (route.page === 'products' || route.page === 'product')) return true;
    return route.page === path;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0A0807]/88 backdrop-blur-md border-b border-[#F4DFBB]/10 py-3.5'
            : 'bg-gradient-to-b from-[#0A0807]/90 via-[#0A0807]/40 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Logo (Ultra-HD White Transparent PNG) */}
          <button
            type="button"
            onClick={() => navigate({ page: 'home' })}
            className="flex items-center hover:opacity-90 transition-opacity cursor-pointer"
            aria-label="VAELUX Home"
          >
            <img
              src="/images/vaelux-logo-white.png"
              alt="VAELUX"
              className="h-6 sm:h-7 w-auto object-contain"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.path}
                  className="relative"
                  onMouseEnter={() => setProductsHover(true)}
                  onMouseLeave={() => setProductsHover(false)}
                >
                  <button
                    type="button"
                    onClick={() => navigate({ page: 'products' })}
                    className={`flex items-center gap-1 text-[13px] tracking-wide transition-colors cursor-pointer py-1 ${
                      isActive(item.path)
                        ? 'text-[#F4DFBB] border-b border-[#F4843A]'
                        : 'text-[#98897B] hover:text-[#F4DFBB]'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </button>

                  {productsHover && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-56">
                      <div className="rounded-xl border border-[#F4DFBB]/12 bg-[#120D0B]/95 backdrop-blur-xl p-2 shadow-2xl">
                        {[
                          { label: 'All Perfumes', filter: 'All Perfumes' },
                          { label: 'Woody & Smoked', scent: 'Woody' },
                          { label: 'Oriental & Amber', scent: 'Oriental' },
                          { label: 'Discovery Coffret', filter: 'Sets' },
                        ].map((sub) => (
                          <button
                            key={sub.label}
                            type="button"
                            onClick={() => {
                              setProductsHover(false);
                              navigate({
                                page: 'products',
                                filter: sub.filter || 'All Perfumes',
                                scent: sub.scent || null,
                              });
                            }}
                            className="w-full text-left px-3.5 py-2 rounded-lg text-xs text-[#F4DFBB]/85 hover:text-[#F4DFBB] hover:bg-[#F4DFBB]/8 transition-colors cursor-pointer"
                          >
                            {sub.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate({ page: item.path })}
                  className={`text-[13px] tracking-wide transition-colors cursor-pointer py-1 ${
                    isActive(item.path)
                      ? 'text-[#F4DFBB] border-b border-[#F4843A]'
                      : 'text-[#98897B] hover:text-[#F4DFBB]'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          {/* Right Utilities */}
          <div className="flex items-center gap-3.5 sm:gap-4">
            {/* Bilingual Switcher: ID | EN */}
            <div className="inline-flex items-center rounded-full border border-[#F4DFBB]/18 bg-[#0A0807]/70 p-0.5 text-[10px] tracking-wider">
              <button
                type="button"
                onClick={() => onToggleLang && onToggleLang('id')}
                className={`rounded-full px-2 py-1 transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#F4DFBB] text-[#0A0807] font-semibold'
                    : 'text-[#98897B] hover:text-[#F4DFBB]'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => onToggleLang && onToggleLang('en')}
                className={`rounded-full px-2 py-1 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#F4DFBB] text-[#0A0807] font-semibold'
                    : 'text-[#98897B] hover:text-[#F4DFBB]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                navigate({
                  page:
                    auth?.role === 'admin'
                      ? 'admin'
                      : auth?.role === 'reseller'
                      ? 'reseller'
                      : auth?.role === 'affiliator'
                      ? 'affiliator'
                      : 'login',
                })
              }
              aria-label="Admin, Reseller & Affiliator Portal"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                auth
                  ? 'border border-[#F4843A]/50 bg-[#F4843A]/15 text-[#F4DFBB]'
                  : 'border border-[#F4DFBB]/18 text-[#F4DFBB]/85 hover:border-[#F4843A] hover:text-[#F4843A]'
              }`}
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.7} />
              <span>
                {auth?.role === 'admin'
                  ? 'Admin'
                  : auth?.role === 'reseller'
                  ? 'Reseller'
                  : auth?.role === 'affiliator'
                  ? 'Affiliator'
                  : t?.nav?.portal || 'Portal'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate({ page: 'checkout', step: 1 })}
              className="flex items-center gap-1.5 text-[13px] text-[#F4DFBB] hover:text-[#F4843A] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 sm:hidden" strokeWidth={1.6} />
              <span>
                {t?.nav?.bag || 'Bag'}({bagCount})
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative flex items-center text-[#F4DFBB] hover:text-[#F4843A] transition-colors cursor-pointer"
            >
              <Heart
                className={`w-[18px] h-[18px] ${
                  wishlistCount > 0 ? 'fill-[#F4DFBB] text-[#F4DFBB]' : ''
                }`}
                strokeWidth={1.6}
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F4843A] px-1 text-[10px] font-bold text-[#0A0807]">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="md:hidden text-[#F4DFBB] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0807]/96 backdrop-blur-xl pt-24 px-8 md:hidden">
          <div className="flex flex-col gap-6">
            {navItems.map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  navigate({ page: item.path });
                }}
                className={`text-left font-serif text-4xl transition-colors ${
                  isActive(item.path) ? 'text-[#F4843A] italic' : 'text-[#F4DFBB]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate({
                  page:
                    auth?.role === 'admin'
                      ? 'admin'
                      : auth?.role === 'reseller'
                      ? 'reseller'
                      : auth?.role === 'affiliator'
                      ? 'affiliator'
                      : 'login',
                });
              }}
              className="text-left font-serif text-4xl text-[#F4843A] italic"
            >
              {auth?.role === 'admin'
                ? 'Admin Dashboard'
                : auth?.role === 'reseller'
                ? 'Reseller Portal'
                : auth?.role === 'affiliator'
                ? 'Affiliator Portal'
                : 'Portal Login'}
            </button>
          </div>
          <div className="mt-12 pt-8 border-t border-[#F4DFBB]/10 text-xs text-[#98897B] space-y-2">
            <p className="uppercase tracking-[0.2em]">Grasse Atelier · Paris</p>
            <p>Six accords. One black bottle. A name you carve yourself.</p>
          </div>
        </div>
      )}
    </>
  );
}
