import React, { useState } from 'react';
import { useSignupMutation } from '@/redux/services/endPoints/userEndPoints';
import { ISignup, initialSignupState } from '@/interfaces/request/auth/Signup';

export const useSignup = () => {
  const [signup, { isLoading, error }] = useSignupMutation();
  const [formData, setFormData] = useState<ISignup>(initialSignupState);
  const [successMessage, setSuccessMessage] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signup(formData).unwrap();
      setSuccessMessage('Signup successful! Welcome.');
    } catch {
      setErrorMessage('Signup failed. Please try again.');
    }
  };
  return { formData, handleChange, handleSubmit, isLoading, error, successMessage, errorMessage };
};
