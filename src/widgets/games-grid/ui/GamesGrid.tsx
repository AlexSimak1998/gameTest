import { useEffect, useMemo, useRef, useState } from 'react';
import { GameCard, type Game } from '@/entities/game';
import { LogoIcon, Spinner, Typography } from '@/shared/ui';
import { useInfiniteScroll } from '@/shared/lib';
import { PAGE_SIZE } from '../config';
import styles from './GamesGrid.module.scss';

interface GamesGridProps {
  games: Game[];
}

export const GamesGrid = ({ games }: GamesGridProps) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [games]);

  const visibleGames = useMemo(() => games.slice(0, visibleCount), [games, visibleCount]);
  const hasMore = visibleCount < games.length;

  const sentinelRef = useInfiniteScroll<HTMLDivElement>({
    hasMore,
    root: scrollRef,
    onLoadMore: () => setVisibleCount((count) => Math.min(count + PAGE_SIZE, games.length)),
  });

  return (
    <section className={styles.section}>
      <div className={styles.headerGrid}>
        <LogoIcon className={styles.logo} />
        <Typography variant="title" className={styles.title}>
          Pragmatic play
        </Typography>
      </div>

      <div ref={scrollRef} className={styles.scroll}>
        <ul className={styles.grid}>
          {visibleGames.map((game) => (
            <li key={game.gameID}>
              <GameCard game={game} />
            </li>
          ))}
        </ul>

        {hasMore && (
          <div ref={sentinelRef} className={styles.sentinel}>
            <Spinner />
          </div>
        )}
      </div>
    </section>
  );
};
