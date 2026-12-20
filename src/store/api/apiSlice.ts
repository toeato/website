import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const DEFAULT_API_BASE_URL = (import.meta as any).env?.DEV
  ? "http://localhost:3000/api/v1"
  : "https://toeato-nodejs.onrender.com/api/v1";

const API_BASE_URL = (
  (import.meta as any).env?.VITE_API_URL || DEFAULT_API_BASE_URL
).replace(/\/$/, "");

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers) => {
      headers.set("Accept", "application/json");
      return headers;
    },
  }),
  tagTypes: [
    "PartnerRegistrations",
    "ContactInquiries",
    "AccountDeletions",
    "Categories",
    "Cities",
    "Chat",
  ],
  endpoints: () => ({}),
});
