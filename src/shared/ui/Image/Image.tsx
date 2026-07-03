import { useState, type ImgHTMLAttributes, type ReactNode } from 'react';
import { Skeleton } from '../Skeleton/Skeleton';
import styles from './Image.module.scss';

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  /** styles for the image element */
  className?: string;
  /** styles for the wrapper (controls size / aspect-ratio / radius) */
  wrapClassName?: string;
  /** styles for the skeleton placeholder */
  skeletonClassName?: string;
  /** shown instead of the image if it fails to load */
  fallback?: ReactNode;
}

export const Image = ({
  src,
  alt,
  className,
  wrapClassName,
  skeletonClassName,
  fallback,
  onLoad,
  onError,
  ...rest
}: ImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={[styles.wrap, wrapClassName].filter(Boolean).join(' ')}>
      {hasError && fallback !== undefined ? (
        fallback
      ) : (
        <>
          {!isLoaded && <Skeleton className={[styles.skeleton, skeletonClassName].filter(Boolean).join(' ')} />}
          <img
            {...rest}
            src={src}
            alt={alt}
            className={[styles.image, className].filter(Boolean).join(' ')}
            data-loaded={isLoaded}
            onLoad={(event) => {
              setIsLoaded(true);
              onLoad?.(event);
            }}
            onError={(event) => {
              setHasError(true);
              onError?.(event);
            }}
          />
        </>
      )}
    </div>
  );
};
