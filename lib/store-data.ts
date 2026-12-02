export type LanguageCode = 'en' | 'id';

export type CategorySlug =
  | 'all'
  | 'fresh-vegetables'
  | 'fruits'
  | 'dairy-eggs'
  | 'bakery'
  | 'meat-fish'
  | 'beverages';

export interface CategoryInfo {
  slug: Exclude<CategorySlug, 'all'>;
  name: string;
  nameId: string;
  productCountLabel: string;
  productCountLabelId: string;
  gradientClass: string;
  visualType:
    | 'vegetables-basket'
    | 'fruits-assorted'
    | 'dairy-eggs'
    | 'bakery'
    | 'meat-fish'
    | 'beverages';
}

export type ProductVisualKey =
  | 'vegetables-basket'
  | 'fruits-assorted'
  | 'chicken-breast'
  | 'sunflower-oil'
  | 'green-spinach'
  | 'pineapple'
  | 'mangoes'
  | 'kiwi'
  | 'pomegranates'
  | 'papaya'
  | 'strawberries'
  | 'green-grapes'
  | 'dairy-eggs'
  | 'bakery-bread'
  | 'salmon-fish'
  | 'citrus-juice'
  | 'red-tomatoes';

export interface Product {
  id: string;
  name: string;
  nameId: string;
  supplier: string;
  supplierId: string;
  category: Exclude<CategorySlug, 'all'>;
  price: number;
  originalPrice?: number;
  unit: string;
  unitId: string;
  visual: ProductVisualKey;
  section: 'fresh-picks' | 'trending' | 'popular';
  isOnSale?: boolean;
  isFeaturedHero?: boolean;
  origin: string;
  description: string;
  descriptionId: string;
  nutritionNote: string;
}

export interface FeatureHighlight {
  id: string;
  icon: string;
  title: string;
  titleId: string;
  subtitle: string;
  subtitleId: string;
  targetSection: string;
  filterAction?: 'sale' | 'new' | 'delivery-pass' | 'prepared' | 'quality';
}

export interface FaqItem {
  id: string;
  question: string;
  questionId: string;
  answer: string;
  answerId: string;
}

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: 'fresh-vegetables',
    name: 'Fresh Vegetables',
    nameId: 'Sayuran Segar',
    productCountLabel: '23 Product',
    productCountLabelId: '23 Produk',
    gradientClass: 'from-[#EAF3FD] via-[#F2F7FE] to-[#FFFFFF]',
    visualType: 'vegetables-basket',
  },
  {
    slug: 'fruits',
    name: 'Fruits',
    nameId: 'Buah-buahan',
    productCountLabel: '18 Product',
    productCountLabelId: '18 Produk',
    gradientClass: 'from-[#E4F2FE] via-[#EFF7FE] to-[#FFFFFF]',
    visualType: 'fruits-assorted',
  },
  {
    slug: 'dairy-eggs',
    name: 'Dairy & Eggs',
    nameId: 'Susu & Telur',
    productCountLabel: '08 Product',
    productCountLabelId: '08 Produk',
    gradientClass: 'from-[#EFE9FE] via-[#F6F3FF] to-[#FFFFFF]',
    visualType: 'dairy-eggs',
  },
  {
    slug: 'bakery',
    name: 'Bakery',
    nameId: 'Roti & Kue',
    productCountLabel: '12 Product',
    productCountLabelId: '12 Produk',
    gradientClass: 'from-[#FDECEF] via-[#FFF4F6] to-[#FFFFFF]',
    visualType: 'bakery',
  },
  {
    slug: 'meat-fish',
    name: 'Meat & Fish',
    nameId: 'Daging & Ikan',
    productCountLabel: '09 Product',
    productCountLabelId: '09 Produk',
    gradientClass: 'from-[#E1F7EC] via-[#F0FBF6] to-[#FFFFFF]',
    visualType: 'meat-fish',
  },
  {
    slug: 'beverages',
    name: 'Beverages',
    nameId: 'Minuman',
    productCountLabel: '13 Product',
    productCountLabelId: '13 Produk',
    gradientClass: 'from-[#FDF0DB] via-[#FEF7EA] to-[#FFFFFF]',
    visualType: 'beverages',
  },
];

export const FEATURE_HIGHLIGHTS: FeatureHighlight[] = [
  {
    id: 'peak-quality',
    icon: 'ri-verified-badge-fill',
    title: 'Peak Quality',
    titleId: 'Kualitas Terbaik',
    subtitle: "See the season's best",
    subtitleId: 'Pilihan panen terbaik',
    targetSection: 'fresh-picks',
    filterAction: 'quality',
  },
  {
    id: 'new-products',
    icon: 'ri-box-3-fill',
    title: 'New Products',
    titleId: 'Produk Baru',
    subtitle: 'Discover something fresh',
    subtitleId: 'Temukan produk terbaru',
    targetSection: 'trending',
    filterAction: 'new',
  },
  {
    id: 'flash-savings',
    icon: 'ri-hand-coin-fill',
    title: 'Flash savings',
    titleId: 'Promo Kilat',
    subtitle: 'Last chance! Save big',
    subtitleId: 'Hemat lebih banyak hari ini',
    targetSection: 'promo-deals',
    filterAction: 'sale',
  },
  {
    id: 'delivery-pass',
    icon: 'ri-truck-fill',
    title: 'Delivery Pass',
    titleId: 'Paket Antar',
    subtitle: 'Get 60 days free delivery',
    subtitleId: 'Gratis ongkir 60 hari',
    targetSection: 'promo-deals',
    filterAction: 'delivery-pass',
  },
  {
    id: 'prepared-meals',
    icon: 'ri-restaurant-2-fill',
    title: 'Prepared meals',
    titleId: 'Siap Saji',
    subtitle: 'Ready in minutes',
    subtitleId: 'Siap santap dalam menit',
    targetSection: 'popular',
    filterAction: 'prepared',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'fresh-vegetables-bundle',
    name: 'Fresh Vegetables',
    nameId: 'Paket Sayuran Segar',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fresh-vegetables',
    price: 18.0,
    originalPrice: 24.0,
    unit: 'per basket',
    unitId: 'per keranjang',
    visual: 'vegetables-basket',
    section: 'fresh-picks',
    isOnSale: true,
    isFeaturedHero: true,
    origin: 'Highland Organic Farms',
    description:
      'Hand-picked morning harvest basket with crisp romaine lettuce, sweet bell peppers, broccoli, carrots, cucumber, and fresh limes.',
    descriptionId:
      'Keranjang panen pagi pilihan berisi selada renyah, paprika merah, brokoli, wortel, mentimun, dan jeruk nipis segar.',
    nutritionNote: '100% pesticide-free · Harvested within 12 hours',
  },
  {
    id: 'fresh-chicken-breast',
    name: 'Fresh Chicken Breast',
    nameId: 'Dada Ayam Segar',
    supplier: 'Local Farmers',
    supplierId: 'Peternak Lokal',
    category: 'meat-fish',
    price: 4.5,
    originalPrice: 5.4,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'chicken-breast',
    section: 'fresh-picks',
    isOnSale: true,
    origin: 'Free-Range Meadow Poultry',
    description:
      'Lean, tender boneless chicken breast fillets chilled immediately without preservatives or added water.',
    descriptionId:
      'Fillet dada ayam tanpa tulang yang lembut dan rendah lemak, didinginkan langsung tanpa bahan pengawet.',
    nutritionNote: '23g protein per 100g · Antibiotic-free',
  },
  {
    id: 'sunflower-oil',
    name: 'Sunflower Oil',
    nameId: 'Minyak Bunga Matahari',
    supplier: 'Local Farmers',
    supplierId: 'Produsen Lokal',
    category: 'beverages',
    price: 3.25,
    unit: 'per bottle',
    unitId: 'per botol',
    visual: 'sunflower-oil',
    section: 'fresh-picks',
    origin: 'Cold-Pressed Harvest Mill',
    description:
      'Light, golden cold-pressed sunflower cooking oil rich in Vitamin E for crisp roasting and everyday cooking.',
    descriptionId:
      'Minyak bunga matahari perasan dingin berwarna keemasan yang kaya Vitamin E untuk memasak sehat sehari-hari.',
    nutritionNote: 'Cold-pressed · Zero trans fat',
  },
  {
    id: 'fresh-green-spinach',
    name: 'Fresh Green Spinach',
    nameId: 'Bayam Hijau Segar',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fresh-vegetables',
    price: 1.33,
    originalPrice: 1.75,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'green-spinach',
    section: 'fresh-picks',
    isOnSale: true,
    origin: 'Green Valley Hydroponics',
    description:
      'Tender, deep-green baby spinach leaves triple-washed and ready for salads, smoothies, or quick sautés.',
    descriptionId:
      'Daun bayam hijau muda yang lembut, dicuci bersih tiga kali dan siap untuk salad, smoothie, atau tumisan.',
    nutritionNote: 'Rich in iron, folate & vitamin K',
  },
  {
    id: 'fresh-pineapple',
    name: 'Fresh Pineapple',
    nameId: 'Nanas Madu Segar',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 1.85,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'pineapple',
    section: 'fresh-picks',
    origin: 'Tropical Sun Orchards',
    description:
      'Naturally sweet, juicy golden-flesh pineapple picked at peak ripeness with fragrant tropical aroma.',
    descriptionId:
      'Nanas madu manis berair dengan daging buah kuning keemasan yang dipetik saat matang sempurna.',
    nutritionNote: 'High Vitamin C & natural bromelain',
  },
  {
    id: 'fresh-mangoes',
    name: 'Fresh Mangoes',
    nameId: 'Mangga Harum Manis',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 2.2,
    originalPrice: 2.8,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'mangoes',
    section: 'fresh-picks',
    isOnSale: true,
    origin: 'Coastal Orchard Collective',
    description:
      'Silky, fiber-free golden mangoes bursting with honeyed sweetness and floral tropical notes.',
    descriptionId:
      'Mangga matang pohon bertekstur lembut tanpa serat dengan rasa manis madu yang segar.',
    nutritionNote: 'Naturally tree-ripened · Rich in Vitamin A',
  },
  {
    id: 'imported-kiwi',
    name: 'Imported Kiwi',
    nameId: 'Kiwi Hijau Impor',
    supplier: 'Local Farmers',
    supplierId: 'Mitra Kebun',
    category: 'fruits',
    price: 2.6,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'kiwi',
    section: 'trending',
    origin: 'Cool-Climate Orchards',
    description:
      'Bright emerald kiwi fruit balancing tangy zest and honey sweetness, packed with antioxidants.',
    descriptionId:
      'Buah kiwi hijau segar dengan perpaduan rasa manis dan asam menyegarkan, kaya antioksidan.',
    nutritionNote: 'Over 100% daily Vitamin C per serving',
  },
  {
    id: 'sweet-pomegranates',
    name: 'Sweet Pomegranates',
    nameId: 'Delima Merah Manis',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 2.9,
    originalPrice: 3.5,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'pomegranates',
    section: 'trending',
    isOnSale: true,
    origin: 'Sunlit Hillside Groves',
    description:
      'Ruby-red pomegranates bursting with crisp, jewel-like arils ideal for snacking, salads, and cold-pressed juice.',
    descriptionId:
      'Delima merah delima penuh bulir berair yang manis renyah, cocok untuk camilan sehat dan jus.',
    nutritionNote: 'Polyphenol-rich superfruit',
  },
  {
    id: 'ripe-papaya',
    name: 'Ripe Papaya',
    nameId: 'Pepaya California Matang',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 1.45,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'papaya',
    section: 'trending',
    origin: 'Valley Sunshine Farms',
    description:
      'Velvety coral-orange papaya with delicate sweetness and digestive enzymes for refreshing breakfasts.',
    descriptionId:
      'Pepaya matang bertekstur lembut dengan rasa manis alami untuk sarapan sehat setiap pagi.',
    nutritionNote: 'Natural papain enzymes & beta-carotene',
  },
  {
    id: 'organic-strawberries',
    name: 'Organic Strawberries',
    nameId: 'Stroberi Organik',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 3.2,
    originalPrice: 3.9,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'strawberries',
    section: 'trending',
    isOnSale: true,
    origin: 'Mountain Berry Gardens',
    description:
      'Fragrant, sun-sweetened organic strawberries harvested in small batches and packed gently to preserve freshness.',
    descriptionId:
      'Stroberi organik harum dan manis yang dipetik setiap pagi dalam jumlah terbatas agar tetap segar.',
    nutritionNote: 'Certified organic · Hand-packed punnets',
  },
  {
    id: 'farm-milk-eggs',
    name: 'Fresh Milk & Farm Eggs',
    nameId: 'Susu Segar & Telur Kampung',
    supplier: 'Local Farmers',
    supplierId: 'Peternak Lokal',
    category: 'dairy-eggs',
    price: 4.5,
    unit: 'per bundle',
    unitId: 'per paket',
    visual: 'dairy-eggs',
    section: 'trending',
    origin: 'Pasture Dairy Co-op',
    description:
      'Creamy whole pasteurized glass-bottled milk paired with 6 pasture-raised golden-yolk farm eggs.',
    descriptionId:
      'Susu sapi murni pasteurisasi dalam botol kaca bersama 6 butir telur ayam kampung segar.',
    nutritionNote: 'Grass-fed dairy · Rich Omega-3 yolks',
  },
  {
    id: 'artisan-sourdough',
    name: 'Artisan Bakery Basket',
    nameId: 'Keranjang Roti Artisan',
    supplier: 'Local Bakers',
    supplierId: 'Roti Lokal',
    category: 'bakery',
    price: 5.2,
    originalPrice: 6.5,
    unit: 'per basket',
    unitId: 'per keranjang',
    visual: 'bakery-bread',
    section: 'trending',
    isOnSale: true,
    origin: 'FreshMart Stone Hearth',
    description:
      'Warm-baked croissants, crusty country sourdough, and seeded wholegrain rolls crafted every morning at 5 AM.',
    descriptionId:
      'Croissant renyah, sourdough panggang batu, dan roti gandum utuh yang dipanggang segar setiap subuh.',
    nutritionNote: 'Slow-fermented 24h · Natural starter',
  },
  {
    id: 'atlantic-salmon',
    name: 'Fresh Atlantic Salmon',
    nameId: 'Fillet Ikan Salmon Segar',
    supplier: 'Coastal Fisheries',
    supplierId: 'Nelayan Lokal',
    category: 'meat-fish',
    price: 9.8,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'salmon-fish',
    section: 'trending',
    origin: 'Cold-Water Sustainable Catch',
    description:
      'Sashimi-grade marbled salmon portions packed on flake ice for buttery pan-searing or oven roasting.',
    descriptionId:
      'Potongan ikan salmon segar kualitas sashimi yang dikemas dingin sempurna untuk dipanggang atau ditumis.',
    nutritionNote: 'High Omega-3 fatty acids · Never frozen',
  },
  {
    id: 'citrus-cold-pressed',
    name: 'Cold-Pressed Citrus Blend',
    nameId: 'Jus Jeruk Peras Dingin',
    supplier: 'Local Farmers',
    supplierId: 'Kebun Lokal',
    category: 'beverages',
    price: 3.4,
    unit: 'per bottle',
    unitId: 'per botol',
    visual: 'citrus-juice',
    section: 'trending',
    origin: 'Orchard Juice Bar',
    description:
      'Raw cold-pressed Valencia orange, mandarin, and mint leaf infusion with zero added sugar.',
    descriptionId:
      'Jus jeruk Valencia dan daun mint perasan dingin murni tanpa tambahan gula atau pengawet.',
    nutritionNote: '100% raw juice · No added sugar',
  },
  {
    id: 'seedless-green-grapes',
    name: 'Seedless Green Grapes',
    nameId: 'Anggur Hijau Tanpa Biji',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fruits',
    price: 2.75,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'green-grapes',
    section: 'popular',
    origin: 'Suncrest Vineyards',
    description:
      'Crisp, snapping seedless green grapes chilled straight from the vine for effortless everyday snacking.',
    descriptionId:
      'Anggur hijau renyah tanpa biji dengan rasa manis segar langsung dari kebun pilihan.',
    nutritionNote: 'Pre-rinsed · Crisp crunch',
  },
  {
    id: 'organic-red-tomatoes',
    name: 'Vine-Ripened Tomatoes',
    nameId: 'Tomat Merah Organik',
    supplier: 'Local Farmers',
    supplierId: 'Petani Lokal',
    category: 'fresh-vegetables',
    price: 1.65,
    originalPrice: 2.1,
    unit: 'per kg',
    unitId: 'per kg',
    visual: 'red-tomatoes',
    section: 'popular',
    isOnSale: true,
    origin: 'Greenhouse Sun Farms',
    description:
      'Plump, aromatic vine-ripened tomatoes bursting with sweet umami flavor for sauces, salads, and sandwiches.',
    descriptionId:
      'Tomat merah segar matang di tangkai dengan rasa manis alami untuk saus, salad, dan masakan.',
    nutritionNote: 'Rich in lycopene & Vitamin C',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-delivery-speed',
    question: 'How fast does FreshMart same-day delivery arrive?',
    questionId: 'Seberapa cepat pengiriman di hari yang sama dari FreshMart?',
    answer:
      'Orders placed before 5:00 PM arrive within 2 hours inside our city zones, packed in insulated cold-chain totes to keep greens crisp and dairy chilled.',
    answerId:
      'Pesanan sebelum pukul 17.00 tiba dalam 2 jam di area layanan kota kami, dikemas dengan tas pendingin khusus agar sayur dan susu tetap segar.',
  },
  {
    id: 'faq-free-delivery',
    question: 'How do I unlock Free Delivery on my order?',
    questionId: 'Bagaimana cara mendapatkan Gratis Ongkir pada pesanan saya?',
    answer:
      'Every basket of $50 or more automatically receives zero delivery charges at checkout. Delivery Pass members enjoy unlimited free delivery with no minimum for 60 days.',
    answerId:
      'Setiap belanja minimal $50 otomatis mendapatkan gratis ongkos kirim saat checkout. Anggota Delivery Pass menikmati gratis ongkir tanpa minimum selama 60 hari.',
  },
  {
    id: 'faq-freshness',
    question: 'What happens if an item is not fresh on arrival?',
    questionId: 'Bagaimana jika ada produk yang kurang segar saat diterima?',
    answer:
      'Our 100% Farm Freshness Guarantee covers every produce, dairy, meat, and bakery item. Report any issue via Help & Support within 24 hours for an instant replacement or full refund.',
    answerId:
      'Garansi Kesegaran 100% kami mencakup semua sayur, buah, susu, daging, dan roti. Laporkan melalui Help & Support dalam 24 jam untuk penggantian cepat atau pengembalian dana penuh.',
  },
  {
    id: 'faq-promo',
    question: 'Can I apply a promo code like FRESH20 on sale items?',
    questionId: 'Apakah kode promo seperti FRESH20 bisa digunakan untuk produk diskon?',
    answer:
      'Yes! Enter promo code FRESH20 in the Cart drawer to receive an extra 20% discount on your order subtotal before delivery calculation.',
    answerId:
      'Ya! Masukkan kode promo FRESH20 di laci Keranjang untuk mendapatkan potongan tambahan 20% dari subtotal pesanan Anda.',
  },
];

export const TRANSLATIONS = {
  en: {
    searchPlaceholder: 'Search Grocery Items...',
    wishlist: 'Wishlist',
    cart: 'Cart',
    navShop: 'Shop',
    navCategories: 'Categories',
    navSale: 'Sale',
    navAbout: 'About',
    navPolicy: 'Policy',
    navFaqs: "FAQ's",
    navHelp: 'Help & Support',
    heroBadge: 'Same-Day Delivery',
    heroDesc:
      'Shop from thousands of farm-fresh fruits, vegetables, dairy, and daily essentials at unbeatable prices.',
    shopNow: 'Shop Now',
    shopByCategories: 'Shop By Categories',
    todaysFreshPicks: "Today's Fresh Picks",
    showAll: 'Show All',
    showLess: 'Show Less',
    addToCart: 'Add to Cart',
    added: 'Added',
    bannerTitle: 'Fresh Fruits & Vegetables. Delivered Daily.',
    bannerDesc: 'We deliver everything you need straight to your door.',
    shopFreshProduce: 'Shop Fresh Produce',
    promo1Title: '20% OFF Your First Order',
    promo1Desc: 'Apply code FRESH20 in your cart for instant savings on farm-fresh essentials.',
    promo2Title: 'Free Delivery on Orders Over $50',
    promo2Desc: 'Stock up on your weekly groceries and save more with zero delivery charges.',
    promo3Title: 'Fresh Groceries for Your Family, Without hassle.',
    promo3Desc: 'We deliver everything you need straight to your door.',
    trendingItems: 'Trending Items',
    popularProducts: 'Popular Products',
    allTab: 'All',
    saleFilterLabel: 'Showing Sale Items',
    clearFilter: 'Clear Filter',
    aboutTitle: 'Rooted in Local Farms, Delivered With Care',
    policyFaqTitle: 'Store Policy & Frequently Asked Questions',
    contactTitle: 'Need Help? Reach FreshMart Support',
    contactSubtitle:
      'Questions about an order, farm sourcing, or bulk family deliveries? Send us a note and our local team responds within 30 minutes.',
    backToTop: 'Back to top',
  },
  id: {
    searchPlaceholder: 'Cari Kebutuhan Harian...',
    wishlist: 'Favorit',
    cart: 'Keranjang',
    navShop: 'Belanja',
    navCategories: 'Kategori',
    navSale: 'Promo',
    navAbout: 'Tentang',
    navPolicy: 'Kebijakan',
    navFaqs: 'FAQ',
    navHelp: 'Bantuan & Kontak',
    heroBadge: 'Kirim Hari Ini',
    heroDesc:
      'Belanja ribuan buah, sayuran segar langsung dari kebun, produk susu, dan kebutuhan harian dengan harga terbaik.',
    shopNow: 'Belanja Sekarang',
    shopByCategories: 'Belanja Berdasarkan Kategori',
    todaysFreshPicks: 'Pilihan Segar Hari Ini',
    showAll: 'Lihat Semua',
    showLess: 'Lebih Sedikit',
    addToCart: 'Tambah',
    added: 'Ditambahkan',
    bannerTitle: 'Buah & Sayuran Segar. Diantar Setiap Hari.',
    bannerDesc: 'Kami mengantarkan semua kebutuhan dapur langsung ke pintu rumah Anda.',
    shopFreshProduce: 'Belanja Hasil Kebun',
    promo1Title: 'Diskon 20% Pesanan Pertama',
    promo1Desc: 'Gunakan kode FRESH20 di keranjang untuk hemat langsung produk segar.',
    promo2Title: 'Gratis Ongkir Belanja Di Atas $50',
    promo2Desc: 'Stok belanja mingguan lebih hemat tanpa biaya pengiriman.',
    promo3Title: 'Belanja Segar untuk Keluarga, Tanpa Repot.',
    promo3Desc: 'Kami antarkan semua kebutuhan segar langsung ke rumah Anda.',
    trendingItems: 'Produk Populer Saat Ini',
    popularProducts: 'Produk Terlaris',
    allTab: 'Semua',
    saleFilterLabel: 'Menampilkan Produk Promo',
    clearFilter: 'Reset Filter',
    aboutTitle: 'Langsung dari Petani Lokal, Dikirim Penuh Perhatian',
    policyFaqTitle: 'Kebijakan Toko & Pertanyaan Umum',
    contactTitle: 'Butuh Bantuan? Hubungi Tim FreshMart',
    contactSubtitle:
      'Ada pertanyaan tentang pesanan, asal produk kebun, atau pengiriman keluarga? Kirim pesan dan tim kami merespons dalam 30 menit.',
    backToTop: 'Kembali ke atas',
  },
} as const;
