import { Car, FilterCategory } from '@/types/fleet';

/**
 * =========================================================
 * PRICING NOTES FOR AHMAD — READ BEFORE GOING LIVE:
 *
 * - "ourPrice" = supplier cost + ~20-25% margin. Adjust exact numbers before launch.
 * - "marketAverage" = ESTIMATED competitor rates (Hertz UAE, Rotana Star, etc.).
 *   VERIFY these against real competitor pricing before publishing.
 * - "costPrice" = actual supplier cost. This is NEVER shown to customers.
 * - The crossed-out market average must reflect REAL competitor prices, not inflated fakes.
 * =========================================================
 */
export const fleet: Car[] = [
  {
    id: 'brabus-2022',
    name: 'Brabus',
    fullName: 'Mercedes Brabus G-Class',
    year: 2022,
    category: 'Head Turner',
    description: 'The Ultimate Statement',
    image: '/images/cars/brabus-2022.png',
    badge: 'Head Turner',
    pricing: { ourPrice: 2400, marketAverage: 3200, savings: 800, costPrice: 2000 },
  },
  {
    id: 'lambo-urus-2024',
    name: 'Lamborghini Urus',
    fullName: 'Lamborghini Urus',
    year: 2024,
    category: 'Head Turner',
    description: 'Raw Power, Refined Luxury',
    image: '/images/cars/lambo-urus-2024.png',
    badge: 'Head Turner',
    pricing: { ourPrice: 3000, marketAverage: 3800, savings: 800, costPrice: 2600 },
  },
  {
    id: 'bentley-gt-2022',
    name: 'Bentley Continental GT',
    fullName: 'Bentley Continental GT',
    year: 2022,
    category: 'Head Turner',
    description: 'Timeless British Elegance',
    image: '/images/cars/bentley-gt-2022.png',
    badge: null,
    pricing: { ourPrice: 2500, marketAverage: 3300, savings: 800, costPrice: 2100 },
  },
  {
    id: 'g63-2024',
    name: 'Mercedes G63',
    fullName: 'Mercedes-AMG G63',
    year: 2024,
    category: 'Premium SUV',
    description: 'The Icon. Enough Said.',
    image: '/images/cars/g63-2024.png',
    badge: 'Most Popular',
    pricing: { ourPrice: 1900, marketAverage: 2400, savings: 500, costPrice: 1600 },
  },
  {
    id: 'escalade-2024',
    name: 'Cadillac Escalade',
    fullName: 'Cadillac Escalade',
    year: 2024,
    category: 'Premium SUV',
    description: 'Commanding Presence',
    image: '/images/cars/escalade-2024.png',
    badge: null,
    pricing: { ourPrice: 1500, marketAverage: 1900, savings: 400, costPrice: 1200 },
  },
  {
    id: 'yukon-2024',
    name: 'GMC Yukon',
    fullName: 'GMC Yukon',
    year: 2024,
    category: 'Premium SUV',
    description: 'Family Luxury Redefined',
    image: '/images/cars/yukon-2024.png',
    badge: null,
    pricing: { ourPrice: 1250, marketAverage: 1600, savings: 350, costPrice: 1000 },
  },
  {
    id: 'patrol-2026',
    name: 'Nissan Patrol',
    fullName: 'Nissan Patrol',
    year: 2026,
    category: 'Premium SUV',
    description: 'Desert Legend, City Ready',
    image: '/images/cars/patrol-2026.png',
    badge: null,
    pricing: { ourPrice: 1250, marketAverage: 1500, savings: 250, costPrice: 1000 },
  },
  {
    id: 'yukon-2023',
    name: 'GMC Yukon',
    fullName: 'GMC Yukon',
    year: 2023,
    category: 'Best Value',
    description: 'Premium Without the Premium Price',
    image: '/images/cars/yukon-2023.png',
    badge: null,
    pricing: { ourPrice: 1100, marketAverage: 1400, savings: 300, costPrice: 900 },
  },
  {
    id: 'tahoe-2023',
    name: 'Chevrolet Tahoe',
    fullName: 'Chevrolet Tahoe',
    year: 2023,
    category: 'Best Value',
    description: 'Space Meets Style',
    image: '/images/cars/tahoe-2023.png',
    badge: 'Best Value',
    pricing: { ourPrice: 1100, marketAverage: 1400, savings: 300, costPrice: 900 },
  },
  {
    id: 'bmw-x5-2025',
    name: 'BMW X5',
    fullName: 'BMW X5',
    year: 2025,
    category: 'Best Value',
    description: 'The Smart Choice',
    image: '/images/cars/bmw-x5-2025.png',
    badge: 'Best Value',
    pricing: { ourPrice: 1000, marketAverage: 1300, savings: 300, costPrice: 800 },
  },
];

export const filterCategories: FilterCategory[] = [
  'All',
  'Head Turners',
  'Premium SUVs',
  'Best Value',
];

export const categoryFilterMap: Record<FilterCategory, string> = {
  'All': 'All',
  'Head Turners': 'Head Turner',
  'Premium SUVs': 'Premium SUV',
  'Best Value': 'Best Value',
};
