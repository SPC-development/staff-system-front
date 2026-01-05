import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { TextField, Button, Box, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider/LocalizationProvider';
import { AdapterMoment } from '@mui/x-date-pickers/AdapterMoment';

interface CreateMeetingFormProps {
  onSubmit: (data: any) => void;
}

const CreateMeetingForm: React.FC<CreateMeetingFormProps> = ({ onSubmit }) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      meetingTitle: '',
      members: [],
      meetingLink: '',
      meetingReminder: '',
      meetingDate: null,
      meetingStartTime: null,
      meetingEndTime: null,
      meetingDescription: '',
    },
  });

  const members = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alice Johnson' },
    { id: 4, name: 'Bob Brown' },
    { id: 5, name: 'Charlie Davis' },
    { id: 6, name: 'Diana Evans' },
    { id: 7, name: 'Frank Green' },
    { id: 8, name: 'Grace Harris' },
    { id: 9, name: 'Henry Irving' },
    { id: 10, name: 'Ivy Jackson' },
  ];

  const meetingReminder = [
    { value: '10_minutes', label: '10 Minutes Before' },
    { value: '15_minutes', label: '15 Minutes Before' },
    { value: '30_minutes', label: '30 Minutes Before' },
    { value: '1_hour', label: '1 Hour Before' },
    { value: '1_day', label: '1 Day Before' },
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterMoment}>
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 bg-white rounded-lg shadow-sm flex flex-col gap-5">
        <Box>
          <Controller
            name="meetingTitle"
            control={control}
            rules={{ required: 'Project name is required' }}
            render={({ field }) => (
              <TextField
                {...field}
                label="Project Name"
                variant="outlined"
                fullWidth
                error={!!errors.meetingTitle}
                helperText={errors.meetingTitle?.message as string}
              />
            )}
          />
        </Box>

        <Box>
          <Controller
            name="members"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel id="members-label">Members</InputLabel>
                <Select
                  {...field}
                  labelId="members-label"
                  label="Members"
                  multiple
                  renderValue={(selected) =>
                    (selected as number[]).map((id) => members.find((m) => m.id === id)?.name).join(', ')
                  }
                >
                  {members.map((m) => (
                    <MenuItem key={m.id} value={m.id}>
                      {m.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Box>

        <Box>
          <Controller
            name="meetingLink"
            control={control}
            rules={{ required: 'Meeting link is required' }}
            render={({ field }) => <TextField {...field} label="Meeting Link" variant="outlined" fullWidth />}
          />
        </Box>

        <Box>
          <Controller
            name="meetingReminder"
            control={control}
            render={({ field }) => (
              <FormControl fullWidth className="mt-5">
                <InputLabel id="reminder-label">Reminder</InputLabel>
                <Select {...field} labelId="reminder-label" label="Meeting Reminder">
                  {meetingReminder.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
        </Box>

        <Box className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Controller
            name="meetingDate"
            control={control}
            rules={{ required: 'Date is required' }}
            render={({ field }) => (
              <DatePicker
                {...field}
                label="Meeting Date"
                value={field.value}
                onChange={(newValue) => field.onChange(newValue)}
                slotProps={{ textField: { fullWidth: true, error: !!errors.meetingDate } }}
              />
            )}
          />
          <Box className="flex gap-2">
            <Controller
              name="meetingStartTime"
              control={control}
              rules={{ required: 'Start time is required' }}
              render={({ field }) => (
                <TimePicker
                  label="Start Time"
                  value={field.value}
                  onChange={(newValue) => field.onChange(newValue)}
                  slotProps={{ textField: { fullWidth: true, error: !!errors.meetingStartTime } }}
                />
              )}
            />
            <Controller
              name="meetingEndTime"
              control={control}
              rules={{ required: 'End time is required' }}
              render={({ field }) => (
                <TimePicker
                  label="End Time"
                  value={field.value}
                  onChange={(newValue) => field.onChange(newValue)}
                  slotProps={{ textField: { fullWidth: true, error: !!errors.meetingEndTime } }}
                />
              )}
            />
          </Box>
        </Box>

        <Controller
          name="meetingDescription"
          control={control}
          render={({ field }) => (
            <TextField {...field} label="Description" variant="outlined" fullWidth multiline rows={3} />
          )}
        />

        <Box className="flex justify-end mt-4">
          <Button
            type="submit"
            variant="contained"
            className="bg-primary-default px-8 py-2 rounded-lg text-white font-semibold"
          >
            Create
          </Button>
        </Box>
      </form>
    </LocalizationProvider>
  );
};

export default CreateMeetingForm;
