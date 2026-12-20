import { apiSlice } from "./apiSlice";

export interface CategoryItem {
  id: string;
  name: string;
  image?: string;
}

export interface CategoriesResponse {
  data: CategoryItem[];
}

export const categoryApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCategories: builder.query<CategoryItem[], string | void>({
      query: (city) => {
        const normalized = String(city ?? "").trim().toLowerCase();
        return normalized && normalized !== "all"
          ? `/categories/${encodeURIComponent(normalized)}`
          : "/categories";
      },
      transformResponse: (res: CategoriesResponse | CategoryItem[]) => {
        const list = Array.isArray(res) ? res : res?.data || [];
        return list.filter((item) => Boolean(item?.name?.trim()));
      },
      providesTags: ["Categories"],
    }),
  }),
});

export const { useGetCategoriesQuery } = categoryApi;
