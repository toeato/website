import { apiSlice } from "./apiSlice";

export interface ChatMessagePayload {
  message: string;
  history?: Array<{ role: string; content: string }>;
}

export interface ChatMessageResponse {
  reply: string;
  source?: string;
  error?: string;
}

export const chatApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    sendChatMessage: builder.mutation<ChatMessageResponse, ChatMessagePayload>({
      query: (body) => ({
        url: "/chat",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Chat"],
    }),
  }),
});

export const { useSendChatMessageMutation } = chatApi;
