'use client';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Auth } from '@/interfaces/response/auth/Auth';

interface AuthState {
  token: string | null;
  refreshToken: string | null;
}

const initialState: AuthState = {
  token: null,
  refreshToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Auth>) => {
      state.token = action.payload.token;
      state.refreshToken = action.payload.refreshToken;
      sessionStorage.setItem('token', action.payload.token);
      sessionStorage.setItem('refreshToken', action.payload.refreshToken);

    },
    logout: (state) => {
      state.token = null;
      state.refreshToken = null;
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('refreshToken');
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
