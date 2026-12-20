import { apiSlice } from "./apiSlice";

export interface GeocodeAddressResult {
  address: string;
  city?: string;
  name?: string;
  latitude?: number;
  longitude?: number;
}

export const locationApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getAddressByLatLng: builder.query<
      GeocodeAddressResult,
      { latitude: number; longitude: number }
    >({
      query: ({ latitude, longitude }) =>
        `/location/get-address-latlng?latitude=${encodeURIComponent(
          latitude,
        )}&longitude=${encodeURIComponent(longitude)}`,
      transformResponse: (res: { data?: GeocodeAddressResult } | GeocodeAddressResult) =>
        (res && "data" in res && res.data ? res.data : res) as GeocodeAddressResult,
    }),
    searchAddress: builder.query<GeocodeAddressResult[], string>({
      query: (search) =>
        `/location/search-address?search=${encodeURIComponent(search)}`,
      transformResponse: (res: { data?: GeocodeAddressResult[] } | GeocodeAddressResult[]) => {
        const list = Array.isArray(res) ? res : res?.data || [];
        return list;
      },
    }),
  }),
});

export const {
  useLazyGetAddressByLatLngQuery,
  useLazySearchAddressQuery,
} = locationApi;
