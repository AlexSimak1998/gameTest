import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Button, SearchInput, Typography } from '@/shared/ui';
import { searchChanged } from '../../model/filtersSlice';
import { selectSearch } from '../../model/selectors';
import styles from './SearchBar.module.scss';

export const SearchBar = () => {
  const dispatch = useAppDispatch();
  const search = useAppSelector(selectSearch);
  const [value, setValue] = useState(search);

  const handleChange = (next: string) => {
    setValue(next);
    if (next === '') {
      dispatch(searchChanged(''));
    }
  };

  return (
    <form
      className={styles.wrapper}
      onSubmit={(event) => {
        event.preventDefault();
        dispatch(searchChanged(value));
      }}
    >
      <Typography className={styles.label} variant="label">
        Search
      </Typography>
      <div className={styles.row}>
        <SearchInput
          placeholder="Search"
          value={value}
          onChange={(event) => handleChange(event.target.value)}
        />
        <Button type="submit">Search</Button>
      </div>
    </form>
  );
};
