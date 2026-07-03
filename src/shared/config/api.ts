export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api/pragmatic';

export const PARTNER_NAME = 'belparyaj';

export const GAME_IMAGE_BASE_URL = 'https://bsw-dk1.pragmaticplay.net/game_pic/square/200';

export const buildGameImageUrl = (gameID: string): string =>
  `${GAME_IMAGE_BASE_URL}/${gameID}.png`;
