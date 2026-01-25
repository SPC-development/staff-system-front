import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useResetPasswordMutation } from '@/redux/services/endPoints/userEndPoints';

export const useResetPassword = () => {
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState<string>('');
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
      setSuccessMessage(response.message);
      setTimeout(() => {
        router.push('/login');
      }, 5000);

      alert('You will be automatically redirected to the login page in 5 seconds.');
    } catch {
      setError('Failed to reset password. Please try again.');
    }
  };

  return { formData, setFormData, handleSubmit, isLoading, error, successMessage };
};
