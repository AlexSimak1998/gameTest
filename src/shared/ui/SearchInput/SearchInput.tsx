import type { InputHTMLAttributes } from 'react';
import { SearchIcon } from '@/shared/ui/icons';
import styles from './SearchInput.module.scss';

type SearchInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>;

export const SearchInput = ({ className, ...props }: SearchInputProps) => (
  <label className={[styles.field, className].filter(Boolean).join(' ')}>
    <SearchIcon className={styles.icon} />
    <input type="text" className={styles.input} {...props} />
  </label>
);
