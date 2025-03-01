import { apiSlice } from '@/redux/services/apiSlice';
import { Auth } from '@/interfaces/response/auth/Auth';
import { Login } from '@/interfaces/request/auth/Login';
import { Signup } from '@/interfaces/request/auth/Signup';

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signup: builder.mutation<Auth, Signup>({
      query: (userData) => ({
        url: '/signup',
        method: 'POST',
        body: userData,
      }),
    }),

    login: builder.mutation<Auth, Login>({
      query: (loginData) => ({
        url: '/login',
        method: 'POST',
        body: loginData,
      }),
    }),

    resetPassword: builder.mutation<{ message: string }, { password: string }>({
      query: (data) => ({
        url: '/auth/reset-password',
        method: 'POST',
        body: data,
      }),
    }),

    sendCode: builder.mutation<{ message: string }, { email: string }>({
      query: (data) => ({
        url: '/forget-password',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const { useSignupMutation, useLoginMutation, useResetPasswordMutation, useSendCodeMutation } = userApiSlice;
