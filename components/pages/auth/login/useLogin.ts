import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Credentials, initialLoginState } from '@/interfaces/request/auth/Credentials';
import { useLoginMutation } from '@/redux/services/authApi';
import Cookies from 'js-cookie';
import { useAppDispatch } from '@/redux/hooks';

export const useLogin = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [login, { isLoading, error }] = useLoginMutation();
  const [formData, setFormData] = useState<Credentials>(initialLoginState);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [target, setTarget] = useState<string>('');

  useEffect(() => {
    const storedTarget = Cookies.get('targetPath');
    if (storedTarget) {
      setTarget(storedTarget);
      Cookies.remove('targetPath');
    }
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(formData).unwrap();
      router.push(target || '/dashboard');
    } catch (err: any) {
      console.error('Login failed:', err);
      setErrorMessage(err?.data?.message || 'Login failed. Please try again.');
    }
  };
  return { formData, setFormData, handleChange, handleSubmit, isLoading, error, errorMessage };
};
