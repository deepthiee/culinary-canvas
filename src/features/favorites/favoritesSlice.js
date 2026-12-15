import { createSlice } from '@reduxjs/toolkit';

// Load saved favorites from the browser (if any)
const loadFavorites = () => {
  try {
    return JSON.parse(localStorage.getItem('favorites')) || [];
  } catch {
    return [];
  }
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { items: loadFavorites() },
  reducers: {
    // Add the recipe if it's not saved, remove it if it is
    toggleFavorite: (state, { payload }) => {
      const index = state.items.findIndex((m) => m.idMeal === payload.idMeal);
      if (index >= 0) state.items.splice(index, 1);
      else state.items.push(payload);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;