import { configureStore } from '@reduxjs/toolkit';
import { backApi } from '@/redux/services/backApi';
import { authMiddleware } from './middleware/authMiddleware';
import rootReducer from './rootReducer';
import { authApi } from './services/authApi';
import { persistStore } from 'redux-persist';

export const store = configureStore({
  reducer: rootReducer,
  // create default middleware
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(backApi.middleware, authApi.middleware, authMiddleware),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const persistor = persistStore(store);
