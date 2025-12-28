import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Credentials, initialLoginState } from '@/interfaces/request/auth/Credentials';
import Cookies from 'js-cookie';
import { useAuth } from '@/hooks/useAuth';

export const useLogin = () => {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState<Credentials>(initialLoginState);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [target, setTarget] = useState<string>('');

  useEffect(() => {
    const storedTarget = Cookies.get('targetPath');
    if (storedTarget) {
      setTarget(storedTarget);
      Cookies.remove('targetPath');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage('');
    try {
      await login(formData.email, formData.password);
      // AuthProvider handles redirect
    } catch (err: any) {
      console.error('Login failed:', err);
      setErrorMessage(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return { formData, setFormData, handleChange, handleSubmit, isLoading, errorMessage };
};
