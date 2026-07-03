import { createSelector } from '@reduxjs/toolkit';
import { gameApi, type Game } from '@/entities/game';
import type { RootState } from '@/app/store';
import { applyGameFilters, getUniqueGameTypes } from '../lib/applyGameFilters';

export const selectSearch = (state: RootState) => state.filters.search;
export const selectGameTypeID = (state: RootState) => state.filters.gameTypeID;

const EMPTY_GAMES: Game[] = [];

/** Server data lives in the RTK Query cache — read it as a selector so it can be combined with filter state. */
const selectGamesResult = gameApi.endpoints.getGames.select();
const selectGames = createSelector(selectGamesResult, (result) => result.data ?? EMPTY_GAMES);

/** Unique game types derived from the loaded games — no need to drill this through the toolbar. */
export const selectGameTypes = createSelector(selectGames, getUniqueGameTypes);

/** Games after search + type filters are applied. Recomputes only when games or filters change. */
export const selectFilteredGames = createSelector(
  [selectGames, selectSearch, selectGameTypeID],
  (games, search, gameTypeID) => applyGameFilters(games, { search, gameTypeID }),
);
