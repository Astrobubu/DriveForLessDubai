export type CarCategory = 'Head Turner' | 'Premium SUV' | 'Best Value';
export type CarBadge = 'Most Popular' | 'Best Value' | 'Head Turner' | null;
export type FilterCategory = 'All' | 'Head Turners' | 'Premium SUVs' | 'Best Value';

export interface Car {
  id: string;
  name: string;
  fullName: string;
  year: number;
  category: CarCategory;
  description: string;
  image: string;
  badge: CarBadge;
  pricing: {
    ourPrice: number;
    marketAverage: number;
    savings: number;
    /** @internal Supplier cost — NEVER display publicly */
    costPrice: number;
  };
}
