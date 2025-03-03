import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setUser } from '@/redux/features/auth/authSlice';
import { useLoginMutation } from '@/redux/services/endPoints/userApi';
import { Credentials, initialLoginState } from '@/interfaces/request/auth/Login';
import { useAppDispatch } from '@/redux/hooks';

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [login, { isLoading, error }] = useLoginMutation();
  const [formData, setFormData] = useState<Credentials>(initialLoginState);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await login(formData).unwrap();
      dispatch(setUser({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken
      }));
      router.push('/dashboard');
    } catch (err: any) {
      console.error('Login failed:', err);
      setErrorMessage(err?.data?.message || 'Login failed. Please try again.');
    }
  };
  return { formData, setFormData, handleChange, handleSubmit, isLoading, error, errorMessage };
};
