import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export const ALL_TYPES = 'all';

export interface FiltersState {
  search: string;
  gameTypeID: string;
}

const initialState: FiltersState = {
  search: '',
  gameTypeID: ALL_TYPES,
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    searchChanged: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    gameTypeChanged: (state, action: PayloadAction<string>) => {
      state.gameTypeID = action.payload;
    },
    filtersReset: () => initialState,
  },
});

export const { searchChanged, gameTypeChanged, filtersReset } = filtersSlice.actions;
export const filtersReducer = filtersSlice.reducer;
