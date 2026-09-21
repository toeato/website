export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  reviewsCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  minOrder: number;
  deliveryFee: number;
  featuredDish: string;
  isVegFriendly: boolean;
  city: string;
  address: string;
  status: 'open' | 'closed' | 'busy';
  image: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  isVeg: boolean;
  description: string;
  rating: number;
  isPopular?: boolean;
}

export interface EcosystemNode {
  id: string;
  label: string;
  subtitle: string;
  description: string;
  role: 'Customer' | 'Restaurant' | 'Rider' | 'Platform' | 'Admin';
  icon: string;
  details: string[];
  metric: string;
}

export interface AdminRole {
  key: string;
  label: string;
  color: string;
  permissions: string[];
  description: string;
}
