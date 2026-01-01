import { Middleware } from '@reduxjs/toolkit';
import { logout, setCredentials } from '@/redux/slices/authSlice';
import { authApi } from '../services/authApi';

export const authMiddleware: Middleware = (store) => (next) => async (action) => {
  if (authApi.endpoints.login.matchFulfilled(action)) {
    store.dispatch(setCredentials(action.payload.accessToken));
  }

  if (authApi.endpoints.refreshToken.matchFulfilled(action)) {
    store.dispatch(setCredentials(action.payload.accessToken));
  }

  if (authApi.endpoints.refreshToken.matchRejected(action)) {
    store.dispatch(logout());
  }

  if (authApi.endpoints.logout.matchFulfilled(action)) {
    store.dispatch(logout());
  }

  return next(action);
};
