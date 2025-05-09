import { useState } from 'react';
import { useForm } from 'react-hook-form';

interface FormValues {
  projectName: string;
  employeeName: string;
  subject: string;
}

export const useFollowUpForm = () => {
  const { register, handleSubmit, setValue, watch } = useForm<FormValues>({
    defaultValues: {
      projectName: '',
      employeeName: '',
      subject: '',
    },
  });

  const [fileName, setFileName] = useState<string>('Upload The File');

  const subject = watch('subject');
  const projectName = watch('projectName');
  const employeeName = watch('employeeName');

  const onSubmit = (data: any) => {
    console.log(data);
  };
  return {
    register,
    handleSubmit,
    setValue,
    watch,
    fileName,
    setFileName,
    subject,
    projectName,
    employeeName,
    onSubmit,
  };
};
