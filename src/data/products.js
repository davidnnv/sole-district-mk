// SAMPLE DATA — placeholder catalog until real inventory and sourcing are confirmed.
// Photos: /public/images/products/<id>-1.jpg (add -2, -3 ... and list them in `images` for the gallery).
// `inStock: true` marks pairs that are ready to ship (the rest are preorder). Prices are in MKD. `price` is the price customers pay; `oldPrice` + `discount` (25) show a crossed-out price and a -25% badge.
// If a file is missing, the UI falls back to a neutral sneaker illustration.

const img = (id, count = 1) => Array.from({ length: count }, (_, i) => `/images/products/${id}-${i + 1}.jpg`);
// Full-bleed photos (not cut-out shots on white): files are named <id>-ph1.jpg, -ph2.jpg ... and shown cropped to fill the frame.
const photos = (id, count = 1) => Array.from({ length: count }, (_, i) => `/images/products/${id}-ph${i + 1}.jpg`);

export const products = [
  { id: 'air-jordan-3-fire-red', name: 'Air Jordan 3 Retro Fire Red', brand: 'Jordan', price: 4700, colorway: 'White / Fire Red / Cement Grey', category: 'Basketball', addedAt: '2026-12-15',
    description: 'White tumbled leather with fire-red accents, elephant-print overlays and a visible Air unit.',
    images: img('air-jordan-3-fire-red', 2), sizes: [40, 41, 42, 43, 44, 45, 46], isNew: true, isFeatured: true, bestSeller: true },
  // Sole District drop: photos in /public/images/products (dunk has 3 views for the gallery).
  { id: 'nike-sb-dunk-low-polaroid', name: 'SB Dunk Low Pro Polaroid', brand: 'Nike', price: 4800, colorway: 'Black / White / Multicolor', category: 'Skate', addedAt: '2026-12-14',
    description: 'Black nubuck, a white leather quarter and an oversized rainbow-gradient Swoosh, with Polaroid details inside the tongue and insole.',
    images: img('nike-sb-dunk-low-polaroid', 5), sizes: [38, 39, 40, 41, 42, 43, 44, 45], isNew: true, isFeatured: true, bestSeller: true },
  { id: 'air-jordan-4-bred', name: 'Air Jordan 4 Retro Bred', brand: 'Jordan', price: 4800, colorway: 'Black / Cement Grey / Red', category: 'Basketball', addedAt: '2026-12-13',
    description: 'Black nubuck, cement-grey accents and fire-red details. Visible Air, molded eyelets and the Flight tag.',
    images: img('air-jordan-4-bred', 3), sizes: [40, 41, 42, 43, 44, 45, 46], isNew: true, isFeatured: true, bestSeller: true },
  { id: 'nike-af1-flyknit-low', name: 'Air Force 1 Ultra Flyknit Low', brand: 'Nike', price: 3600, oldPrice: 4800, discount: 25, colorway: 'Navy / White', category: 'Lifestyle', addedAt: '2026-12-12',
    description: 'A lightweight Flyknit upper in midnight navy with a white Swoosh and a clean white midsole.',
    images: img('nike-af1-flyknit-low', 3), sizes: [38, 39, 40, 41, 42, 43, 44, 45], isNew: true, isFeatured: true, bestSeller: false },
  { id: 'nike-air-force-1-low-white', name: 'Air Force 1 \u201907', brand: 'Nike', price: 3000, oldPrice: 4000, discount: 25, colorway: 'White', category: 'Lifestyle', addedAt: '2026-09-02',
    description: 'The icon. Clean leather upper and Air cushioning in all-white.',
    images: [...img('nike-air-force-1-low-white', 2), '/images/products/nike-air-force-1-low-white-ph3.jpg'], sizes: [38, 39, 40, 41, 42, 43, 44, 45], isNew: false, isFeatured: true, bestSeller: true },
  // In stock (ready to ship)
  { id: 'air-jordan-4-sb-pine-green', name: 'Air Jordan 4 Retro SB Pine Green', brand: 'Jordan', price: 4800, colorway: 'Cream / Green / Grey', category: 'Skate', addedAt: '2026-12-16', inStock: true,
    description: 'Sail leather with pine-green details, grey suede overlays and a gum outsole. The Skate Break edition of a classic.',
    images: photos('air-jordan-4-sb-pine-green', 3), sizes: [40, 41, 42, 43, 44, 45], isNew: false, isFeatured: false, bestSeller: true },
  { id: 'air-jordan-4-alternate', name: 'Air Jordan 4 Retro Alternate \u201989', brand: 'Jordan', price: 4500, colorway: 'White / Red / Grey', category: 'Basketball', addedAt: '2026-12-16', inStock: true,
    description: 'White leather with red mesh, red midsole and grey accents. A clean take on the 1989 original.',
    images: photos('air-jordan-4-alternate', 2), sizes: [40, 41, 42, 43, 44, 45], isNew: false, isFeatured: false, bestSeller: false },
  { id: 'air-jordan-1-mid', name: 'Air Jordan 1 Mid', brand: 'Jordan', price: 4000, colorway: 'White / Black / Red', category: 'Basketball', addedAt: '2026-12-16', inStock: true,
    description: 'Mid-top Jordan 1 in white and black, with a red suede heel patch, grey-green suede collar and the Wings logo.',
    images: photos('air-jordan-1-mid', 2), sizes: [40, 41, 42, 43, 44, 45, 46], isNew: false, isFeatured: false, bestSeller: true },
  { id: 'adidas-samba-og-green', name: 'Samba OG Green', brand: 'Adidas', price: 3600, colorway: 'White / Green / Grey', category: 'Lifestyle', addedAt: '2026-12-16', inStock: true,
    description: 'White leather with green three stripes, grey suede toe and a gum sole. The terrace classic.',
    images: photos('adidas-samba-og-green', 2), sizes: [38, 39, 40, 41, 42, 43, 44], isNew: false, isFeatured: false, bestSeller: false },
  { id: 'nike-dunk-low-red', name: 'Dunk Low Retro', brand: 'Nike', price: 3300, oldPrice: 4400, discount: 25, colorway: 'Red / White', category: 'Lifestyle', addedAt: '2026-10-20',
    description: 'Court-born silhouette in a bold red and white colorway.',
    images: img('nike-dunk-low-red', 3), sizes: [38, 39, 40, 41, 42, 43, 44], isNew: true, isFeatured: true, bestSeller: true },
  { id: 'air-jordan-1-retro-high-og', name: 'Air Jordan 1 Retro High OG', brand: 'Jordan', price: 4600, colorway: 'Red / White / Black', category: 'Basketball', addedAt: '2026-10-25',
    description: 'The 1985 original, rebuilt with premium leather and high-top support.',
    images: img('air-jordan-1-retro-high-og', 3), sizes: [40, 41, 42, 43, 44, 45, 46], isNew: true, isFeatured: true, bestSeller: false },
  { id: 'air-jordan-4-retro', name: 'Air Jordan 4 Retro', brand: 'Jordan', price: 4700, colorway: 'White / Green', category: 'Basketball', addedAt: '2026-10-28',
    description: 'Mesh panels, molded eyelets and visible Air. A 1989 classic.',
    images: img('air-jordan-4-retro', 3), sizes: [40, 41, 42, 43, 44, 45], isNew: true, isFeatured: true, bestSeller: false },
  { id: 'nike-air-max-90', name: 'Air Max 90', brand: 'Nike', price: 3900, colorway: 'White / Grey / Black', category: 'Running', addedAt: '2026-08-15',
    description: 'Waffle outsole, stitched overlays and a visible Max Air unit.',
    images: img('nike-air-max-90', 3), sizes: [38, 39, 40, 41, 42, 43, 44, 45], isNew: false, isFeatured: true, bestSeller: true },
  { id: 'new-balance-9060', name: '9060', brand: 'New Balance', price: 4300, colorway: 'Teal / Cream', category: 'Lifestyle', addedAt: '2026-10-30',
    description: 'Futuristic, chunky and layered. Inspired by the 99X series.',
    images: img('new-balance-9060', 3), sizes: [39, 40, 41, 42, 43, 44, 45], isNew: true, isFeatured: false, bestSeller: false },
  { id: 'air-jordan-3-retro', name: 'Air Jordan 3 Retro', brand: 'Jordan', price: 4500, colorway: 'White / Cement Grey / Black', category: 'Basketball', addedAt: '2026-09-18',
    description: 'Elephant-print overlays and a visible Air unit from 1988.',
    images: img('air-jordan-3-retro', 3), sizes: [40, 41, 42, 43, 44, 45], isNew: false, isFeatured: false, bestSeller: false },
  { id: 'new-balance-550', name: '550', brand: 'New Balance', price: 3300, oldPrice: 4400, discount: 25, colorway: 'White / Green', category: 'Lifestyle', addedAt: '2026-09-25',
    description: 'Vintage basketball lines in a clean leather build.',
    images: img('new-balance-550', 3), sizes: [38, 39, 40, 41, 42, 43, 44], isNew: false, isFeatured: false, bestSeller: true },
  { id: 'nike-vomero-5', name: 'Zoom Vomero 5', brand: 'Nike', price: 4200, colorway: 'Grey / Cream', category: 'Running', addedAt: '2026-10-12',
    description: 'Technical running look with layered mesh and Zoom Air cushioning.',
    images: img('nike-vomero-5', 3), sizes: [39, 40, 41, 42, 43, 44, 45], isNew: false, isFeatured: false, bestSeller: false },
  { id: 'adidas-samba-og', name: 'Samba OG', brand: 'Adidas', price: 3000, oldPrice: 4000, discount: 25, colorway: 'Green / Cream', category: 'Lifestyle', addedAt: '2026-09-05',
    description: 'Terrace classic with suede overlays and a gum sole.',
    images: img('adidas-samba-og', 3), sizes: [38, 39, 40, 41, 42, 43, 44], isNew: false, isFeatured: false, bestSeller: false },
];

const byNewest = (a, b) => b.addedAt.localeCompare(a.addedAt);
export const featuredProducts = products.filter((p) => p.isFeatured);
export const newArrivals = products.filter((p) => p.isNew).sort(byNewest);
export const inStockProducts = products.filter((p) => p.inStock);
export const bestSellers = products.filter((p) => p.bestSeller);
export const getProductById = (id) => products.find((p) => p.id === id);
// "Jordan" + "Air Jordan 1" -> "Air Jordan 1" (no doubled brand); "Nike" + "Dunk Low" -> "Nike Dunk Low".
export const displayName = ({ brand, name }) => (name.toLowerCase().includes(brand.toLowerCase()) ? name : `${brand} ${name}`);
// Prices are stored in Macedonian denars. The MK site shows "3.600 MKD"; the EN site shows euros ("\u20ac59").
// The shown currency follows the selected language (set by the I18nProvider).
export const EUR_RATE = 61.5; // MKD per EUR (approx., rounded to whole euros for display)
let priceLang = 'en';
export const setPriceLang = (lang) => { priceLang = lang; };
export const toEuro = (mkd) => Math.round(mkd / EUR_RATE);
const dots = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const formatPrice = (value) => (priceLang === 'mk' ? `${dots(value)} MKD` : `\u20ac${toEuro(value)}`);
// Sum of lines [{ price, qty }]; in euros each unit is rounded first so the lines always add up to the total.
export const formatTotal = (lines) => (priceLang === 'mk'
  ? `${dots(lines.reduce((s, l) => s + l.price * l.qty, 0))} MKD`
  : `\u20ac${lines.reduce((s, l) => s + toEuro(l.price) * l.qty, 0)}`);
// A single line (unit price x quantity), consistent with formatTotal.
export const formatLine = (price, qty) => formatTotal([{ price, qty }]);
