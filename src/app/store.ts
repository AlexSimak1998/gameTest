import { configureStore } from '@reduxjs/toolkit';
import { gameApi } from '@/entities/game';
import { filtersReducer } from '@/features/games-filters';

export const store = configureStore({
  reducer: {
    [gameApi.reducerPath]: gameApi.reducer,
    filters: filtersReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(gameApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
