'use client';
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import SelectInput from '@/components/ui/forms/inputs/SelectInput';
import TextInput from '@/components/ui/forms/inputs/TextInput';
import Button from '@/components/ui/buttons/Button';
import Label from '@/components/ui/forms/Label';

const BookMeetingForm = () => {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      project: '',
      manager: '',
      date: '',
      time: '',
      subject: '',
    },
  });

  const onSubmit = (_data: any) => {
    // Submit logic
  };

  // Mock Options
  const projectOptions = [
    { value: 'law_website', label: 'Law Website' },
    { value: 'ecommerce_app', label: 'E-commerce App' },
  ];
  const managerOptions = [
    { value: 'saba_atallah', label: 'Saba Atallah' },
    { value: 'ahmed_ali', label: 'Ahmed Ali' },
  ];
  const dateOptions = [
    { value: '2024-09-02', label: '2 Sep 2024' },
    { value: '2024-09-03', label: '3 Sep 2024' },
  ];
  const timeOptions = [
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mt-8 flex flex-col gap-6 w-full max-w-5xl">
      <div className="grid lg:grid-cols-2 sm:grid-cols-1 gap-6">
        <div className="flex flex-col gap-2">
          <Label htmlFor="project">Project Name</Label>
          <Controller
            name="project"
            control={control}
            render={({ field }) => (
              <SelectInput id="project" placeholder="Select Project" {...field} options={projectOptions} />
            )}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="manager">Project Manager</Label>
          <Controller
            name="manager"
            control={control}
            render={({ field }) => (
              <SelectInput id="manager" placeholder="Select Manager" {...field} options={managerOptions} />
            )}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="date">Date</Label>
          <Controller
            name="date"
            control={control}
            render={({ field }) => <SelectInput id="date" placeholder="Select Date" {...field} options={dateOptions} />}
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="time">Time</Label>
          <Controller
            name="time"
            control={control}
            render={({ field }) => <SelectInput id="time" placeholder="Select Time" {...field} options={timeOptions} />}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="subject">Subject</Label>
        <Controller
          name="subject"
          control={control}
          render={({ field }) => (
            <TextInput
              id="subject"
              type="text"
              {...field}
              placeholder="Subject of Meeting"
              className="bg-gray-50 h-[231px]"
            />
          )}
        />
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSubmit(onSubmit)} className="bg-primary-default text-white-default w-fit px-10">
          Send
        </Button>
      </div>
    </form>
  );
};

export default BookMeetingForm;
