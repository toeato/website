export type PartnerRole = "rider" | "restaurant";

export interface RiderFormData {
  fullName: string;
  phone: string;
  altPhone: string;
  email: string;
  dob: string;
  gender: string;
  city: string;
  address: string;
  vehicleType: string;
  vehiclePlate: string;
  licenseNumber: string;
  citizenshipNumber: string;
  shiftPreference: string;
  previousExperience: string;
  payoutMethod: string;
  payoutAccountNumber: string;
  accountHolderName: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  licenseDocName?: string;
  bluebookDocName?: string;
  citizenshipDocName?: string;
  agreeTerms: boolean;
  agreeBackgroundCheck: boolean;
}

export interface RestaurantFormData {
  restaurantName: string;
  legalEntityName: string;
  contactPerson: string;
  contactRole: string;
  phone: string;
  email: string;
  city: string;
  address: string;
  wardNumber: string;
  latitude?: number | null;
  longitude?: number | null;
  operatingModel: string;
  cuisines: string[];
  estimatedDailyOrders: string;
  outletsCount: string;
  dietaryType: string;
  hasKOTDevice: string;
  panVatNumber: string;
  payoutMethod: string;
  bankName: string;
  accountNumber: string;
  accountHolderName: string;
  menuDocName?: string;
  panDocName?: string;
  exteriorDocName?: string;
  agreeMerchantTerms: boolean;
  agreeHygieneStandards: boolean;
}
