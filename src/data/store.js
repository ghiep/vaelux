import { PRODUCTS as DEFAULT_PRODUCTS } from './products';

export const STORAGE_KEYS = {
  PRODUCTS: 'vaelux_products_v1',
  SITE_MEDIA: 'vaelux_site_media_v1',
  ORDERS: 'vaelux_orders_v1',
  RESELLERS: 'vaelux_resellers_v1',
  AUTH: 'vaelux_auth_v1',
};

export const DEFAULT_SITE_MEDIA = {
  heroImage: '/images/vaelux-hero-original.jpg?v=hd',
  spotlightImage: '/images/vaelux-hero-original.jpg?v=hd',
  newsletterImage: '/images/vaelux-hero-original.jpg?v=hd',
  engraveImage: '/images/vaelux-engrave-portrait.jpg',
};

export const DEFAULT_RESELLERS = [
  {
    id: 'res-1',
    name: 'Atelier Lumière Jakarta',
    owner: 'Nadia Pratama',
    email: 'reseller@vaelux.com',
    password: 'reseller2026',
    tier: 'Gold Partner',
    discount: 25,
    referralCode: 'VLX-NADIA25',
    city: 'Jakarta, Indonesia',
    status: 'Active',
    joinedAt: '2026-03-14',
    commissionEarned: 1420,
  },
  {
    id: 'res-2',
    name: 'Maison Senja Bali',
    owner: 'Raka Mahendra',
    email: 'raka@maisonsenja.id',
    password: 'reseller2026',
    tier: 'Platinum Partner',
    discount: 35,
    referralCode: 'VLX-SENJA35',
    city: 'Seminyak, Bali',
    status: 'Active',
    joinedAt: '2026-01-22',
    commissionEarned: 3180,
  },
  {
    id: 'res-3',
    name: 'Noir Boutique Surabaya',
    owner: 'Clara Wijaya',
    email: 'clara@noirboutique.id',
    password: 'reseller2026',
    tier: 'Silver Partner',
    discount: 15,
    referralCode: 'VLX-CLARA15',
    city: 'Surabaya, Indonesia',
    status: 'Active',
    joinedAt: '2026-08-05',
    commissionEarned: 640,
  },
];

export const DEFAULT_ORDERS = [
  {
    id: 'VLX-849201',
    type: 'Customer',
    customerName: 'Elena Laurent',
    email: 'elena.laurent@vaelux.com',
    items: [
      { name: 'Bois Rouge', size: '100 ml', qty: 1, price: 185 },
      { name: 'Fumée', size: '100 ml', qty: 1, price: 240 },
    ],
    total: 425,
    status: 'Processing',
    date: '2026-12-20',
  },
  {
    id: 'VLX-WS-3012',
    type: 'Reseller',
    resellerEmail: 'reseller@vaelux.com',
    customerName: 'Atelier Lumière Jakarta',
    email: 'reseller@vaelux.com',
    items: [
      { name: 'Bois Rouge', size: '30 ml', qty: 10, price: 71 },
      { name: 'Ambre Nuit', size: '100 ml', qty: 5, price: 158 },
    ],
    total: 1500,
    status: 'Shipped',
    date: '2026-12-18',
  },
];

export function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function getInitialProducts() {
  return loadFromStorage(STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
}

/**
 * Compresses an uploaded image file into a crisp Data URL (max 1100px wide, JPEG 0.85)
 * so it stores reliably in localStorage without hitting browser quota limits.
 */
export function readImageFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        const maxDim = 1100;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.86));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
