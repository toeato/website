export type PartnerRole = "rider" | "restaurant" | "delivery";
export type PartnerType = "restaurant" | "delivery";
export type RiderVehicleType = "bike" | "scooter" | "ev" | "cycle";
export type YesNoOption = "yes" | "no";
export type RiderWorkShift = "full-time" | "part-time" | "weekends";
export type RestaurantFoodType = "veg" | "non_veg" | "both";

export interface PartnerFormData {
  partnerType: PartnerType;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  // Delivery partner fields
  vehicleType?: RiderVehicleType | "";
  hasLicense?: YesNoOption | "";
  licenseNumber?: string;
  hasOwnVehicle?: YesNoOption | "";
  preferredShift?: RiderWorkShift | "";
  hasSmartphone?: YesNoOption | "";
  isAdult?: YesNoOption | "";
  // Restaurant partner fields (mapped to canonical Restaurant interface on submit)
  restaurantName?: string;
  restaurantDescription?: string;
  restaurantMobile?: string;
  street?: string;
  latitude?: number;
  longitude?: number;
  restaurantType?: RestaurantFoodType | "";
  cuisines?: string[];
  customCuisine?: string;
  openingTime?: string;
  closingTime?: string;
  avgPreparationTimeMinutes?: string;
  minOrderValue?: string;
  coverImage?: string;
  coverImageFileName?: string;
  menuFile?: string;
  menuFileName?: string;
  menuFileType?: string;
}

export type RiderFormData = PartnerFormData;
export type RestaurantFormData = PartnerFormData;

export interface ContactInfo {
  name: string;
  company: string;
  motto: string;
  tagline: string;
  mission: string;
  phone: string;
  phoneRaw: string;
  countryDialCode: string;
  email: string;
  supportEmail: string;
  partnerEmail: string;
  promotionsEmail: string;
  headquarters: string;
  address: {
    street: string;
    locality: string;
    city: string;
    district: string;
    region: string;
    postalCode: string;
    country: string;
    countryCode: string;
    full: string;
  };
  supportHours: string;
  supportHoursFull: string;
  responseSLA: string;
  social: {
    twitter: string;
    facebook: string;
    instagram: string;
  };
  website: string;
  customerWeb: string;
  dashboard: string;
  privacyPolicy: string;
  deleteAccount: string;
  apps: {
    userAndroid: string;
    userIOS: string;
    restaurant: string;
    delivery: string;
    admin: string;
  };
  appPackage: string;
}
