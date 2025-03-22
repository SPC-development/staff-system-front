import { backApi } from '@/redux/services/backApi';
import { Signup } from '@/interfaces/request/auth/Signup';

export const userEndPoints = backApi.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation<void, Signup>({
      query: (userData) => ({
        url: '/signup',
        method: 'POST',
        body: userData,
      }),
    }),
    
    resetPassword: builder.mutation<{ message: string }, { password: string }>({
      query: (data) => ({
        url: '/reset-password',
        method: 'POST',
        body: data,
      }),
    }),

    forgetPassword: builder.mutation<{ message: string }, { email: string }>({
      query: (data) => ({
        url: '/forget-password',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const { useSignupMutation, useResetPasswordMutation, useForgetPasswordMutation } = userEndPoints;
