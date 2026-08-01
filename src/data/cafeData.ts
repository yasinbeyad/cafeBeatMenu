import { Category, Product, CafeInfo } from '../types';

export const CAFE_INFO: CafeInfo = {
  name: 'کافه بیت (Cafe Beat)',
  tagline: 'عطر قهوه تازه، ریتم لحظه‌های ماندگار',
  logo: '☕️',
  address: 'تهران، خیابان ولیعصر، بالاتر از پارک ملت، نبش کوچه بنفشه، پلاک ۱۲',
  phone: '۰۲۱-۲۲۸۸۴۴۶۶',
  wifiName: 'Cafe_Beat_Guest',
  wifiPass: 'cafebeat2026',
  instagram: '@cafe_beat_official',
  workingHours: 'همه روزه از ساعت ۸:۰۰ صبح الی ۲۳:۳۰ شب',
  tableCount: 20
};

export const CATEGORIES: Category[] = [
  {
    id: 'all',
    name: 'همه محصولات',
    icon: 'Sparkles',
    description: 'مشاهده کل آیتم‌های منو'
  },
  {
    id: 'hot-coffee',
    name: 'قهوه گرم',
    icon: 'Coffee',
    description: 'اسپرسو و نوشیدنی‌های برپایه اسپرسو گرم',
    badge: 'داغ'
  },
  {
    id: 'cold-coffee',
    name: 'قهوه سرد و آیس',
    icon: 'IceCream2',
    description: 'آیس لاتە، فرپوچینو و کلد برو خنک',
    badge: 'محبوب'
  },
  {
    id: 'tea-herbal',
    name: 'چای و دمنوش',
    icon: 'CupSoda',
    description: 'چای تخصصی، دمنوش‌های آرام‌بخش و ماسالا'
  },
  {
    id: 'shakes-smoothies',
    name: 'شیک و اسموتی',
    icon: 'Milk',
    description: 'شیک نوتلا، اسموتی میوه‌ای تازه و گلاسه'
  },
  {
    id: 'desserts',
    name: 'کیک و دسر',
    icon: 'Cake',
    description: 'چیزکیک، وافل، کروسان تازه پخت روز'
  },
  {
    id: 'breakfast',
    name: 'صبحانه و غذا',
    icon: 'UtensilsCrossed',
    description: 'املت ایرانی، تست آووکادو، پنی‌نی'
  }
];

export const PRODUCTS: Product[] = [
  // --- HOT COFFEE ---
  {
    id: 'p1',
    name: 'اسپرسو دوبل تخصصی',
    categoryId: 'hot-coffee',
    categoryName: 'قهوه گرم',
    description: 'ترکیب ۱۰۰٪ عربیکا کلمبیا با عصاره‌گیری استاندارد عصاره طعم‌دار شکلاتی و آجیلی',
    price: 85000,
    discountPrice: 72000,
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    popular: true,
    isOffer: true,
    tags: ['دانه عربیکا', 'عصاره‌گیری غلیظ'],
    prepTime: '۵ دقیقه',
    calories: 10
  },
  {
    id: 'p2',
    name: 'کاپوچینو ایتالیایی',
    categoryId: 'hot-coffee',
    categoryName: 'قهوه گرم',
    description: 'اسپرسو سینگل همراه با شیر بخار داده شده و پودر کاکائو غلیظ سوئیسی',
    price: 110000,
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    popular: true,
    tags: ['فوم شیر لطیف', 'پودر دارچین/کاکائو'],
    prepTime: '۷ دقیقه',
    calories: 120
  },
  {
    id: 'p3',
    name: 'کارامل ماکیاتو ویژه',
    categoryId: 'hot-coffee',
    categoryName: 'قهوه گرم',
    description: 'لایه‌های شیر گرم، عصاره وانیل دست‌ساز، اسپرسو غلیظ و سس کارامل کشدار',
    price: 135000,
    discountPrice: 115000,
    image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    popular: true,
    isOffer: true,
    tags: ['طعم شیرین و کاراملی', 'پرفروش'],
    prepTime: '۸ دقیقه',
    calories: 210
  },
  {
    id: 'p4',
    name: 'کافه موکا فندقی',
    categoryId: 'hot-coffee',
    categoryName: 'قهوه گرم',
    description: 'ترکیب اسپرسو، شکلات بلژیکی گرم، شیر و طعم‌دهنده فندق با خامه فرم گرفته',
    price: 140000,
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=800&q=80',
    rating: 4.7,
    tags: ['شکلاتی', 'خامه‌ای'],
    prepTime: '۸ دقیقه',
    calories: 260
  },
  {
    id: 'p5',
    name: 'لاته آرت وانیلی',
    categoryId: 'hot-coffee',
    categoryName: 'قهوه گرم',
    description: 'اسپرسو تخصصی با شیر ابریشمی و طراحی روز لاته آرت بارستا',
    price: 125000,
    image: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    tags: ['طراحی آرت', 'ملایم'],
    prepTime: '۷ دقیقه',
    calories: 150
  },

  // --- COLD COFFEE ---
  {
    id: 'p6',
    name: 'آیس لاته زعفرانی',
    categoryId: 'cold-coffee',
    categoryName: 'قهوه سرد و آیس',
    description: 'اسپرسو، شیر خنک، عصاره زعفران اصیل ایرانی، تکه‌های یخ و شربت عسل',
    price: 145000,
    discountPrice: 120000,
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    popular: true,
    isOffer: true,
    tags: ['امضای کافه', 'زعفرانی و معطر'],
    prepTime: '۶ دقیقه',
    calories: 180
  },
  {
    id: 'p7',
    name: 'آیس کارامل ماکیاتو',
    categoryId: 'cold-coffee',
    categoryName: 'قهوه سرد و آیس',
    description: 'اسپرسو، شیر سرد، سس کارامل دست‌ساز و یخ خرد شده',
    price: 138000,
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    tags: ['خنک و دلچسب', 'شیرین'],
    prepTime: '۶ دقیقه',
    calories: 190
  },
  {
    id: 'p8',
    name: 'کلد برو نیتروژنی (قهوه سرد دم)',
    categoryId: 'cold-coffee',
    categoryName: 'قهوه سرد و آیس',
    description: 'عصاره‌گیری ۱۶ ساعته با آب سرد، بافت کرمی و فوم مخملی بدون اضافه کردن شیر',
    price: 130000,
    discountPrice: 110000,
    image: 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    isOffer: true,
    tags: ['کافئین بالا', 'بدون شکر'],
    prepTime: '۳ دقیقه',
    calories: 15
  },

  // --- TEA & HERBAL ---
  {
    id: 'p9',
    name: 'چای ماسالا هندی اصل',
    categoryId: 'tea-herbal',
    categoryName: 'چای و دمنوش',
    description: 'ترکیب دارچین، زنجبیل، هل سبز، میخک و شیر گرم همراه با عسل طبیعی',
    price: 115000,
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    popular: true,
    tags: ['گرم‌کننده', 'مقوی و ادویه‌ای'],
    prepTime: '۸ دقیقه',
    calories: 140
  },
  {
    id: 'p10',
    name: 'دمنوش آرام‌بخش گل‌گاوزبان و لیمو',
    categoryId: 'tea-herbal',
    categoryName: 'چای و دمنوش',
    description: 'ترکیب گل‌گاوزبان، سنبل‌الطیب، لیموعمانی و نبات زعفرانی در قوری پیرکس',
    price: 105000,
    discountPrice: 88000,
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    isOffer: true,
    tags: ['آرام‌بخش', 'طبیعی'],
    prepTime: '۱۰ دقیقه',
    calories: 45
  },

  // --- SHAKES & SMOOTHIES ---
  {
    id: 'p11',
    name: 'شیک نوتلا فندق فرپو',
    categoryId: 'shakes-smoothies',
    categoryName: 'شیک و اسموتی',
    description: 'بستنی وانیلی پریمیم، شکلات نوتلا اصل، مغز فندق بو داده و شوکو پارس غلیظ',
    price: 165000,
    discountPrice: 139000,
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    popular: true,
    isOffer: true,
    tags: ['نوتلا اصل', 'پرطرفدارترین'],
    prepTime: '۱۰ دقیقه',
    calories: 420
  },
  {
    id: 'p12',
    name: 'اسموتی استوایی مانگو بلوبری',
    categoryId: 'shakes-smoothies',
    categoryName: 'شیک و اسموتی',
    description: 'پوره انبه طبیعی، بلوبری تازه‌جوش، آب پرتقال خالص و دانه‌های چیا',
    price: 150000,
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    tags: ['۱۰۰٪ میوه‌ای', 'ویتامینه'],
    prepTime: '۸ دقیقه',
    calories: 190
  },

  // --- DESSERTS ---
  {
    id: 'p13',
    name: 'چیزکیک نیویورکی با سس توت‌فرنگی',
    categoryId: 'desserts',
    categoryName: 'کیک و دسر',
    description: 'بافت تنوری کرمی و غلیظ همراه با کراست بیسکویتی دایجستیو و سس توت‌فرنگی طبیعی',
    price: 140000,
    discountPrice: 119000,
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    popular: true,
    isOffer: true,
    tags: ['پخت روز', 'کرمی و خوش‌طعم'],
    prepTime: '۳ دقیقه',
    calories: 380
  },
  {
    id: 'p14',
    name: 'کروسان شکلاتی داغ',
    categoryId: 'desserts',
    categoryName: 'کیک و دسر',
    description: 'کروسان فرانسوی ترد و لایه‌ای گرم شده با مغز شکلات فندقی مذاب',
    price: 110000,
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    tags: ['فرانسوی', 'داغ و ترد'],
    prepTime: '۵ دقیقه',
    calories: 320
  },

  // --- BREAKFAST & FOOD ---
  {
    id: 'p15',
    name: 'تست آووکادو و تخم‌مرغ بن Think',
    categoryId: 'breakfast',
    categoryName: 'صبحانه و غذا',
    description: 'نان پروتئینی تست شده، آووکادو له شده با لیمو ترش، تخم‌مرغ عسلی و گوجه گیلاسی',
    price: 185000,
    discountPrice: 159000,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    popular: true,
    isOffer: true,
    tags: ['رژیمی و سالم', 'پروتئینی'],
    prepTime: '۱۵ دقیقه',
    calories: 310
  },
  {
    id: 'p16',
    name: 'املت ایرانی مخصوص با نان سنگک',
    categoryId: 'breakfast',
    categoryName: 'صبحانه و غذا',
    description: 'رب گوجه سرخ‌شده با کره محلی، ۳ عدد تخم‌مرغ تازه، فلفل دلمه‌ای، نان سنگک داغ و سبزی خوردن',
    price: 145000,
    image: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    tags: ['سنتی و داغ', 'همراه سبزی و نان'],
    prepTime: '۱۲ دقیقه',
    calories: 410
  }
];
