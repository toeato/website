import { apiSlice } from "./apiSlice";
import type { PartnerFormData } from "../../config/types";

export interface PartnerRegistrationResponse {
  success: boolean;
  message?: string;
  data: {
    id: string;
    trackingId?: string;
    partnerType: string;
    fullName: string;
    phone: string;
    email: string;
    city: string;
    address?: string;
    vehicleType?: string;
    hasLicense?: string;
    licenseNumber?: string;
    hasOwnVehicle?: string;
    preferredShift?: string;
    hasSmartphone?: string;
    isAdult?: string;
    status: string;
    createdAt?: string;
  };
}

export const partnerRegistrationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPartnerRegistration: builder.mutation<
      PartnerRegistrationResponse,
      PartnerFormData | Record<string, any>
    >({
      query: (body) => ({
        url: "/partner-registrations",
        method: "POST",
        body,
      }),
      invalidatesTags: ["PartnerRegistrations"],
    }),
    getPartnerRegistrationById: builder.query<
      PartnerRegistrationResponse,
      string
    >({
      query: (id) => `/partner-registrations/${encodeURIComponent(id)}`,
      providesTags: (_result, _error, id) => [
        { type: "PartnerRegistrations", id },
      ],
    }),
  }),
});

export const {
  useCreatePartnerRegistrationMutation,
  useGetPartnerRegistrationByIdQuery,
} = partnerRegistrationApi;
