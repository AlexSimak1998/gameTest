import type { CSSProperties } from 'react';
import styles from './Skeleton.module.scss';

interface SkeletonProps {
  className?: string;
  width?: CSSProperties['width'];
  height?: CSSProperties['height'];
  borderRadius?: CSSProperties['borderRadius'];
}

export const Skeleton = ({ className, width, height, borderRadius }: SkeletonProps) => (
  <span
    className={[styles.skeleton, className].filter(Boolean).join(' ')}
    style={{ width, height, borderRadius }}
    aria-hidden
  />
);
