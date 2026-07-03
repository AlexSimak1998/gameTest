import type { ReactNode } from 'react';
import { Spinner } from '../Spinner/Spinner';
import { Button } from '../Button/Button';
import { Typography } from '../Typography/Typography';
import styles from './QueryBoundary.module.scss';

interface QueryBoundaryProps {
  isLoading: boolean;
  isError: boolean;
  onRetry?: () => void;
  errorMessage?: string;
  loadingFallback?: ReactNode;
  children: ReactNode;
}

export const QueryBoundary = ({
  isLoading,
  isError,
  onRetry,
  errorMessage = 'Something went wrong',
  loadingFallback,
  children,
}: QueryBoundaryProps) => {
  if (isLoading) {
    return (
      loadingFallback ?? (
        <div className={styles.state}>
          <Spinner />
        </div>
      )
    );
  }

  if (isError) {
    return (
      <div className={styles.state} role="alert">
        <Typography variant="body" color="muted">
          {errorMessage}
        </Typography>
        {onRetry && (
          <Button type="button" onClick={onRetry}>
            Try again
          </Button>
        )}
      </div>
    );
  }

  return <>{children}</>;
};
