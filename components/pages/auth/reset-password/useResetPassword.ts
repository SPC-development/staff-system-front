import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useResetPasswordMutation } from '@/redux/services/endPoints/userApi';

export const useResetPassword = () => {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const router = useRouter();

  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    try {
      const response = await resetPassword({
        password: formData.password,
      }).unwrap();
      alert(response.message);
      router.push('/login');
    } catch {
      setError('Failed to reset password. Please try again.');
    }
  };

  return { formData, setFormData, handleSubmit, isLoading, error };
};
