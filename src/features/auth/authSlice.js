import { createSlice } from '@reduxjs/toolkit';

const savedUser = JSON.parse(localStorage.getItem('currentUser')) || null;

const authSlice = createSlice({
  name: 'auth',
  initialState: { user: savedUser },
  reducers: {
    loginSuccess: (state, { payload }) => {
      state.user = payload;
      localStorage.setItem('currentUser', JSON.stringify(payload));
    },
    logout: (state) => {
      state.user = null;
      localStorage.removeItem('currentUser');
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;