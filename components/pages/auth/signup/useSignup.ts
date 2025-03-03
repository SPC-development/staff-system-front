import React, { useState } from 'react';
import { useSignupMutation } from '@/redux/services/endPoints/userApi';
import { setUser } from '@/redux/features/auth/authSlice';
import { Signup, initialSignupState } from '@/interfaces/request/auth/Signup';
import { useAppDispatch } from '@/redux/hooks';


export const useSignup = () => {
  const dispatch = useAppDispatch();
  const [signup, { isLoading, error }] = useSignupMutation();
  const [formData, setFormData] = useState<Signup>(initialSignupState);
  const [successMessage, setSuccessMessage] = useState<string>();
  const [errorMessage, setErrorMessage] = useState<string>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await signup(formData).unwrap();
      dispatch(setUser({
        accessToken: response.accessToken,
        refreshToken: response.refreshToken
      }));
      console.log('User signed up successfully:', response.accessToken);
      setSuccessMessage('Signup successful! Welcome.');
    } catch (err) {
      console.log('signup failed:', err);
      setErrorMessage('Signup failed. Please try again.');
    }
  };
  return { formData, handleChange, handleSubmit, isLoading, error, successMessage, errorMessage };
};

