import type { Game } from '@/entities/game';
import { ALL_TYPES } from '../model/filtersSlice';

interface GameFilters {
  search: string;
  gameTypeID: string;
}

export const applyGameFilters = (games: Game[], { search, gameTypeID }: GameFilters): Game[] => {
  const normalizedSearch = search.trim().toLowerCase();

  return games.filter((game) => {
    const matchesType = gameTypeID === ALL_TYPES || game.gameTypeID === gameTypeID;
    const matchesSearch =
      normalizedSearch === '' || game.gameName.toLowerCase().includes(normalizedSearch);

    return matchesType && matchesSearch;
  });
};

export const getUniqueGameTypes = (games: Game[]): string[] =>
  [...new Set(games.map((game) => game.gameTypeID))].sort();
