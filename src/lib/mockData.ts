/**
 * Mock data — used as fallback when the backend API is unavailable.
 * All components that fetch data should import from here on error.
 */

import type { ApiProduct } from "@/hooks/useProducts";
import type { Category } from "@/hooks/useCategories";
import type { ProductType } from "@/hooks/useProductTypes";
import type { BannerPage } from "@/hooks/useBannerPages";
import type { HeroBanner, AdsBanner } from "@/types/banner";
import type { Blog } from "@/components/home/LatestBlogs";
import type { FullProduct, IReview } from "@/hooks/useProductBySlug";

// ─── Image helpers ────────────────────────────────────────────────────────────
const img = (seed: string, w = 400, h = 400) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`;

const NOW = "2025-01-01T00:00:00.000Z";

// ─── BANNER PAGES ─────────────────────────────────────────────────────────────
export const MOCK_BANNER_PAGES: BannerPage[] = [
  {
    _id: "bp1",
    name: "Home 1",
    title: "Healthcare Home",
    slug: "home-1",
    description: "Healthcare product home page",
  },
  {
    _id: "bp2",
    name: "Home 2",
    title: "Beauty Home",
    slug: "home-2",
    description: "Beauty product home page",
  },
];

// ─── HERO BANNERS ─────────────────────────────────────────────────────────────
export const MOCK_HERO_BANNERS: HeroBanner[] = [
  {
    _id: "hb1",
    name: "Summer Sale",
    discount: "UP TO 50% OFF",
    title: "Premium Healthcare Products For Your Family",
    description:
      "Shop the best medical equipment, personal care items, and wellness products at unbeatable prices.",
    buttonTitle: "Shop Now",
    buttonHref: "/shop",
    startFrom: 1,
    image: img("hero1", 1400, 700),
    bannerType: "hero-banner",
    bannerPage: "home-1",
    bgColor: "#05535c",
    textColor: "#ffffff",
    weight: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "hb2",
    name: "New Arrivals",
    discount: "UP TO 30% OFF",
    title: "Advanced Medical Devices & Diagnostic Tools",
    description:
      "Monitor your health at home with our range of professional-grade diagnostic equipment.",
    buttonTitle: "Explore",
    buttonHref: "/shop",
    startFrom: 2,
    image: img("hero2", 1400, 700),
    bannerType: "hero-banner",
    bannerPage: "home-1",
    bgColor: "#1e3a5f",
    textColor: "#ffffff",
    weight: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "hb3",
    name: "Trending Now",
    discount: "SAVE UP TO 40%",
    title: "Wellness & Personal Care Essentials",
    description:
      "Everything you need to maintain a healthy lifestyle — vitamins, supplements, and more.",
    buttonTitle: "View Deals",
    buttonHref: "/shop",
    startFrom: 3,
    image: img("hero3", 1400, 700),
    bannerType: "hero-banner",
    bannerPage: "home-1",
    bgColor: "#3d1a5c",
    textColor: "#ffffff",
    weight: 3,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "hb4",
    name: "Beauty Week",
    discount: "40% OFF TODAY",
    title: "Luxury Beauty & Skincare Collections",
    description:
      "Discover premium skincare, makeup, and beauty products crafted for every skin type.",
    buttonTitle: "Shop Beauty",
    buttonHref: "/shop",
    startFrom: 1,
    image: img("hero4", 1400, 700),
    bannerType: "hero-banner",
    bannerPage: "home-2",
    bgColor: "#4a1942",
    textColor: "#ffffff",
    weight: 1,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "hb5",
    name: "Glow Up",
    discount: "BUY 2 GET 1 FREE",
    title: "Natural Ingredients, Radiant Results",
    description:
      "Explore our curated range of organic and natural beauty essentials for a healthy glow.",
    buttonTitle: "Discover",
    buttonHref: "/shop",
    startFrom: 2,
    image: img("hero5", 1400, 700),
    bannerType: "hero-banner",
    bannerPage: "home-2",
    bgColor: "#b5426b",
    textColor: "#ffffff",
    weight: 2,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export function getMockHeroBanners(pageSlug: string): HeroBanner[] {
  return MOCK_HERO_BANNERS.filter((b) => b.bannerPage === pageSlug);
}

// ─── PRODUCT TYPES ────────────────────────────────────────────────────────────
export const MOCK_PRODUCT_TYPES: ProductType[] = [
  {
    _id: "pt1",
    name: "Best Selling",
    slug: "best-selling",
    title: "Best Selling Products",
    isActive: true,
    displayOrder: 1,
    bgColor: "#e8f5f7",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt2",
    name: "Top Selling",
    slug: "top-selling-products",
    title: "Top Selling This Week",
    isActive: true,
    displayOrder: 2,
    bgColor: "#f0f4ff",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt3",
    name: "Newly Launched",
    slug: "newly-lunch-products",
    title: "Newly Launched Products",
    isActive: true,
    displayOrder: 3,
    bgColor: "#FFEB69",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt4",
    name: "Beauty Products",
    slug: "beauty-products",
    title: "Beauty & Skincare",
    isActive: true,
    displayOrder: 4,
    bgColor: "#ffeff6",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt5",
    name: "Limited Time Offer",
    slug: "limited-time-offer",
    title: "Hot Deals This Week",
    isActive: true,
    displayOrder: 5,
    bgColor: "#fff3e0",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt6",
    name: "Today's Top Offer",
    slug: "todays-top-offer",
    title: "Today's Best Deals",
    isActive: true,
    displayOrder: 6,
    bgColor: "#ffeff6",
    productBasesBg: { beauty: "#ffeff6" },
    bannerPages: ["home-2"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt7",
    name: "Most Loved",
    slug: "most-loved-products",
    title: "Most Loved Products",
    isActive: true,
    displayOrder: 7,
    bgColor: "#ffeff6",
    productBasesBg: { beauty: "#ffeff6" },
    bannerPages: ["home-2"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt8",
    name: "Beauty Care",
    slug: "beauty-care-products",
    title: "Beauty Care Essentials",
    isActive: true,
    displayOrder: 8,
    bgColor: "#ffeff6",
    productBasesBg: { beauty: "#ffeff6" },
    bannerPages: ["home-2"],
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "pt9",
    name: "Discounted",
    slug: "discounted-products",
    title: "Special Discounts",
    isActive: true,
    displayOrder: 9,
    bgColor: "#fdf0f0",
    bannerPages: ["home-1"],
    createdAt: NOW,
    updatedAt: NOW,
  },
];

// ─── CATEGORIES ───────────────────────────────────────────────────────────────
export const MOCK_CATEGORIES: Category[] = [
  {
    _id: "cat1",
    name: "Blood Pressure",
    slug: "blood-pressure",
    image: img("cat1", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 24,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat2",
    name: "Thermometers",
    slug: "thermometers",
    image: img("cat2", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 18,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat3",
    name: "Pulse Oximeters",
    slug: "pulse-oximeters",
    image: img("cat3", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 12,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat4",
    name: "First Aid",
    slug: "first-aid",
    image: img("cat4", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 32,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat5",
    name: "Vitamins & Supplements",
    slug: "vitamins-supplements",
    image: img("cat5", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 45,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat6",
    name: "Skincare",
    slug: "skincare",
    image: img("cat6", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 38,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat7",
    name: "Personal Hygiene",
    slug: "personal-hygiene",
    image: img("cat7", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 27,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat8",
    name: "Mobility Aids",
    slug: "mobility-aids",
    image: img("cat8", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 15,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat9",
    name: "Baby Care",
    slug: "baby-care",
    image: img("cat9", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 22,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat10",
    name: "Eye Care",
    slug: "eye-care",
    image: img("cat10", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 14,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat11",
    name: "Dental Care",
    slug: "dental-care",
    image: img("cat11", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 19,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat12",
    name: "Fitness Equipment",
    slug: "fitness-equipment",
    image: img("cat12", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 33,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat13",
    name: "Hair Care",
    slug: "hair-care",
    image: img("cat13", 200, 200),
    isActive: true,
    isFavorite: false,
    productCount: 28,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat14",
    name: "Face Wash",
    slug: "face-wash",
    image: img("cat14", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 21,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat15",
    name: "Lip Care",
    slug: "lip-care",
    image: img("cat15", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 17,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    _id: "cat16",
    name: "Serums & Oils",
    slug: "serums-oils",
    image: img("cat16", 200, 200),
    isActive: true,
    isFavorite: true,
    productCount: 26,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const MOCK_BEAUTY_CATEGORIES: Category[] = MOCK_CATEGORIES.filter((c) =>
  ["skincare", "hair-care", "face-wash", "lip-care", "serums-oils"].includes(
    c.slug,
  ),
);

// ─── BRANDS ───────────────────────────────────────────────────────────────────
export interface MockBrand {
  _id: string;
  name: string;
  slug: string;
  image?: string;
  productBase?: any;
  isFeatured?: boolean;
}

export const MOCK_BRANDS: MockBrand[] = [
  {
    _id: "br1",
    name: "NovaDerm",
    slug: "novaderm",
    image: img("brand1", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: true,
  },
  {
    _id: "br2",
    name: "PureGlow",
    slug: "pureglow",
    image: img("brand2", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br3",
    name: "AquaLux",
    slug: "aqualux",
    image: img("brand3", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br4",
    name: "SkinEssence",
    slug: "skinessence",
    image: img("brand4", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br5",
    name: "VelvetRose",
    slug: "velvetrose",
    image: img("brand5", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br6",
    name: "LumaBliss",
    slug: "lumabliss",
    image: img("brand6", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br7",
    name: "ClearSkin",
    slug: "clearskin",
    image: img("brand7", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
  {
    _id: "br8",
    name: "OrganicLeaf",
    slug: "organicleaf",
    image: img("brand8", 150, 80),
    productBase: { _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty" },
    isFeatured: false,
  },
];

export const MOCK_FEATURED_BRAND = MOCK_BRANDS.find((b) => b.isFeatured);
export const MOCK_NON_FEATURED_BRANDS = MOCK_BRANDS.filter((b) => !b.isFeatured);

// ─── PRODUCTS ─────────────────────────────────────────────────────────────────

function makeProduct(
  id: number,
  name: string,
  price: number,
  discount: number,
  typeSlug: string,
  typeName: string,
  category: string,
  rating: number,
  reviews: number,
  bg?: string,
): ApiProduct {
  return {
    _id: `prod${id}`,
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    price,
    discountPercentage: discount,
    image: img(`prod${id}`, 400, 400),
    images: [img(`prod${id}`, 400, 400), img(`prod${id}b`, 400, 400)],
    averageRating: rating,
    numReviews: reviews,
    description: `High-quality ${name.toLowerCase()} for everyday wellness and care. Trusted by thousands of customers worldwide.`,
    stock: Math.floor(Math.random() * 100) + 10,
    productType: { _id: `pt-${typeSlug}`, name: typeName, type: typeSlug },
    brand: { name: MOCK_BRANDS[id % MOCK_BRANDS.length].name },
    category: { name: category },
    colors: [
      { name: "Default", value: "#000000", slug: "default" },
    ],
    sizes: [],
    bg: bg || undefined,
  };
}

// Healthcare / home-1 products
const HEALTHCARE_PRODUCTS: ApiProduct[] = [
  makeProduct(1, "Digital Blood Pressure Monitor", 49.99, 20, "best-selling", "Best Selling", "Blood Pressure", 4.8, 312),
  makeProduct(2, "Infrared Ear Thermometer", 29.99, 15, "best-selling", "Best Selling", "Thermometers", 4.7, 245),
  makeProduct(3, "Pulse Oximeter Pro", 24.99, 10, "best-selling", "Best Selling", "Pulse Oximeters", 4.9, 189),
  makeProduct(4, "Digital Stethoscope", 89.99, 25, "best-selling", "Best Selling", "Medical Devices", 4.6, 98),
  makeProduct(5, "First Aid Kit Deluxe", 34.99, 0, "best-selling", "Best Selling", "First Aid", 4.8, 421),
  makeProduct(6, "Glucometer Kit", 44.99, 30, "best-selling", "Best Selling", "Blood Sugar", 4.7, 156),
  makeProduct(7, "Multivitamin Complex", 19.99, 10, "best-selling", "Best Selling", "Vitamins", 4.5, 534),
  makeProduct(8, "Omega-3 Fish Oil Capsules", 22.99, 0, "best-selling", "Best Selling", "Supplements", 4.6, 287),
  makeProduct(9, "Heating Pad Electric", 39.99, 20, "best-selling", "Best Selling", "Pain Relief", 4.4, 178),
  makeProduct(10, "Compression Knee Support", 18.99, 15, "best-selling", "Best Selling", "Mobility Aids", 4.7, 203),

  makeProduct(11, "Blood Glucose Test Strips", 14.99, 5, "top-selling-products", "Top Selling", "Blood Sugar", 4.8, 612),
  makeProduct(12, "Alcohol Hand Sanitizer 500ml", 9.99, 0, "top-selling-products", "Top Selling", "Personal Hygiene", 4.5, 823),
  makeProduct(13, "N95 Face Mask Pack of 10", 12.99, 0, "top-selling-products", "Top Selling", "Personal Hygiene", 4.6, 445),
  makeProduct(14, "Digital Scale BMI Monitor", 59.99, 20, "top-selling-products", "Top Selling", "Fitness Equipment", 4.7, 234),
  makeProduct(15, "Portable Nebulizer", 54.99, 15, "top-selling-products", "Top Selling", "Respiratory Care", 4.8, 167),
  makeProduct(16, "Vitamin C Effervescent Tablets", 11.99, 0, "top-selling-products", "Top Selling", "Vitamins", 4.6, 391),
  makeProduct(17, "Foam Cervical Collar", 16.99, 10, "top-selling-products", "Top Selling", "Mobility Aids", 4.3, 89),
  makeProduct(18, "Baby Digital Thermometer", 21.99, 20, "top-selling-products", "Top Selling", "Baby Care", 4.9, 347),
  makeProduct(19, "Reusable Ice Pack Set", 13.99, 0, "top-selling-products", "Top Selling", "Pain Relief", 4.5, 218),
  makeProduct(20, "Saline Nasal Spray", 8.99, 0, "top-selling-products", "Top Selling", "Respiratory Care", 4.4, 276),
  makeProduct(21, "Elastic Ankle Support", 12.99, 10, "top-selling-products", "Top Selling", "Mobility Aids", 4.6, 193),
  makeProduct(22, "Oral Rehydration Salts", 7.99, 0, "top-selling-products", "Top Selling", "First Aid", 4.5, 308),
  makeProduct(23, "Probiotic Supplement", 24.99, 15, "top-selling-products", "Top Selling", "Supplements", 4.7, 412),
  makeProduct(24, "Ear Drops Soothing Formula", 9.99, 0, "top-selling-products", "Top Selling", "Ear Care", 4.4, 145),
  makeProduct(25, "Advanced Eye Drops", 11.99, 5, "top-selling-products", "Top Selling", "Eye Care", 4.6, 228),

  makeProduct(26, "Smart Fitness Band", 79.99, 25, "newly-lunch-products", "Newly Launched", "Fitness Equipment", 4.5, 67),
  makeProduct(27, "Acupressure Mat & Pillow Set", 44.99, 10, "newly-lunch-products", "Newly Launched", "Pain Relief", 4.3, 43),
  makeProduct(28, "Automatic Wrist BP Monitor", 64.99, 20, "newly-lunch-products", "Newly Launched", "Blood Pressure", 4.7, 89),
  makeProduct(29, "UVC Phone Sanitizer Box", 49.99, 0, "newly-lunch-products", "Newly Launched", "Personal Hygiene", 4.2, 34),
  makeProduct(30, "Posture Corrector Brace", 29.99, 15, "newly-lunch-products", "Newly Launched", "Mobility Aids", 4.4, 56),
  makeProduct(31, "Infrared Body Massager", 69.99, 20, "newly-lunch-products", "Newly Launched", "Fitness Equipment", 4.6, 78),
  makeProduct(32, "Smart Pill Organizer", 34.99, 0, "newly-lunch-products", "Newly Launched", "Medical Devices", 4.5, 45),
  makeProduct(33, "Portable Spirometer", 39.99, 10, "newly-lunch-products", "Newly Launched", "Respiratory Care", 4.3, 29),
  makeProduct(34, "Wireless Hearing Amplifier", 89.99, 15, "newly-lunch-products", "Newly Launched", "Ear Care", 4.4, 52),
  makeProduct(35, "EMS Muscle Stimulator", 54.99, 25, "newly-lunch-products", "Newly Launched", "Fitness Equipment", 4.2, 38),

  makeProduct(36, "Digital Forehead Thermometer", 27.99, 30, "limited-time-offer", "Limited Time Offer", "Thermometers", 4.8, 534),
  makeProduct(37, "Resistance Bands Set", 19.99, 40, "limited-time-offer", "Limited Time Offer", "Fitness Equipment", 4.6, 312),
  makeProduct(38, "Antioxidant Supplement Pack", 29.99, 35, "limited-time-offer", "Limited Time Offer", "Supplements", 4.7, 198),
  makeProduct(39, "Orthopedic Insoles Pair", 16.99, 30, "limited-time-offer", "Limited Time Offer", "Mobility Aids", 4.5, 267),
  makeProduct(40, "Cold & Flu Relief Kit", 22.99, 25, "limited-time-offer", "Limited Time Offer", "First Aid", 4.4, 143),
  makeProduct(41, "Electric Toothbrush Pro", 49.99, 45, "limited-time-offer", "Limited Time Offer", "Dental Care", 4.8, 389),
  makeProduct(42, "UV Water Purifier Bottle", 44.99, 30, "limited-time-offer", "Limited Time Offer", "Personal Hygiene", 4.3, 87),
  makeProduct(43, "Collagen Peptides Powder", 34.99, 25, "limited-time-offer", "Limited Time Offer", "Supplements", 4.6, 216),

  makeProduct(44, "Magnesium Citrate Tablets", 14.99, 10, "discounted-products", "Discounted", "Supplements", 4.5, 178),
  makeProduct(45, "Zinc & Vitamin C Lozenges", 10.99, 20, "discounted-products", "Discounted", "Vitamins", 4.4, 234),
  makeProduct(46, "Hot Water Bottle Classic", 12.99, 15, "discounted-products", "Discounted", "Pain Relief", 4.6, 312),
  makeProduct(47, "Tongue Cleaner Set", 8.99, 25, "discounted-products", "Discounted", "Dental Care", 4.3, 89),
  makeProduct(48, "Bamboo Toothbrush Pack", 9.99, 30, "discounted-products", "Discounted", "Dental Care", 4.7, 445),
  makeProduct(49, "Disposable Gloves Box", 7.99, 10, "discounted-products", "Discounted", "Personal Hygiene", 4.2, 156),
];

// Beauty products for home-2
const BEAUTY_PRODUCTS: ApiProduct[] = [
  makeProduct(101, "Vitamin C Brightening Serum", 38.99, 20, "beauty-products", "Beauty Products", "Skincare", 4.8, 423, "#ffeff6"),
  makeProduct(102, "Hydrating Rose Face Cream", 42.99, 15, "beauty-products", "Beauty Products", "Skincare", 4.7, 356, "#ffeff6"),
  makeProduct(103, "Retinol Anti-Aging Night Cream", 54.99, 10, "beauty-products", "Beauty Products", "Skincare", 4.9, 289, "#ffeff6"),
  makeProduct(104, "Micellar Cleansing Water", 18.99, 5, "beauty-products", "Beauty Products", "Face Wash", 4.6, 512, "#ffeff6"),
  makeProduct(105, "SPF 50 Sunscreen Moisturizer", 29.99, 25, "beauty-products", "Beauty Products", "Skincare", 4.8, 678, "#ffeff6"),
  makeProduct(106, "Argan Oil Hair Serum", 24.99, 20, "beauty-products", "Beauty Products", "Hair Care", 4.7, 234, "#ffeff6"),
  makeProduct(107, "Charcoal Peel-Off Face Mask", 16.99, 30, "beauty-products", "Beauty Products", "Skincare", 4.5, 389, "#ffeff6"),
  makeProduct(108, "Shea Butter Lip Balm Set", 12.99, 10, "beauty-products", "Beauty Products", "Lip Care", 4.8, 567, "#ffeff6"),

  makeProduct(109, "Hyaluronic Acid Plumping Serum", 45.99, 25, "todays-top-offer", "Today's Top Offer", "Skincare", 4.9, 312, "#ffeff6"),
  makeProduct(110, "Glycolic Acid Exfoliating Toner", 32.99, 20, "todays-top-offer", "Today's Top Offer", "Skincare", 4.7, 198, "#ffeff6"),
  makeProduct(111, "Niacinamide Pore Minimizer", 27.99, 30, "todays-top-offer", "Today's Top Offer", "Skincare", 4.8, 445, "#ffeff6"),
  makeProduct(112, "Collagen Boost Eye Cream", 48.99, 15, "todays-top-offer", "Today's Top Offer", "Skincare", 4.6, 167, "#ffeff6"),
  makeProduct(113, "AHA BHA Gentle Peeling Solution", 22.99, 35, "todays-top-offer", "Today's Top Offer", "Skincare", 4.7, 278, "#ffeff6"),
  makeProduct(114, "Ceramide Barrier Repair Cream", 39.99, 10, "todays-top-offer", "Today's Top Offer", "Skincare", 4.8, 334, "#ffeff6"),
  makeProduct(115, "Biotin Hair Growth Shampoo", 21.99, 20, "todays-top-offer", "Today's Top Offer", "Hair Care", 4.6, 289, "#ffeff6"),
  makeProduct(116, "Natural Tinted Lip Oil", 15.99, 25, "todays-top-offer", "Today's Top Offer", "Lip Care", 4.9, 456, "#ffeff6"),

  makeProduct(117, "Squalane Face Oil", 36.99, 15, "most-loved-products", "Most Loved", "Skincare", 4.9, 567, "#ffeff6"),
  makeProduct(118, "Peptide Firming Serum", 52.99, 20, "most-loved-products", "Most Loved", "Skincare", 4.8, 312, "#ffeff6"),
  makeProduct(119, "Oat Milk Sensitive Cleanser", 19.99, 10, "most-loved-products", "Most Loved", "Face Wash", 4.7, 423, "#ffeff6"),
  makeProduct(120, "Green Tea Antioxidant Toner", 23.99, 25, "most-loved-products", "Most Loved", "Skincare", 4.6, 289, "#ffeff6"),
  makeProduct(121, "Bakuchiol Natural Retinol Alt", 44.99, 15, "most-loved-products", "Most Loved", "Skincare", 4.8, 198, "#ffeff6"),
  makeProduct(122, "Rosehip Oil Radiance Booster", 31.99, 20, "most-loved-products", "Most Loved", "Serums & Oils", 4.9, 534, "#ffeff6"),
  makeProduct(123, "Hydrocolloid Acne Patches", 11.99, 30, "most-loved-products", "Most Loved", "Skincare", 4.7, 678, "#ffeff6"),
  makeProduct(124, "Kojic Acid Brightening Soap", 14.99, 25, "most-loved-products", "Most Loved", "Face Wash", 4.5, 345, "#ffeff6"),
  makeProduct(125, "Snail Mucin Essence", 28.99, 10, "most-loved-products", "Most Loved", "Skincare", 4.8, 412, "#ffeff6"),
  makeProduct(126, "Tranexamic Acid Dark Spot Serum", 41.99, 20, "most-loved-products", "Most Loved", "Skincare", 4.7, 234, "#ffeff6"),
  makeProduct(127, "Jojoba Bead Gentle Scrub", 17.99, 15, "most-loved-products", "Most Loved", "Skincare", 4.6, 289, "#ffeff6"),
  makeProduct(128, "Waterless Cleansing Balm", 26.99, 20, "most-loved-products", "Most Loved", "Face Wash", 4.8, 356, "#ffeff6"),
  makeProduct(129, "Azelaic Acid Brightener", 34.99, 25, "most-loved-products", "Most Loved", "Skincare", 4.7, 178, "#ffeff6"),
  makeProduct(130, "Mugwort Calming Ampoule", 29.99, 10, "most-loved-products", "Most Loved", "Skincare", 4.6, 267, "#ffeff6"),
  makeProduct(131, "Centella Asiatica Cica Cream", 33.99, 15, "most-loved-products", "Most Loved", "Skincare", 4.9, 445, "#ffeff6"),
  makeProduct(132, "Alpine Glacier Water Mist", 22.99, 20, "most-loved-products", "Most Loved", "Skincare", 4.5, 312, "#ffeff6"),
  makeProduct(133, "Lactic Acid Body Lotion", 24.99, 30, "most-loved-products", "Most Loved", "Skincare", 4.7, 389, "#ffeff6"),
  makeProduct(134, "Micellar Rose Water", 16.99, 10, "most-loved-products", "Most Loved", "Skincare", 4.6, 423, "#ffeff6"),

  makeProduct(135, "Moroccan Argan Shampoo", 20.99, 20, "beauty-care-products", "Beauty Care", "Hair Care", 4.7, 312, "#ffeff6"),
  makeProduct(136, "Deep Conditioning Hair Mask", 25.99, 15, "beauty-care-products", "Beauty Care", "Hair Care", 4.8, 234, "#ffeff6"),
  makeProduct(137, "Scalp Serum Growth Booster", 33.99, 25, "beauty-care-products", "Beauty Care", "Hair Care", 4.6, 178, "#ffeff6"),
  makeProduct(138, "Coconut Oil Hair Treatment", 18.99, 10, "beauty-care-products", "Beauty Care", "Hair Care", 4.9, 456, "#ffeff6"),
  makeProduct(139, "Volumizing Hair Mousse", 15.99, 20, "beauty-care-products", "Beauty Care", "Hair Care", 4.5, 289, "#ffeff6"),
  makeProduct(140, "Anti-Dandruff Shampoo", 14.99, 30, "beauty-care-products", "Beauty Care", "Hair Care", 4.6, 534, "#ffeff6"),
  makeProduct(141, "Heat Protectant Spray", 19.99, 15, "beauty-care-products", "Beauty Care", "Hair Care", 4.7, 345, "#ffeff6"),
  makeProduct(142, "Keratin Smoothing Serum", 27.99, 20, "beauty-care-products", "Beauty Care", "Hair Care", 4.8, 267, "#ffeff6"),
  makeProduct(143, "Lip Plumping Gloss Rose", 13.99, 25, "beauty-care-products", "Beauty Care", "Lip Care", 4.7, 423, "#ffeff6"),
  makeProduct(144, "Matte Liquid Lipstick Set", 22.99, 30, "beauty-care-products", "Beauty Care", "Lip Care", 4.8, 312, "#ffeff6"),
  makeProduct(145, "Overnight Lip Mask Berry", 11.99, 10, "beauty-care-products", "Beauty Care", "Lip Care", 4.9, 567, "#ffeff6"),
  makeProduct(146, "Vitamin E Lip Serum", 16.99, 20, "beauty-care-products", "Beauty Care", "Lip Care", 4.6, 234, "#ffeff6"),
  makeProduct(147, "Exfoliating Lip Sugar Scrub", 9.99, 15, "beauty-care-products", "Beauty Care", "Lip Care", 4.5, 389, "#ffeff6"),
  makeProduct(148, "Long-Lasting Lip Liner Kit", 18.99, 25, "beauty-care-products", "Beauty Care", "Lip Care", 4.7, 278, "#ffeff6"),
  makeProduct(149, "Tinted SPF Lip Balm", 12.99, 20, "beauty-care-products", "Beauty Care", "Lip Care", 4.8, 445, "#ffeff6"),
  makeProduct(150, "Collagen Lip Plumper Serum", 24.99, 30, "beauty-care-products", "Beauty Care", "Lip Care", 4.6, 198, "#ffeff6"),
  makeProduct(151, "Jojoba & Honey Lip Balm", 8.99, 10, "beauty-care-products", "Beauty Care", "Lip Care", 4.9, 612, "#ffeff6"),
  makeProduct(152, "Bold Color Lip Crayon Duo", 15.99, 15, "beauty-care-products", "Beauty Care", "Lip Care", 4.7, 334, "#ffeff6"),
];

const ALL_PRODUCTS = [...HEALTHCARE_PRODUCTS, ...BEAUTY_PRODUCTS];

export function getMockProductsByType(typeSlug: string, limit = 10): ApiProduct[] {
  const filtered = ALL_PRODUCTS.filter(
    (p) => p.productType?.type === typeSlug,
  );
  const results = filtered.length > 0 ? filtered : HEALTHCARE_PRODUCTS.slice(0, limit);
  return results.slice(0, limit);
}

export function getMockAllProducts(limit = 12): ApiProduct[] {
  return ALL_PRODUCTS.slice(0, limit);
}

// ─── BLOGS ────────────────────────────────────────────────────────────────────
export const MOCK_BLOGS: Blog[] = [
  {
    _id: "blog1",
    title: "5 Essential Tips for Monitoring Blood Pressure at Home",
    slug: "tips-for-monitoring-blood-pressure",
    previewImage: img("blog1", 800, 500),
    excerpt: "Learn how to accurately measure and track your blood pressure at home using digital monitors.",
    author: { _id: "a1", name: "Dr. Sarah Mitchell" },
    category: { _id: "bc1", name: "Health Tips" },
    createdAt: "2025-01-15T09:00:00.000Z",
    publishedAt: "2025-01-15T09:00:00.000Z",
    readTime: 5,
    views: 1240,
    commentsCount: 18,
  },
  {
    _id: "blog2",
    title: "The Complete Guide to Building a Home First Aid Kit",
    slug: "complete-guide-home-first-aid-kit",
    previewImage: img("blog2", 800, 500),
    excerpt: "Everything you need to know about stocking your home with essential first aid supplies.",
    author: { _id: "a2", name: "Dr. James Harrington" },
    category: { _id: "bc2", name: "First Aid" },
    createdAt: "2025-01-20T10:00:00.000Z",
    publishedAt: "2025-01-20T10:00:00.000Z",
    readTime: 7,
    views: 892,
    commentsCount: 12,
  },
  {
    _id: "blog3",
    title: "How to Choose the Right Pulse Oximeter for Your Needs",
    slug: "choosing-right-pulse-oximeter",
    previewImage: img("blog3", 800, 500),
    excerpt: "A buyer's guide to understanding pulse oximeter features and picking the best one for your household.",
    author: { _id: "a3", name: "Dr. Emily Chen" },
    category: { _id: "bc3", name: "Medical Devices" },
    createdAt: "2025-02-01T11:00:00.000Z",
    publishedAt: "2025-02-01T11:00:00.000Z",
    readTime: 6,
    views: 678,
    commentsCount: 9,
  },
  {
    _id: "blog4",
    title: "Top 10 Supplements for Boosting Your Immune System",
    slug: "top-supplements-immune-system",
    previewImage: img("blog4", 800, 500),
    excerpt: "Discover the most effective vitamins and supplements to help strengthen your body's natural defenses.",
    author: { _id: "a1", name: "Dr. Sarah Mitchell" },
    category: { _id: "bc4", name: "Nutrition" },
    createdAt: "2025-02-10T08:00:00.000Z",
    publishedAt: "2025-02-10T08:00:00.000Z",
    readTime: 8,
    views: 2134,
    commentsCount: 27,
  },
];

export const MOCK_BEAUTY_BLOGS: Blog[] = [
  {
    _id: "bblog1",
    title: "The Ultimate Skincare Routine for Glowing Skin",
    slug: "ultimate-skincare-routine-glowing-skin",
    previewImage: img("bblog1", 800, 500),
    excerpt: "Build a morning and evening skincare routine that delivers real, visible results for every skin type.",
    author: { _id: "ba1", name: "Sophie Laurent" },
    category: { _id: "bbc1", name: "Skincare" },
    createdAt: "2025-01-18T09:00:00.000Z",
    publishedAt: "2025-01-18T09:00:00.000Z",
    readTime: 6,
    views: 3456,
    commentsCount: 43,
  },
  {
    _id: "bblog2",
    title: "Serums vs Moisturizers: What's the Difference?",
    slug: "serums-vs-moisturizers-difference",
    previewImage: img("bblog2", 800, 500),
    excerpt: "Understanding when to use a serum versus a moisturizer can make all the difference in your skincare results.",
    author: { _id: "ba2", name: "Emma Williams" },
    category: { _id: "bbc1", name: "Skincare" },
    createdAt: "2025-01-25T10:00:00.000Z",
    publishedAt: "2025-01-25T10:00:00.000Z",
    readTime: 5,
    views: 2187,
    commentsCount: 31,
  },
  {
    _id: "bblog3",
    title: "Hair Care Secrets: How to Reduce Breakage and Boost Growth",
    slug: "hair-care-secrets-reduce-breakage",
    previewImage: img("bblog3", 800, 500),
    excerpt: "Expert-backed tips and product recommendations to help you achieve stronger, longer, healthier hair.",
    author: { _id: "ba3", name: "Anya Patel" },
    category: { _id: "bbc2", name: "Hair Care" },
    createdAt: "2025-02-03T11:00:00.000Z",
    publishedAt: "2025-02-03T11:00:00.000Z",
    readTime: 7,
    views: 1876,
    commentsCount: 24,
  },
  {
    _id: "bblog4",
    title: "Natural Beauty Ingredients You Should Try in 2025",
    slug: "natural-beauty-ingredients-2025",
    previewImage: img("bblog4", 800, 500),
    excerpt: "From bakuchiol to centella asiatica — these natural powerhouses are transforming skincare formulations.",
    author: { _id: "ba1", name: "Sophie Laurent" },
    category: { _id: "bbc3", name: "Beauty Trends" },
    createdAt: "2025-02-12T09:00:00.000Z",
    publishedAt: "2025-02-12T09:00:00.000Z",
    readTime: 6,
    views: 2643,
    commentsCount: 38,
  },
];

// ─── ADS BANNERS ──────────────────────────────────────────────────────────────
export const MOCK_ADS_BANNERS: AdsBanner[] = [
  {
    _id: "ab1",
    name: "Summer Wellness",
    title: "Up to 40% Off on Medical Devices",
    description: "Stock up on essential health monitoring devices at our biggest sale of the year.",
    discount: "40% OFF",
    image: img("ads1", 600, 400),
    buttonTitle: "Shop Now",
    buttonHref: "/shop",
    bgColor: "#e8f5f7",
    cardColor: "#ffffff",
    bannerType: "promotional",
    isActive: true,
    order: 1,
    productBases: [{ _id: "hc1", name: "healthcare", title: "healthcare", slug: "healthcare" }],
    productTypes: [{ _id: "trow1", name: "Two Row Banner", slug: "two-row-banner" }],
  },
  {
    _id: "ab2",
    name: "Health Essentials",
    title: "Complete Your Home Health Kit",
    description: "Everything from thermometers to first aid kits available at great prices.",
    discount: "25% OFF",
    image: img("ads2", 600, 400),
    buttonTitle: "View All",
    buttonHref: "/shop",
    bgColor: "#f0f4ff",
    cardColor: "#ffffff",
    bannerType: "promotional",
    isActive: true,
    order: 2,
    productBases: [{ _id: "hc1", name: "healthcare", title: "healthcare", slug: "healthcare" }],
    productTypes: [{ _id: "trow1", name: "Two Row Banner", slug: "tow-row-banner" }],
  },
  {
    _id: "ab3",
    name: "Beauty Launch",
    title: "Discover Our Newest Skincare Line",
    description: "Formulated with natural ingredients for a radiant, healthy glow every day.",
    discount: "NEW",
    image: img("ads3", 600, 800),
    buttonTitle: "Shop Beauty",
    buttonHref: "/shop",
    bgColor: "#fff0f5",
    cardColor: "#fff8fb",
    bannerType: "promotional",
    isActive: true,
    order: 1,
    productBases: [{ _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty", slug: "beauty" }],
    productTypes: [{ _id: "69b3a6f02f803b3d1e69f492", name: "Product Three Column Ads Banner", slug: "product-three-column-ads-banner" }],
  },
  {
    _id: "ab4",
    name: "Glow Collection",
    title: "Vitamin C Serums Starting at $19",
    description: "Brighten and even your skin tone with our best-selling vitamin C formula.",
    discount: "FROM $19",
    image: img("ads4", 600, 800),
    buttonTitle: "Shop Serums",
    buttonHref: "/shop",
    bgColor: "#fef9e7",
    cardColor: "#fffdf0",
    bannerType: "promotional",
    isActive: true,
    order: 2,
    productBases: [{ _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty", slug: "beauty" }],
    productTypes: [{ _id: "69b3a6f02f803b3d1e69f492", name: "Product Three Column Ads Banner", slug: "product-three-column-ads-banner" }],
  },
  {
    _id: "ab5",
    name: "Natural Botanicals",
    title: "Pure Botanical Extracts for Sensitive Skin",
    description: "Gentle, plant-powered formulas free from parabens, sulfates, and artificial dyes.",
    discount: "ORGANIC",
    image: img("ads5", 600, 800),
    buttonTitle: "Explore",
    buttonHref: "/shop",
    bgColor: "#f0fdf4",
    cardColor: "#f8fff9",
    bannerType: "promotional",
    isActive: true,
    order: 3,
    productBases: [{ _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty", slug: "beauty" }],
    productTypes: [{ _id: "69b3a6f02f803b3d1e69f492", name: "Product Three Column Ads Banner", slug: "product-three-column-ads-banner" }],
  },
  {
    _id: "ab6",
    name: "Luxury Routine",
    title: "Complete Your Luxury Beauty Routine",
    description: "Pair our best-selling serums with our new hydrating mist for the ultimate skincare experience.",
    discount: "BUNDLE DEAL",
    image: img("ads6", 700, 500),
    buttonTitle: "Build Bundle",
    buttonHref: "/shop",
    bgColor: "#fdf2f8",
    cardColor: "rgba(255,255,255,0.95)",
    bannerType: "promotional",
    isActive: true,
    order: 1,
    productBases: [{ _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty", slug: "beauty" }],
    productTypes: [{ _id: "two-col1", name: "Product Two Column Ads Banner", slug: "product-two-column-ads-banner" }],
  },
  {
    _id: "ab7",
    name: "SPF Protection",
    title: "Sun Protection That Works As Hard As You Do",
    description: "Lightweight, non-greasy SPF 50 formulas suitable for all skin tones and types.",
    discount: "ESSENTIAL",
    image: img("ads7", 700, 500),
    buttonTitle: "Shop SPF",
    buttonHref: "/shop",
    bgColor: "#fffbeb",
    cardColor: "rgba(255,255,255,0.95)",
    bannerType: "promotional",
    isActive: true,
    order: 2,
    productBases: [{ _id: "69a663a850f68158c5623580", name: "beauty", title: "beauty", slug: "beauty" }],
    productTypes: [{ _id: "two-col1", name: "Product Two Column Ads Banner", slug: "product-two-column-ads-banner" }],
  },
];

export function getMockAdsBannersByTypeAndBase(
  bannerType: string,
  baseSlug: string,
  typeSlug: string,
  limit = 10,
): AdsBanner[] {
  return MOCK_ADS_BANNERS.filter((b) => {
    const hasBase = b.productBases?.some(
      (pb: any) =>
        pb?.slug === baseSlug ||
        pb?.name?.toLowerCase() === baseSlug ||
        pb?.title?.toLowerCase() === baseSlug,
    );
    const hasType = b.productTypes?.some(
      (pt: any) =>
        pt?.slug === typeSlug ||
        pt?.name?.toLowerCase().includes(typeSlug.replace(/-/g, " ")),
    );
    return hasBase && hasType;
  }).slice(0, limit);
}

// ─── MENUS ────────────────────────────────────────────────────────────────────
export const MOCK_MENUS = [
  { _id: "m1", title: "Home", href: "/", order: 1, isActive: true },
  { _id: "m2", title: "Shop", href: "/shop", order: 2, isActive: true },
  { _id: "m4", title: "Blog", href: "/blogs", order: 4, isActive: true },
  { _id: "m5", title: "About Us", href: "/about", order: 5, isActive: true },
  { _id: "m6", title: "Contact", href: "/contact", order: 6, isActive: true },
];

// ─── CATEGORY TREE ────────────────────────────────────────────────────────────
export const MOCK_CATEGORY_TREE = MOCK_CATEGORIES.map((cat, index) => ({
  _id: cat._id,
  name: cat.name,
  slug: cat.slug,
  description: cat.description,
  image: cat.image,
  icon: undefined as string | undefined,
  parent: null as string | null,
  path: `/${cat.slug}`,
  level: 0,
  order: index + 1,
  isActive: cat.isActive,
  isFavorite: cat.isFavorite ?? false,
  productCount: cat.productCount ?? 0,
  children: [] as any[],
  createdAt: cat.createdAt,
  updatedAt: cat.updatedAt,
}));

// ─── FULL PRODUCT (for product detail page) ───────────────────────────────────
const MOCK_REVIEWS: IReview[] = [
  {
    _id: "rev1",
    userId: "u1",
    userName: "Sarah M.",
    rating: 5,
    comment: "Excellent product! Works exactly as described. Very happy with my purchase.",
    isApproved: true,
    createdAt: NOW,
    likes: [],
    replies: [],
  },
  {
    _id: "rev2",
    userId: "u2",
    userName: "James K.",
    rating: 4,
    comment: "Good quality, fast shipping. Would recommend to others.",
    isApproved: true,
    createdAt: NOW,
    likes: [],
    replies: [],
  },
  {
    _id: "rev3",
    userId: "u3",
    userName: "Priya R.",
    rating: 5,
    comment: "Exactly what I was looking for. Great value for money.",
    isApproved: true,
    createdAt: NOW,
    likes: [],
    replies: [],
  },
];

function apiProductToFull(p: ApiProduct): FullProduct {
  const catName = p.category?.name ?? "General";
  const catId = `cat-${catName.toLowerCase().replace(/\s+/g, "-")}`;
  const oldPrice =
    p.discountPercentage > 0
      ? parseFloat((p.price / (1 - p.discountPercentage / 100)).toFixed(2))
      : undefined;
  return {
    _id: p._id,
    name: p.name,
    slug: p.slug,
    price: p.price,
    oldPrice,
    discountPercentage: p.discountPercentage,
    image: p.image,
    images: p.images?.length ? p.images : [p.image],
    averageRating: p.averageRating,
    numReviews: p.numReviews,
    description: p.description,
    stock: p.stock,
    sku: `SKU-${p._id.toUpperCase()}`,
    categories: [{ _id: catId, name: catName }],
    category: { _id: catId, name: catName },
    colors: p.colors?.map((c) => ({ name: c.name, value: c.value })) ?? [
      { name: "Default", value: "#000000" },
    ],
    sizes: p.sizes?.map((s) => ({ name: s.name, value: s.value })) ?? [],
    reviews: MOCK_REVIEWS,
  };
}

export function getMockFullProductBySlug(slug: string): FullProduct | null {
  const found = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (found) return apiProductToFull(found);
  // Return the first product as a generic demo if slug doesn't match
  return apiProductToFull(ALL_PRODUCTS[0]);
}
