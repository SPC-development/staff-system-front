'use client';
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogActions } from '@mui/material';
import SelectInput from '@/components/ui/forms/inputs/SelectInput';
import Button from '@/components/ui/buttons/Button';
import Label from '@/components/ui/forms/Label';

interface SetReminderModalProps {
  open: boolean;
  onClose: () => void;
  onSet: (value: string) => void;
}

const SetReminderModal: React.FC<SetReminderModalProps> = ({ open, onClose, onSet }) => {
  const [reminderTime, setReminderTime] = useState('15_min');

  const reminderOptions = [
    { value: '15_min', label: '15 Min' },
    { value: '30_min', label: '30 Min' },
    { value: '1_hour', label: '1 Hour' },
  ];

  const handleSet = () => {
    onSet(reminderTime);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        style: { borderRadius: '12px', padding: '10px' },
      }}
    >
      <DialogContent>
        <h2 className="text-xl font-bold mb-6 text-primary-dark">Reminder</h2>

        <div className="flex items-center justify-between gap-4">
          <Label htmlFor="reminder-time" className="text-gray-600 whitespace-nowrap">
            Reminder Before
          </Label>
          <div className="w-[200px]">
            <SelectInput
              id="reminder-time"
              value={reminderTime}
              onChange={(e) => setReminderTime(e.target.value as string)}
              options={reminderOptions}
              fullWidth
            />
          </div>
        </div>
      </DialogContent>
      <DialogActions className="p-6">
        <Button onClick={handleSet} className="bg-primary-default text-white-default px-8 py-2 rounded-md">
          Set
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SetReminderModal;
