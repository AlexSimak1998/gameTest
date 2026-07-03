import { useGetGamesQuery } from '@/entities/game';
import { useAppSelector } from '@/app/hooks';
import { selectFilteredGames } from '@/features/games-filters';
import { Header } from '@/widgets/header';
import { GamesGrid, GamesGridSkeleton } from '@/widgets/games-grid';
import { QueryBoundary } from '@/shared/ui';
import styles from './HomePage.module.scss';

export const HomePage = () => {
  const { isLoading, isError, refetch } = useGetGamesQuery();
  const games = useAppSelector(selectFilteredGames);

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <Header />

        <QueryBoundary
          isLoading={isLoading}
          isError={isError}
          onRetry={refetch}
          errorMessage="Failed to load games"
          loadingFallback={<GamesGridSkeleton />}
        >
          <GamesGrid games={games} />
        </QueryBoundary>
      </div>
    </main>
  );
};
