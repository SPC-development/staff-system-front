import React from 'react';
import { useForm } from 'react-hook-form';
import { TextInput, FormRow, Label } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';
import Link from 'next/link';
import Separator from '@/components/ui/sperator';

const ChangePasswordForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md my-4 bg-white rounded-lg">
      <FormRow>
        <div className="flex justify-between items-center">
          <Label htmlFor="oldPassword">Old Password</Label>
          <Link href="/forgot-password" className="text-primary-default text-base">
            forget password ?
          </Link>
        </div>
        <TextInput type="password" id="oldPassword" {...register('oldPassword')} required />
      </FormRow>
      <Separator />
      <FormRow>
        <Label htmlFor="newPassword">New Password</Label>
        <TextInput type="password" id="newPassword" {...register('newPassword')} required />
      </FormRow>
      <FormRow>
        <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
        <TextInput type="password" id="confirmNewPassword" {...register('confirmNewPassword')} required />
      </FormRow>
      <div className="flex justify-end mt-4">
        <Button type="submit" bgColor="primary" textWeight="semibold">
          Save Changes
        </Button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;
