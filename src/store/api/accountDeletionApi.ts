import { apiSlice } from "./apiSlice";

export interface AccountDeletionPayload {
  name: string;
  mobile: string;
  email: string;
  reason?: string;
  notes?: string;
  source?: string;
}

export interface AccountDeletionResponse {
  success: boolean;
  message?: string;
  data: {
    id: string;
    trackingId?: string;
    referenceId?: string;
    name: string;
    mobile: string;
    email: string;
    reason?: string;
    notes?: string;
    status: string;
    createdAt?: string;
  };
}

export const accountDeletionApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createAccountDeletion: builder.mutation<
      AccountDeletionResponse,
      AccountDeletionPayload
    >({
      query: (body) => ({
        url: "/account-deletions",
        method: "POST",
        body: {
          ...body,
          source: body.source || "website",
        },
      }),
      invalidatesTags: ["AccountDeletions"],
    }),
    getAccountDeletionById: builder.query<
      AccountDeletionResponse,
      string
    >({
      query: (id) => `/account-deletions/${encodeURIComponent(id)}`,
      providesTags: (_result, _error, id) => [
        { type: "AccountDeletions", id },
      ],
    }),
  }),
});

export const {
  useCreateAccountDeletionMutation,
  useGetAccountDeletionByIdQuery,
} = accountDeletionApi;

