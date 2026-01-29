import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import createWebStorage from 'redux-persist/lib/storage/createWebStorage';
import { backApi } from '@/redux/services/backApi';
import authReducer from '@/redux/slices/authSlice';
import { authApi } from '@/redux/services/authApi';

const createNoopStorage = () => ({
  getItem(_key: string) {
    return Promise.resolve(null);
  },
  setItem(_key: string, value: any) {
    return Promise.resolve(value);
  },
  removeItem(_key: string) {
    return Promise.resolve();
  },
});

const storage = typeof window !== 'undefined' ? createWebStorage('session') : createNoopStorage();

// Not working, because you are searching in nothing !!
// this using with multi Slices Just
// const authPersistConfig = {
//   key: 'token',
//   storage,
//   // use token to get data like : state.token.accessToken
//   whitelist: ['token'],
// };

const authPersistedReducer = persistReducer({ key: 'token', storage }, authReducer);

const rootReducer = combineReducers({
  auth: authPersistedReducer,
  [backApi.reducerPath]: backApi.reducer,
  [authApi.reducerPath]: authApi.reducer,
});

export default rootReducer;
