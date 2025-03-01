import React, { useState } from 'react';
import { useSignupMutation } from '@/redux/services/endPoints/userApi';
import { setUser } from '@/redux/features/auth/authSlice';
import { Signup, initialSignupState } from '@/interfaces/request/auth/Signup';
import { useAppDispatch } from '@/redux/hooks';
import { log } from 'console';


export const useSignup = () => {
  const dispatch = useAppDispatch();
  const [signup, { isLoading, error }] = useSignupMutation();
  const [formData, setFormData] = useState<Signup>(initialSignupState);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await signup(formData).unwrap();
      console.log(respone.refreshToken);
      dispatch(setUser(response.refreshToken));
      console.log('User signed up successfully:', response.token);
    } catch (err) {
      console.log('signup failed:', err);
    }
  };
  return { formData, handleChange, handleSubmit, isLoading, error };
};

