import React from 'react';
import { useForm } from 'react-hook-form';
import { TextInput, FormRow, Label } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';
import { Divider } from '@/components/ui/typography/Divider';

const ChangePasswordForm = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md">
      <FormRow>
        <Label htmlFor="oldPassword">Old Password</Label>
        <TextInput type="password" id="oldPassword" {...register('oldPassword')} required />
      </FormRow>
      <Divider className="my-10" color="primary" variant="dark" />
      <FormRow>
        <Label htmlFor="newPassword">New Password</Label>
        <TextInput type="password" id="newPassword" {...register('newPassword')} required />
      </FormRow>
      <FormRow>
        <Label htmlFor="confirmNewPassword">Confirm New Password</Label>
        <TextInput type="password" id="confirmNewPassword" {...register('confirmNewPassword')} required />
      </FormRow>
      <div className="flex justify-end mt-4">
        <Button type="submit">Save Changes</Button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;
