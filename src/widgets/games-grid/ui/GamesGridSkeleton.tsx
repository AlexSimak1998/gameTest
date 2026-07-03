import { LogoIcon, Skeleton, Typography } from '@/shared/ui';
import gridStyles from './GamesGrid.module.scss';
import styles from './GamesGridSkeleton.module.scss';

interface GamesGridSkeletonProps {
  count?: number;
}

export const GamesGridSkeleton = ({ count = 24 }: GamesGridSkeletonProps) => (
  <section className={gridStyles.section} aria-hidden>
    <div className={gridStyles.headerGrid}>
      <LogoIcon className={gridStyles.logo} />
      <Typography variant="title" className={gridStyles.title}>
        Pragmatic play
      </Typography>
    </div>

    <div className={gridStyles.scroll}>
      <ul className={gridStyles.grid}>
        {Array.from({ length: count }, (_, index) => (
          <li key={index} className={styles.card}>
            <Skeleton className={styles.image} />
            <Skeleton width="70%" height={14} />
          </li>
        ))}
      </ul>
    </div>
  </section>
);
