import { useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { Select, Typography, type SelectOption } from '@/shared/ui';
import { getGameTypeLabel } from '@/shared/config';
import { ALL_TYPES, gameTypeChanged } from '../../model/filtersSlice';
import { selectGameTypeID, selectGameTypes } from '../../model/selectors';
import styles from './GameTypeFilter.module.scss';

export const GameTypeFilter = () => {
  const dispatch = useAppDispatch();
  const gameTypeID = useAppSelector(selectGameTypeID);
  const types = useAppSelector(selectGameTypes);

  const options = useMemo<SelectOption[]>(
    () => [
      { value: ALL_TYPES, label: 'All' },
      ...types.map((type) => ({ value: type, label: getGameTypeLabel(type) })),
    ],
    [types],
  );

  return (
    <div className={styles.wrapper}>
      <Typography variant="subtitle" className={styles.label}>
        Game Type
      </Typography>
      <Select
        className={styles.select}
        value={gameTypeID}
        options={options}
        onChange={(value) => dispatch(gameTypeChanged(value))}
      />
    </div>
  );
};
