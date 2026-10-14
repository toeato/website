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
