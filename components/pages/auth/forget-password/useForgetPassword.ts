import { useState } from "react";
import { useRouter } from 'next/navigation';
import { useSendCodeMutation } from '@/redux/services/endPoints/userApi';
import { PATHS } from '@/utils/router.helper';


export const useForgetPassword = () => {
  const [email, setEmail] = useState<string>('');
  const [error, setError] = useState('');
  const [sendCode, { isLoading }] = useSendCodeMutation();
  const router = useRouter();
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      await sendCode({ email }).unwrap();
      alert('Check your email for reset code.');
      router.push(PATHS.AUTH.RESET_PASS);
    } catch {
      setError('Failed to send reset code. Please try again.');
    }
  };
  return { email, setEmail, handleSubmit, isLoading, error };
  
}