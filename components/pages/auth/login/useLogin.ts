import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { setUser } from '@/redux/features/auth/authSlice';
import { useLoginMutation } from '@/redux/services/endPoints/userApi';
import { Login, initialLoginState } from '@/interfaces/request/auth/Login';
import { useAppDispatch } from '@/redux/hooks';

export const useLogin = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [login, { isLoading, error }] = useLoginMutation();
  const [formData, setFormData] = useState<Login>(initialLoginState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await login(formData).unwrap();
      dispatch(setUser(response.token));
      router.push('/dashboard');
    } catch (err) {
      console.error('Login failed:', err);
    }
  };
  return { formData, setFormData, handleChange, handleSubmit, isLoading, error };
};
