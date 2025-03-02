'use client';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Auth } from '@/interfaces/response/auth/Auth';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
}

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<Auth>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      sessionStorage.setItem('accessToken', action.payload.accessToken);
      sessionStorage.setItem('refreshToken', action.payload.refreshToken);

    },
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('refreshToken');
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
