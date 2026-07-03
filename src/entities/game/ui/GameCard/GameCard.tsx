import { buildGameImageUrl } from '@/shared/config';
import { Image, Typography } from '@/shared/ui';
import type { Game } from '../../model/types';
import styles from './GameCard.module.scss';

interface GameCardProps {
  game: Game;
}

export const GameCard = ({ game }: GameCardProps) => (
  <article className={styles.card}>
    <Image
      wrapClassName={styles.imageWrap}
      className={styles.image}
      src={buildGameImageUrl(game.gameID)}
      alt={game.gameName}
      loading="lazy"
      decoding="async"
      fallback={
        <Typography variant="caption" color="muted" className={styles.fallback}>
          {game.gameName}
        </Typography>
      }
    />
    <Typography as="h3" variant="caption" truncate title={game.gameName}>
      {game.gameName}
    </Typography>
  </article>
);
