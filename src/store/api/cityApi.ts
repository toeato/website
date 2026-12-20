import { apiSlice } from "./apiSlice";

export interface CitySettingItem {
  id: string;
  city: string;
  status?: boolean;
}

interface CitySettingsResponse {
  success?: boolean;
  data?: CitySettingItem[];
}

export const cityApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCities: builder.query<CitySettingItem[], void>({
      query: () => "/city-setting",
      transformResponse: (res: CitySettingsResponse | CitySettingItem[]) => {
        const list = Array.isArray(res) ? res : res?.data || [];
        return list.filter((item) => Boolean(item?.city?.trim()));
      },
      providesTags: ["Cities"],
    }),
  }),
});

export const { useGetCitiesQuery } = cityApi;
