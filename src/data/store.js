import { PRODUCTS as DEFAULT_SAMPLE_PRODUCTS } from './products';

export const STORAGE_KEYS = {
  PRODUCTS: 'vaelux_products_v2',
  SITE_MEDIA: 'vaelux_site_media_v2',
  ORDERS: 'vaelux_orders_v2',
  RESELLERS: 'vaelux_resellers_v2',
  AFFILIATORS: 'vaelux_affiliators_v2',
  AUTH: 'vaelux_auth_v1',
  LANG: 'vaelux_lang_v1',
};

export const SAMPLE_PRODUCTS = DEFAULT_SAMPLE_PRODUCTS;

export const DEFAULT_SITE_MEDIA = {
  heroImage: '/images/vaelux-hero-original.jpg?v=hd2',
  spotlightImage: '/images/vaelux-hero-original.jpg?v=hd2',
  newsletterImage: '/images/vaelux-hero-original.jpg?v=hd2',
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
    commissionEarned: 4250000,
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
    commissionEarned: 9850000,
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
    commissionEarned: 1920000,
  },
];

export const DEFAULT_AFFILIATORS = [
  {
    id: 'aff-1',
    name: 'Alya Fragrance Diary',
    handle: '@alya.scents',
    email: 'affiliator@vaelux.com',
    password: 'affiliator2026',
    platform: 'TikTok & Instagram',
    affiliateCode: 'VLX-ALYA12',
    commissionRate: 12,
    clicks: 486,
    conversions: 19,
    balance: 1450000,
    totalEarned: 3250000,
    status: 'Active',
    joinedAt: '2026-05-10',
    payouts: [
      { id: 'PAY-1042', amount: 1800000, method: 'BCA ···· 4821', status: 'Paid', date: '2026-12-01' },
    ],
  },
  {
    id: 'aff-2',
    name: 'Dimas Perfume Review',
    handle: '@dimasparfum',
    email: 'dimas@creator.id',
    password: 'affiliator2026',
    platform: 'YouTube & TikTok',
    affiliateCode: 'VLX-DIMAS15',
    commissionRate: 15,
    clicks: 1024,
    conversions: 41,
    balance: 2650000,
    totalEarned: 7450000,
    status: 'Active',
    joinedAt: '2026-02-18',
    payouts: [
      { id: 'PAY-1019', amount: 4800000, method: 'Mandiri ···· 9012', status: 'Paid', date: '2026-11-28' },
    ],
  },
];

export const DEFAULT_ORDERS = [];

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

/**
 * Default catalog starts empty so Admin can add their own products cleanly.
 */
export function getInitialProducts() {
  return loadFromStorage(STORAGE_KEYS.PRODUCTS, []);
}

/**
 * Compresses an uploaded image file into a crisp Data URL (max 1100px wide, JPEG 0.86)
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
