import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.scss';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  onClick?: () => void;
}

export const Button = ({ children, className, onClick, ...props }: ButtonProps) => (
  <button
    className={[styles.button, className].filter(Boolean).join(' ')}
    onClick={onClick}
    {...props}
  >
    {children}
  </button>
);
