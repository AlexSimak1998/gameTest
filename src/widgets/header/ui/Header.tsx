import { GameTypeFilter, SearchBar } from '@/features/games-filters';
import styles from './Header.module.scss';

export const Header = () => (
  <div className={styles.header}>
    <GameTypeFilter />
    <SearchBar />
  </div>
);
