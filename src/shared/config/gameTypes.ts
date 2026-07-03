export const GAME_TYPE_LABELS: Record<string, string> = {
  vs: 'Video Slots',
  lg: 'Live Games',
  sc: 'Scratch Cards',
  ar: 'Arcade',
  cs: 'Casual',
  bj: 'Blackjack',
  bc: 'Baccarat',
  rl: 'Roulette',
  vp: 'Video Poker',
};

export const getGameTypeLabel = (gameTypeID: string): string =>
  GAME_TYPE_LABELS[gameTypeID] ?? gameTypeID.toUpperCase();
