'use client';

import { FormRow, TextInput, Label, SelectInput } from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';
import React, { useEffect, useState } from 'react';
import { PROJECTS } from '@/mock/Projects';
import { USER } from '@/mock/UserData';
import Button from '@/components/ui/buttons/Button';
import ButtonGroup from '@/components/ui/buttons/ButtonGroup';
import AccessTimeFilledIcon from '@mui/icons-material/AccessTimeFilled';
import { InputAdornment, OutlinedInput } from '@mui/material';
import Modal from '@/components/ui/display/Modal';
import CardAlert from '@/components/ui/display/CardAlert';
import Meeting from '@/interfaces/Meeting';
import MultiSelectInput from '@/components/ui/forms/inputs/MultiSelectInput';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const MeetingForm = () => {
  const defaultMeeting: Meeting = {
    id: '',
    project: { id: '', title: '' },
    members: [],
    meetingLink: '',
    reminder: '15 Min', // Default reminder (e.g., 15 minutes before the meeting)
    date: new Date(), // Default to today's date
    startTime: new Date(), // Default to current time
    endTime: new Date(), // Default to current time
    Description: '',
    createdBy: {
      id: '',
      firstname: '',
      lastname: '',
      role: '',
    },
    isCreator: false,
  };
  const [formData, setFormData] = useState<Meeting>(defaultMeeting);
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const timeTable = [
    { value: '1', label: '08:00 AM' },
    { value: '2', label: '09:00 AM' },
    { value: '3', label: '10:00 AM' },
    { value: '4', label: '11:00 AM' },
    { value: '5', label: '12:00 AM' },
    { value: '6', label: '13:00 AM' },
    { value: '7', label: '14:00 AM' },
    { value: '8', label: '15:00 AM' },
    { value: '9', label: '16:00 AM' },
  ];

  const handleChange = (field: keyof Meeting, value: string | Date) => {
    setFormData((prev) => ({
      ...prev,
      [field]: field === 'project' ? PROJECTS.find((p) => p.id === value) || { id: '', title: '' } : value,
    }));
  };
  const handleMembersChange = (selectedNames: string[]) => {
    console.log('Selected Names:', selectedNames); // Debugging
    setSelectedNames(selectedNames);

    // Find the corresponding user objects based on selected names
    const selectedUsers = USER.filter((user) => selectedNames.includes(`${user.id}`));

    setFormData((prev) => ({
      ...prev,
      members: selectedUsers, // Update members in formData
    }));
  };
  useEffect(() => {
    // Update selectedNames after formData is updated
    if (formData.members) {
      setSelectedNames(formData.members.map((member) => `${member.id}`));
    }
  }, [formData]);
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };
  return (
    <>
      <PageHeader title="new meeting" addBackButton={true} />
      <form onSubmit={handleSubmit} className="mt-7">
        <FormRow>
          <Label htmlFor={'Select Project'} required>
            Project Name
          </Label>
          <SelectInput
            id="ProjectName"
            required={true}
            placeholderText="Choose a Project"
            onChange={(e) => handleChange('project', e.target.value)}
            value={formData.project.id}
            options={[
              ...PROJECTS.map((project) => ({
                value: project.id,
                label: project.title,
              })),
            ]}
          />
        </FormRow>
        <FormRow>
          <Label htmlFor={'Select Members'} required>
            Members
          </Label>
          <MultiSelectInput
            id="ProjectMembers"
            required={true}
            placeholderText="Members"
            options={[
              ...USER.map((user) => ({
                value: user.id,
                label: user.firstname + ' ' + user.lastname,
              })),
            ]}
            value={selectedNames}
            onChange={handleMembersChange}
            renderValue={(selected) => (
              <div className="flex items-center flex-wrap gap-1">
                {selected.length > 0 ? (
                  USER.filter((user) => selected.includes(`${user.id}`)).map((user) => (
                    <div key={user.id} className="flex items-center">
                      <p>{user.firstname}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-secondary">Select Members</p>
                )}
              </div>
            )}
          />
        </FormRow>
        <div className="w-full flex flex-row justify-between items-center">
          <FormRow className="w-[47%]">
            <Label htmlFor={'meetingLink'} required>
              Meeting Link
            </Label>
            <TextInput id="meetingLink" type="text" placeholder="Meeting Link" required={true} />
          </FormRow>
          <FormRow className="w-[47%]">
            <Label htmlFor={'reminder'}>Reminder</Label>
            <SelectInput
              id="reminder"
              placeholderText="15 Min"
              options={[
                { value: '15', label: '15 Min' },
                { value: '30', label: '30 Min' },
                { value: '1', label: '1 Hour' },
              ]}
            />
          </FormRow>
        </div>
        <div className="w-full flex flex-row justify-between items-center">
          <FormRow className="w-[47%]">
            <Label htmlFor={'date'} required>
              Date
            </Label>
            <TextInput id="date" type="date" placeholder="Select A Valuable Date" required={true} />
          </FormRow>
          <FormRow className="w-[47%]">
            <Label htmlFor={'time'} required>
              Time
            </Label>

            <div className="w-full flex flex-row justify-between items-center gap-2">
              <SelectInput
                id="startTime"
                options={timeTable}
                input={
                  <OutlinedInput
                    endAdornment={
                      <InputAdornment position="end">
                        <AccessTimeFilledIcon />
                      </InputAdornment>
                    }
                  />
                }
                className="flex-1"
                placeholderText="00:00 AM "
              />
              <SelectInput
                id="endTime"
                options={timeTable}
                input={
                  <OutlinedInput
                    endAdornment={
                      <InputAdornment position="end">
                        <AccessTimeFilledIcon />
                      </InputAdornment>
                    }
                  />
                }
                className="flex-1"
                placeholderText="00:00 AM "
              />
            </div>
          </FormRow>
        </div>
        <FormRow>
          <Label htmlFor={'description'} required>
            Description
          </Label>
          <TextInput
            id="description"
            type="text"
            placeholder="Description Of Meeting"
            required={true}
            multiline={true}
          />
        </FormRow>
        <ButtonGroup>
          <Button type="submit" bgColor="primary" width="fit" textSize="2xl" textWeight="semibold">
            Create
          </Button>
        </ButtonGroup>
      </form>
      <Modal
        open={open}
        onClose={handleClose}
        className="
    absolute 
    top-[30%]
    left-1/2 
    transform -translate-x-1/2 
    w-1/4
    h-60%
    bg-secondary-light
    shadow-lg 
    p-4 
    rounded-lg
  "
      >
        <CardAlert
          icon={<CheckCircleIcon className="text-green-700" style={{ fontSize: 60 }} />}
          title="Successfully Created"
          description="The meeting has been created successfully, it will be sent to all members"
          buttonTitle="SUBMITE"
          onClose={handleClose}
        />
      </Modal>
    </>
  );
};

export default MeetingForm;
