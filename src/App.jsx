import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import WishlistDrawer from './components/WishlistDrawer';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import EngravePage from './pages/EngravePage';
import CheckoutPage from './pages/CheckoutPage';
import StoryPage from './pages/StoryPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/AdminDashboard';
import ResellerDashboard from './pages/ResellerDashboard';
import AffiliatorDashboard from './pages/AffiliatorDashboard';
import {
  STORAGE_KEYS,
  SAMPLE_PRODUCTS,
  DEFAULT_SITE_MEDIA,
  DEFAULT_RESELLERS,
  DEFAULT_AFFILIATORS,
  DEFAULT_ORDERS,
  loadFromStorage,
  saveToStorage,
  getInitialProducts,
} from './data/store';
import { TRANSLATIONS } from './data/i18n';

export default function App() {
  const [route, setRoute] = useState({ page: 'home' });
  const [products, setProducts] = useState(() => getInitialProducts());
  const [siteMedia, setSiteMedia] = useState(() =>
    loadFromStorage(STORAGE_KEYS.SITE_MEDIA, DEFAULT_SITE_MEDIA)
  );
  const [orders, setOrders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ORDERS, DEFAULT_ORDERS)
  );
  const [resellers, setResellers] = useState(() =>
    loadFromStorage(STORAGE_KEYS.RESELLERS, DEFAULT_RESELLERS)
  );
  const [affiliators, setAffiliators] = useState(() =>
    loadFromStorage(STORAGE_KEYS.AFFILIATORS, DEFAULT_AFFILIATORS)
  );
  const [auth, setAuth] = useState(() => loadFromStorage(STORAGE_KEYS.AUTH, null));
  const [lang, setLang] = useState(() => loadFromStorage(STORAGE_KEYS.LANG, 'id'));

  const [bag, setBag] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.id;

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.LANG, lang);
  }, [lang]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SITE_MEDIA, siteMedia);
  }, [siteMedia]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.RESELLERS, resellers);
  }, [resellers]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.AFFILIATORS, affiliators);
  }, [affiliators]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.AUTH, auth);
  }, [auth]);

  const navigate = useCallback((nextRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(t);
  }, [toast]);

  // Auth handlers
  const handleLoginAdmin = (email, password) => {
    if (email.toLowerCase() === 'admin@vaelux.com' && password === 'vaelux2026') {
      setAuth({ role: 'admin', email: 'admin@vaelux.com', name: 'VAELUX Admin' });
      navigate({ page: 'admin' });
      return true;
    }
    return false;
  };

  const handleLoginReseller = (email, password) => {
    const match = resellers.find(
      (r) => r.email.toLowerCase() === email.toLowerCase() && r.password === password
    );
    if (match) {
      setAuth({
        role: 'reseller',
        email: match.email,
        resellerId: match.id,
        name: match.name,
      });
      navigate({ page: 'reseller' });
      return true;
    }
    return false;
  };

  const handleRegisterReseller = ({ name, owner, city, email, password }) => {
    const exists = resellers.some((r) => r.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: 'Email tersebut sudah terdaftar sebagai reseller.' };
    }
    const cleanCode = `VLX-${owner
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()
      .slice(0, 6)}15`;
    const newReseller = {
      id: `res-${Date.now()}`,
      name,
      owner,
      city,
      email,
      password,
      tier: 'Silver Partner',
      discount: 15,
      referralCode: cleanCode,
      status: 'Active',
      joinedAt: new Date().toISOString().slice(0, 10),
      commissionEarned: 0,
    };
    setResellers((prev) => [newReseller, ...prev]);
    setAuth({
      role: 'reseller',
      email: newReseller.email,
      resellerId: newReseller.id,
      name: newReseller.name,
    });
    navigate({ page: 'reseller' });
    return { ok: true };
  };

  const handleLoginAffiliator = (email, password) => {
    const match = affiliators.find(
      (a) => a.email.toLowerCase() === email.toLowerCase() && a.password === password
    );
    if (match) {
      setAuth({
        role: 'affiliator',
        email: match.email,
        affiliatorId: match.id,
        name: match.name,
      });
      navigate({ page: 'affiliator' });
      return true;
    }
    return false;
  };

  const handleRegisterAffiliator = ({ name, handle, platform, email, password }) => {
    const exists = affiliators.some((a) => a.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { ok: false, message: 'Email tersebut sudah terdaftar sebagai affiliator.' };
    }
    const cleanCode = `VLX-${name
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()
      .slice(0, 6)}12`;
    const newAff = {
      id: `aff-${Date.now()}`,
      name,
      handle: handle.startsWith('@') ? handle : `@${handle}`,
      platform,
      email,
      password,
      affiliateCode: cleanCode,
      commissionRate: 12,
      clicks: 0,
      conversions: 0,
      balance: 0,
      totalEarned: 0,
      status: 'Active',
      joinedAt: new Date().toISOString().slice(0, 10),
      payouts: [],
    };
    setAffiliators((prev) => [newAff, ...prev]);
    setAuth({
      role: 'affiliator',
      email: newAff.email,
      affiliatorId: newAff.id,
      name: newAff.name,
    });
    navigate({ page: 'affiliator' });
    return { ok: true };
  };

  const handleLogout = () => {
    setAuth(null);
    navigate({ page: 'login' });
  };

  // Admin Product CRUD handlers
  const handleSaveProduct = (productData, isEdit) => {
    setProducts((prev) =>
      isEdit
        ? prev.map((p) => (p.id === productData.id ? productData : p))
        : [productData, ...prev]
    );
  };

  const handleDeleteProduct = (productId) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const handleLoadSampleProducts = () => {
    setProducts(SAMPLE_PRODUCTS);
  };

  const handleClearProducts = () => {
    setProducts([]);
  };

  // Orders, Reseller & Affiliator handlers
  const handleRecordCustomerOrder = ({ orderRef, customerName, email, items, total }) => {
    const newOrder = {
      id: orderRef,
      type: 'Customer',
      customerName,
      email,
      items,
      total,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleSubmitWholesaleOrder = ({ reseller, items, total }) => {
    const newOrder = {
      id: `VLX-WS-${Math.floor(1000 + Math.random() * 9000)}`,
      type: 'Reseller',
      resellerEmail: reseller.email,
      customerName: reseller.name,
      email: reseller.email,
      items,
      total,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
  };

  const handleUpdateResellerTier = (resellerId, tier, discount) => {
    setResellers((prev) =>
      prev.map((r) => (r.id === resellerId ? { ...r, tier, discount } : r))
    );
  };

  const handleUpdateAffiliatorRate = (affId, rate) => {
    setAffiliators((prev) =>
      prev.map((a) => (a.id === affId ? { ...a, commissionRate: rate } : a))
    );
  };

  const handleRequestAffiliatorPayout = (affId, amount, method) => {
    const payout = {
      id: `PAY-${Math.floor(1000 + Math.random() * 9000)}`,
      amount,
      method,
      status: 'Pending',
      date: new Date().toISOString().slice(0, 10),
    };
    setAffiliators((prev) =>
      prev.map((a) =>
        a.id === affId
          ? {
              ...a,
              balance: Math.max(0, (a.balance || 0) - amount),
              payouts: [payout, ...(a.payouts || [])],
            }
          : a
      )
    );
  };

  const handleApproveAffiliatorPayout = (affId, payoutId) => {
    setAffiliators((prev) =>
      prev.map((a) =>
        a.id === affId
          ? {
              ...a,
              payouts: (a.payouts || []).map((p) =>
                p.id === payoutId ? { ...p, status: 'Paid' } : p
              ),
            }
          : a
      )
    );
  };

  // Storefront Bag & Wishlist handlers
  const handleToggleWishlist = (productId) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToBag = ({ product, size, quantity = 1, engraving = null }) => {
    const engraveKey = engraving ? `${engraving.line1}|${engraving.line2 || ''}` : '';
    const key = `${product.id}|${size.label}|${engraveKey}`;

    setBag((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          sizeLabel: size.label,
          sizeShort: size.short,
          price: size.price,
          quantity,
          engraving,
        },
      ];
    });

    setToast({
      name: product.name,
      image: product.image,
      size: size.short,
      engraving: Boolean(engraving),
    });
  };

  const handleUpdateQty = (key, delta) => {
    setBag((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearBag = () => setBag([]);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const currentReseller =
    auth?.role === 'reseller'
      ? resellers.find((r) => r.email === auth.email) || resellers[0]
      : null;
  const currentAffiliator =
    auth?.role === 'affiliator'
      ? affiliators.find((a) => a.email === auth.email) || affiliators[0]
      : null;

  const isDashboardRoute =
    route.page === 'admin' || route.page === 'reseller' || route.page === 'affiliator';

  return (
    <div className="min-h-screen bg-[#0A0807] text-[#F4DFBB] flex flex-col">
      <Navbar
        route={route}
        navigate={navigate}
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        auth={auth}
        lang={lang}
        onToggleLang={setLang}
        t={t}
      />

      <main className="flex-1">
        {route.page === 'home' && (
          <HomePage
            products={products}
            siteMedia={siteMedia}
            navigate={navigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            t={t}
          />
        )}

        {route.page === 'products' && (
          <ProductsPage
            products={products}
            initialFilter={route.filter}
            initialScent={route.scent}
            navigate={navigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            t={t}
          />
        )}

        {route.page === 'product' && (
          <ProductDetailPage
            products={products}
            productId={route.id || products[0]?.id}
            navigate={navigate}
            wishlist={wishlist}
            onToggleWishlist={handleToggleWishlist}
            onAddToBag={handleAddToBag}
            t={t}
          />
        )}

        {route.page === 'engrave' && (
          <EngravePage
            products={products}
            siteMedia={siteMedia}
            initialProduct={route.initialProduct}
            initialLine1={route.initialLine1}
            initialLine2={route.initialLine2}
            initialFont={route.initialFont}
            navigate={navigate}
            onAddToBag={handleAddToBag}
            t={t}
          />
        )}

        {route.page === 'checkout' && (
          <CheckoutPage
            initialStep={route.step || 1}
            bag={bag}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearBag={handleClearBag}
            onRecordCustomerOrder={handleRecordCustomerOrder}
            navigate={navigate}
            t={t}
          />
        )}

        {route.page === 'story' && <StoryPage navigate={navigate} t={t} />}

        {route.page === 'contact' && <ContactPage t={t} />}

        {route.page === 'login' && (
          <LoginPage
            onLoginAdmin={handleLoginAdmin}
            onLoginReseller={handleLoginReseller}
            onRegisterReseller={handleRegisterReseller}
            onLoginAffiliator={handleLoginAffiliator}
            onRegisterAffiliator={handleRegisterAffiliator}
            navigate={navigate}
          />
        )}

        {route.page === 'admin' &&
          (auth?.role === 'admin' ? (
            <AdminDashboard
              products={products}
              siteMedia={siteMedia}
              orders={orders}
              resellers={resellers}
              affiliators={affiliators}
              onSaveProduct={handleSaveProduct}
              onDeleteProduct={handleDeleteProduct}
              onLoadSampleProducts={handleLoadSampleProducts}
              onClearProducts={handleClearProducts}
              onUpdateSiteMedia={setSiteMedia}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onUpdateResellerTier={handleUpdateResellerTier}
              onUpdateAffiliatorRate={handleUpdateAffiliatorRate}
              onApproveAffiliatorPayout={handleApproveAffiliatorPayout}
              onLogout={handleLogout}
              navigate={navigate}
            />
          ) : (
            <LoginPage
              onLoginAdmin={handleLoginAdmin}
              onLoginReseller={handleLoginReseller}
              onRegisterReseller={handleRegisterReseller}
              onLoginAffiliator={handleLoginAffiliator}
              onRegisterAffiliator={handleRegisterAffiliator}
              navigate={navigate}
            />
          ))}

        {route.page === 'reseller' &&
          (auth?.role === 'reseller' && currentReseller ? (
            <ResellerDashboard
              reseller={currentReseller}
              products={products}
              orders={orders}
              onSubmitWholesaleOrder={handleSubmitWholesaleOrder}
              onLogout={handleLogout}
              navigate={navigate}
            />
          ) : (
            <LoginPage
              onLoginAdmin={handleLoginAdmin}
              onLoginReseller={handleLoginReseller}
              onRegisterReseller={handleRegisterReseller}
              onLoginAffiliator={handleLoginAffiliator}
              onRegisterAffiliator={handleRegisterAffiliator}
              navigate={navigate}
            />
          ))}

        {route.page === 'affiliator' &&
          (auth?.role === 'affiliator' && currentAffiliator ? (
            <AffiliatorDashboard
              affiliator={currentAffiliator}
              products={products}
              onRequestPayout={handleRequestAffiliatorPayout}
              onLogout={handleLogout}
              navigate={navigate}
            />
          ) : (
            <LoginPage
              onLoginAdmin={handleLoginAdmin}
              onLoginReseller={handleLoginReseller}
              onRegisterReseller={handleRegisterReseller}
              onLoginAffiliator={handleLoginAffiliator}
              onRegisterAffiliator={handleRegisterAffiliator}
              navigate={navigate}
            />
          ))}
      </main>

      {!isDashboardRoute && <Footer navigate={navigate} siteMedia={siteMedia} t={t} />}

      <Toast
        toast={toast}
        onViewBag={() => navigate({ page: 'checkout', step: 1 })}
        onDismiss={() => setToast(null)}
        t={t}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        products={products}
        wishlist={wishlist}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
        navigate={navigate}
      />
    </div>
  );
}
