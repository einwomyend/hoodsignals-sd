// Shopping essentials types
export interface EssentialItem {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  quantity?: number;
  unit?: string;
  priority: 'high' | 'medium' | 'low';
  selected: boolean;
  customNote?: string;
  targetPrice?: number;
  preferredBrand?: string;
}

export interface EssentialsCategory {
  name: string;
  items: string[];
  subcategories?: {
    [key: string]: string[];
  };
}

// Price alert types
export interface PriceAlert {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  targetPrice: number;
  currentPrice?: number;
  store: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  notificationMethod: 'email' | 'sms' | 'push' | 'in-app';
  lastNotified?: Date;
  priceHistory?: PricePoint[];
}

export interface PricePoint {
  price: number;
  timestamp: Date;
  store: string;
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  brand?: string;
  category: string;
  subcategory?: string;
  barcode?: string;
  imageUrl?: string;
  currentPrice?: number;
  averagePrice?: number;
  lowestPrice?: number;
  highestPrice?: number;
  priceHistory: PricePoint[];
  stores: StorePrice[];
}

export interface StorePrice {
  storeId: string;
  storeName: string;
  price: number;
  inStock: boolean;
  lastUpdated: Date;
  location?: StoreLocation;
}

export interface StoreLocation {
  lat: number;
  lng: number;
  address: string;
  distance?: number;
}

export interface Store {
  id: string;
  name: string;
  chain: 'walmart' | 'kroger' | 'target' | 'costco' | 'safeway' | 'other';
  location: StoreLocation;
  hours?: string;
  phone?: string;
  website?: string;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  preferences: UserPreferences;
  subscription?: Subscription;
  createdAt: Date;
}

export interface UserPreferences {
  defaultStore?: string;
  notificationMethods: ('email' | 'sms' | 'push' | 'in-app')[];
  alertThreshold: number; // percentage drop to trigger alert
  categories: string[];
  location?: {
    lat: number;
    lng: number;
  };
  maxDistance: number; // in miles
}

export interface Subscription {
  id: string;
  plan: 'free' | 'basic' | 'premium';
  status: 'active' | 'cancelled' | 'expired';
  startDate: Date;
  endDate?: Date;
  features: string[];
}

// Shopping list types
export interface ShoppingList {
  id: string;
  userId: string;
  name: string;
  items: ShoppingListItem[];
  totalEstimate?: number;
  createdAt: Date;
  updatedAt: Date;
  isTemplate: boolean;
  shareToken?: string;
}

export interface ShoppingListItem extends EssentialItem {
  checked: boolean;
  actualPrice?: number;
  purchasedAt?: string;
  purchasedDate?: Date;
}

// Analytics types
export interface PriceTrend {
  productId: string;
  productName: string;
  trend: 'rising' | 'falling' | 'stable';
  percentageChange: number;
  periodDays: number;
  predictedPrice?: number;
}

export interface SavedAmount {
  totalSaved: number;
  monthlyAverage: number;
  bestDeal: {
    productName: string;
    savedAmount: number;
    date: Date;
  };
}
