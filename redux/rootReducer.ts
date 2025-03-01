import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice';
import { apiSlice } from './services/apiSlice';

const rootReducer = combineReducers({
  // if u want more u can add
  auth: authReducer,
  [apiSlice.reducerPath]: apiSlice.reducer,
});

export default rootReducer;
