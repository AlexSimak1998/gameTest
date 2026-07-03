import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL, PARTNER_NAME } from '@/shared/config';
import type { Game, GameListResponse } from '../model/types';

export const gameApi = createApi({
  reducerPath: 'gameApi',
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (builder) => ({
    getGames: builder.query<Game[], void>({
      query: () => ({
        url: '/game/list',
        params: { partner_name: PARTNER_NAME },
      }),
      transformResponse: (response: GameListResponse) => response.result,
    }),
  }),
});

export const { useGetGamesQuery } = gameApi;
