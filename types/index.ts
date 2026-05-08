export type PropertyType =
  | "Apartment"
  | "Villa"
  | "Penthouse"
  | "Townhouse"
  | "Studio"
  | "Off-Plan";

export type ListingCategory = "Buy" | "Rent" | "Off-Plan";
export type CompletionStatus = "Ready" | "Off-Plan";
export type FurnishingStatus = "Furnished" | "Unfurnished" | "Semi-Furnished";
export type ViewType = "Sea View" | "City View" | "Garden View" | "Pool View" | "Canal View" | "Community View";
export type PriceLabel = "Fairly Priced" | "Below Market" | "Above Market";

export interface Property {
  id: string;
  title: string;
  description: string;
  aiSummary: string;
  type: PropertyType;
  category: ListingCategory;
  completionStatus: CompletionStatus;
  furnishing: FurnishingStatus;
  community: string;
  city: "Abu Dhabi" | "Dubai";
  address: string;
  coordinates: { lat: number; lng: number };
  price: number;
  pricePerSqft: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  floors?: number;
  developer?: string;
  images: string[];
  amenities: string[];
  views: ViewType[];
  features: string[];
  isVerified: boolean;
  deedReference: string;
  isFeatured: boolean;
  isShortTerm?: boolean;
  isPetFriendly?: boolean;
  hasPool?: boolean;
  awhValueScore: PriceLabel;
  rentalYield?: number;
  priceChangePercent?: number;
  viewCount: number;
  saveCount: number;
  inquiryCount: number;
  createdAt: string;
  ownerId: string;
  floorPlanUrl?: string;
  virtualTourUrl?: string;
}

export interface Affiliate {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  referralCode: string;
  totalClicks: number;
  leadsGenerated: number;
  qualifiedLeads: number;
  dealsClosed: number;
  totalEarned: number;
  earnings: EarningRecord[];
  joinedAt: string;
}

export interface EarningRecord {
  id: string;
  propertyTitle: string;
  propertyValue: number;
  dealDate: string;
  commission: number;
  status: "Pending" | "Paid";
}

export interface PropertyOwner {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
  isVerified: boolean;
  properties: string[];
  joinedAt: string;
}

export interface NeighborhoodStats {
  community: string;
  city: string;
  avgPricePerSqft: number;
  rentalYield: number;
  priceChangePercent: number;
  demandScore: number;
  totalListings: number;
  coordinates: { lat: number; lng: number };
}

export interface FilterState {
  category: ListingCategory | "All";
  types: PropertyType[];
  priceMin: number;
  priceMax: number;
  bedrooms: number | null;
  bathrooms: number | null;
  sqftMin: number;
  sqftMax: number;
  completionStatus: CompletionStatus | "All";
  furnishing: FurnishingStatus | "All";
  views: ViewType[];
  features: string[];
  community: string;
  city: string;
  sortBy: "newest" | "price-low" | "price-high" | "most-viewed" | "highest-roi" | "recommended";
}
