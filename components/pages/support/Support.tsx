'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import Text from '@/components/ui/typography/Text';
import Button from '@/components/ui/buttons/Button';
import { FormRow, Label } from '@/components/ui/forms';
import { TextField } from '@mui/material';

export default function Support() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (title !== '' && message !== '') {
      console.log('Title:', title);
      console.log('Message:', message);
      setTitle('');
      setMessage('');
    } else {
      console.log('Either Message Title or Subject or both are empty!');
    }
  };

  return (
    <FormRow className="gap-4 mt-4 mb-8">
      <PageHeader title="Support" addBackButton={false} />
      <Text size="xl" className="my-3 rounded p-1 bg-secondary-light mb-3">
        Any Problems Faced You On The Dashboard Or The Problems Will Be Solved
        By The Company&apos;s Management
      </Text>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <Label
          htmlFor="title-value"
          size="2xl"
          weight="semibold"
          className="!text-black !ml-0"
        >
          The Title
        </Label>
        <TextField
          id="title-value"
          label="Problem Title"
          variant="outlined"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          fullWidth
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: 'secondary.light',
            borderRadius: 4,
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
          }}
        />

        <Label
          htmlFor="subject-value"
          size="2xl"
          weight="semibold"
          className="!text-black !ml-0"
        >
          The Subject
        </Label>
        <TextField
          id="subject-value"
          label="Problem Description"
          variant="outlined"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          multiline
          rows={5}
          fullWidth
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#2FB8960D',
            minHeight: '150px',
            borderRadius: 4,
            '& .MuiOutlinedInput-notchedOutline': {
              border: 'none',
            },
          }}
        />

        <div className="flex justify-end">
          <Button
            type="submit"
            width="fit"
            bgColor="primary"
            bgVariant="dark"
            textColor="white"
            textSize="xl"
            textWeight="medium"
            borderColor="secondary"
            borderWidth="none"
          >
            Send
          </Button>
        </div>
      </form>
    </FormRow>
  );
}
