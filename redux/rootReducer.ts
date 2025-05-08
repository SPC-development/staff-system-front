import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storageSession from 'redux-persist/lib/storage/session';
import { backApi } from '@/redux/services/backApi';
import authReducer from '@/redux/slices/authSlice';
import { authApi } from '@/redux/services/authApi';

const authPersistedReducer = persistReducer(
  {
    key: 'token',
    storage: storageSession,
  },
  authReducer
);

const rootReducer = combineReducers({
  auth: authPersistedReducer,
  [backApi.reducerPath]: backApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
});

export default rootReducer;
