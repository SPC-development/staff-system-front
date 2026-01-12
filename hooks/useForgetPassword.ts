'use client';
import { useState } from 'react';
import { useForgetPasswordMutation } from '@/redux/services/endPoints/userEndPoints';

export const useForgetPassword = () => {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [sendCode, { isLoading }] = useForgetPasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      await sendCode({ email }).unwrap();
      setMessage('Check your email for reset code.');
    } catch {
      setError('Failed to send reset code. Please try again.');
    }
  };
  return { email, setEmail, handleSubmit, isLoading, error, message };
};
