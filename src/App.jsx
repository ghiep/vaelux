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
import { PRODUCTS as DEFAULT_PRODUCTS } from './data/products';
import {
  STORAGE_KEYS,
  DEFAULT_SITE_MEDIA,
  DEFAULT_RESELLERS,
  DEFAULT_ORDERS,
  loadFromStorage,
  saveToStorage,
  getInitialProducts,
} from './data/store';

const INITIAL_BAG = [
  {
    key: 'bois-rouge|100 ml / 3.4 oz|',
    productId: 'bois-rouge',
    name: 'Bois Rouge',
    image: '/images/vaelux-portrait.webp',
    sizeLabel: '100 ml / 3.4 oz',
    sizeShort: '100 ml',
    price: 185,
    quantity: 1,
    engraving: null,
  },
  {
    key: 'fumee|100 ml / 3.4 oz|',
    productId: 'fumee',
    name: 'Fumée',
    image: '/images/fumee.jpg',
    sizeLabel: '100 ml / 3.4 oz',
    sizeShort: '100 ml',
    price: 240,
    quantity: 1,
    engraving: null,
  },
];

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
  const [auth, setAuth] = useState(() => loadFromStorage(STORAGE_KEYS.AUTH, null));

  const [bag, setBag] = useState(INITIAL_BAG);
  const [wishlist, setWishlist] = useState(['ambre-nuit', 'fumee']);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Sync persistent state to localStorage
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
      setAuth({ role: 'reseller', email: match.email, resellerId: match.id, name: match.name });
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

  const handleResetProducts = () => {
    setProducts(DEFAULT_PRODUCTS);
  };

  // Orders & Reseller Tier handlers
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

  const isDashboardRoute = route.page === 'admin' || route.page === 'reseller';

  return (
    <div className="min-h-screen bg-[#0A0807] text-[#F4DFBB] flex flex-col">
      <Navbar
        route={route}
        navigate={navigate}
        bagCount={bagCount}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setWishlistOpen(true)}
        auth={auth}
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
          />
        )}

        {route.page === 'story' && <StoryPage navigate={navigate} />}

        {route.page === 'contact' && <ContactPage />}

        {route.page === 'login' && (
          <LoginPage
            onLoginAdmin={handleLoginAdmin}
            onLoginReseller={handleLoginReseller}
            onRegisterReseller={handleRegisterReseller}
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
              onSaveProduct={handleSaveProduct}
              onDeleteProduct={handleDeleteProduct}
              onResetProducts={handleResetProducts}
              onUpdateSiteMedia={setSiteMedia}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onUpdateResellerTier={handleUpdateResellerTier}
              onLogout={handleLogout}
              navigate={navigate}
            />
          ) : (
            <LoginPage
              onLoginAdmin={handleLoginAdmin}
              onLoginReseller={handleLoginReseller}
              onRegisterReseller={handleRegisterReseller}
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
              navigate={navigate}
            />
          ))}
      </main>

      {!isDashboardRoute && <Footer navigate={navigate} siteMedia={siteMedia} />}

      <Toast
        toast={toast}
        onViewBag={() => navigate({ page: 'checkout', step: 1 })}
        onDismiss={() => setToast(null)}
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
