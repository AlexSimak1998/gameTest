import type { ElementType, ReactNode } from 'react';
import styles from './Typography.module.scss';

export type TypographyVariant = 'title' | 'subtitle' | 'label' | 'body' | 'caption';
export type TypographyColor = 'primary' | 'muted' | 'accent' | 'inverse';

export interface TypographyProps {
  as?: ElementType;
  variant?: TypographyVariant;
  color?: TypographyColor;
  truncate?: boolean;
  className?: string;
  title?: string;
  children: ReactNode;
}

const VARIANT_TAG: Record<TypographyVariant, ElementType> = {
  title: 'h2',
  subtitle: 'h3',
  label: 'span',
  body: 'p',
  caption: 'span',
};

export const Typography = ({
  as,
  variant = 'body',
  color = 'primary',
  truncate = false,
  className,
  ...rest
}: TypographyProps) => {
  const Tag = as || VARIANT_TAG[variant];

  const classNames = [
    styles.root,
    styles[variant],
    styles[color],
    truncate && styles.truncate,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return <Tag className={classNames} {...rest} />;
};
