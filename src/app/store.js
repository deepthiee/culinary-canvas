import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import favoritesReducer from '../features/favorites/favoritesSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favorites: favoritesReducer,
  },
});

// Save favorites to LocalStorage every time they change
store.subscribe(() => {
  try {
    localStorage.setItem(
      'favorites',
      JSON.stringify(store.getState().favorites.items)
    );
  } catch {
    // ignore storage errors
  }
});