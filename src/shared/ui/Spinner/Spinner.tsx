import styles from './Spinner.module.scss';

export const Spinner = () => (
  <span className={styles.spinner} role="status" aria-label="Loading" />
);
