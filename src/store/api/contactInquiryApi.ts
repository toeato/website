import { apiSlice } from "./apiSlice";

export interface ContactInquiryPayload {
  name: string;
  phone: string;
  message: string;
  email?: string;
  city?: string;
  subject?: string;
  organization?: string;
}

export interface ContactInquiryResponse {
  success: boolean;
  message?: string;
  trackingId?: string;
  data?: {
    id: string;
    trackingId?: string;
    name?: string;
    email?: string;
    phone?: string;
    city?: string;
    subject?: string;
    organization?: string;
    message?: string;
    status: string;
    createdAt?: string;
  };
}

export const contactInquiryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createContactInquiry: builder.mutation<
      ContactInquiryResponse,
      ContactInquiryPayload
    >({
      query: (body) => ({
        url: "/contact-inquiries",
        method: "POST",
        body,
      }),
      invalidatesTags: ["ContactInquiries"],
    }),
    getContactInquiryById: builder.query<ContactInquiryResponse, string>({
      query: (id) => `/contact-inquiries/${encodeURIComponent(id)}`,
      providesTags: (_result, _error, id) => [{ type: "ContactInquiries", id }],
    }),
  }),
});

export const {
  useCreateContactInquiryMutation,
  useGetContactInquiryByIdQuery,
} = contactInquiryApi;
