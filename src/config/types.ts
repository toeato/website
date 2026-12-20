export type PartnerRole = "rider" | "restaurant" | "delivery";
export type PartnerType = "restaurant" | "delivery";

export interface PartnerFormData {
  partnerType: PartnerType;
  fullName: string;
  phone: string;
  email: string;
  city: string;
  address: string;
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
