'use client';

import { SelectChangeEvent } from '@mui/material';
import { FormEventHandler, useState } from 'react';
import Rating from '@/components/atoms/Rating';
import Button from '@/components/atoms/Button';
import FormRow from '@/components/atoms/FormRow';
import Label from '@/components/atoms/Lable';
import SelectInput from '@/components/atoms/SelectInput';

interface RatingFormProps {
  defaultValue: number;
  onSubmit: (value: number) => void;
}

const RatingForm: React.FC<RatingFormProps> = ({ defaultValue, onSubmit }) => {
  const [value, setValue] = useState<number>(defaultValue);

  const onSubmitHandler: FormEventHandler<HTMLFormElement> = (event) => {
    event.preventDefault();
    onSubmit(value);
  };

  return (
    <form onSubmit={onSubmitHandler}>
      <FormRow>
        <Label htmlFor="rating" className="text-2xl font-bold !text-black">
          Rating
        </Label>
        <div className="flex flex-row gap-4 justify-between items-center">
          <div className="w-[78%]">
            <SelectInput
              id="rating"
              options={[
                { label: '0', value: '0' },
                { label: '0.5', value: '0.5' },
                { label: '1', value: '1' },
                { label: '1.5', value: '1.5' },
                { label: '2', value: '2' },
                { label: '2.5', value: '2.5' },
                { label: '3', value: '3' },
                { label: '3.5', value: '3.5' },
                { label: '4', value: '4' },
                { label: '4.5', value: '4.5' },
                { label: '5', value: '5' },
              ]}
              value={value.toString()}
              onChange={(e: SelectChangeEvent) => setValue(parseFloat(e.target.value))}
            />
          </div>
          <div className="w-[20%] bg-secondary-light h-full py-2 rounded-xl text-center">
            <Rating value={value ?? 0} readOnly={false} onChange={(_, value) => setValue(value ?? 0)} />
          </div>
        </div>
        <div className="pt-12 flex w-full justify-end">
          <Button type="submit">Save Rating</Button>
        </div>
      </FormRow>
    </form>
  );
};

export default RatingForm;
