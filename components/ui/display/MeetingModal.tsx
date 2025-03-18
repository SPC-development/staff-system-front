'use client';

import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { MEETING } from '@/mock/MeetingsData';
import GroupIcon from '@mui/icons-material/Group';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import NotificationsIcon from '@mui/icons-material/Notifications';
import Meeting from '@/interfaces/Meeting';
import { USER } from '@/mock/UserData';
import { H2 } from '../typography/Heading';
import { SelectInput, TextInput } from '../forms';
import Modal from './Modal';
import { InputAdornment, OutlinedInput } from '@mui/material';
import MultiSelectInput from '../forms/inputs/MultiSelectInput';
import ArticleIcon from '@mui/icons-material/Article';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AttachmentIcon from '@mui/icons-material/Attachment';
import WatchLaterIcon from '@mui/icons-material/WatchLater';
import Button from '../buttons/Button';

interface Event {
  id: string;
  title: string;
  start: Date;
  end: Date;
}

interface MeetingModalProps {
  open: boolean;
  onClose: () => void;
  event: Event | null;
  onSave: (updatingMeeting: Meeting) => void;
}

const MeetingModal: React.FC<MeetingModalProps> = ({ open, onClose, event, onSave }) => {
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
  const selectedMeeting = MEETING.find((meeting) => meeting.id === event?.id);

  useEffect(() => {
    if (selectedMeeting) {
      setFormData({ ...selectedMeeting }); // Sync when `selectedMeeting` is available
    }
  }, [selectedMeeting]); // Dependency array ensures this runs only when `selectedMeeting` updates
  useEffect(() => {
    // Update selectedNames after formData is updated
    if (formData.members) {
      setSelectedNames(formData.members.map((member) => `${member.firstname} ${member.lastname}`));
    }
  }, [formData]);

  if (!selectedMeeting) return null;

  const handleChange = (field: keyof Meeting, value: string | Date) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };
  const handleMembersChange = (selectedNames: string[]) => {
    setSelectedNames(selectedNames);

    // Find the corresponding user objects based on selected names
    const selectedUsers = USER.filter((user) => selectedNames.includes(`${user.firstname} ${user.lastname}`));

    setFormData((prev) => ({
      ...prev,
      members: selectedUsers, // Update members in formData
    }));
  };

  const USER_NAMES = USER.map((user) => `${user.firstname} ${user.lastname}`);

  const mappedOptions = USER_NAMES.map((name) => ({
    value: name, // The 'name' will be both value and label
    label: name,
  }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      aria-labelledby="meeting-title"
      className="
    absolute 
    top-[15%]
    left-1/2 
    transform -translate-x-1/2 
    w-1/5
    min-h-[70%] 
    bg-secondary-light
    shadow-lg 
    p-4 
    rounded-lg
  "
    >
      <div>
        <form onSubmit={handleSubmit}>
          <H2 className="mb-4 text-xxl font-bold text-gray-500">{formData.project.title}</H2>
          {/* Date Display */}
          <div className="border border-gray-500 rounded-md flex items-center">
            <TextInput
              id="meetingDate"
              type="date"
              required={true}
              value={moment(formData.date).format('YYYY-MM-DD')}
              onChange={(e) => handleChange('date', new Date(e.target.value))}
              disabled={!formData.isCreator}
              startIcon={
                !formData.isCreator ? (
                  <CalendarMonthIcon className="mr-1 text-gray-500 -translate-y-[9px] translate-x-[12px]" />
                ) : null
              }
            />
          </div>
          {/* Meeting Link */}
          <div className="border border-gray-500 rounded-md flex items-center mt-4 px-2 py-1 w-full relative">
            <TextInput
              id="meetingLink"
              type="url"
              required={true}
              // value={formData.meetingLink || ''}
              onChange={(e) => handleChange('meetingLink', e.target.value)}
              disabled={!formData.isCreator}
              startIcon={
                <a
                  href={formData.meetingLink}
                  className=" group text-gray-600 hover:text-green-500 hover:underline transition duration-300 flex items-center absolute "
                >
                  <AttachmentIcon className=" absolute text-gray-500 group-hover:text-green-500 cursor-pointer rotate-[135deg] translate-y-[-10%] translate-x-[-24%]  fill-current" />
                  <p className="pl-5  fill-current">{formData.meetingLink}</p>
                </a>
              }
            />
          </div>
          {/* Time Range */}
          <div className="flex items-center w-full mt-4 space-x-5">
            {/* Start Time */}
            <div className="w-[40%] border border-gray-500 rounded-md">
              <TextInput
                id="meetingStartTime"
                type="time"
                required={true}
                className="p-0 m-0"
                value={moment(formData.startTime).format('HH:mm')}
                disabled={!formData.isCreator}
                onChange={(e) => handleChange('startTime', moment(e.target.value, 'HH:mm').toDate())}
                startIcon={!formData.isCreator ? <WatchLaterIcon className="text-gray-500 -translate-y-2" /> : null}
              />{' '}
            </div>

            {/* Spacer (separator between start and end time) */}
            <div className="flex items-center justify-center w-6 ">
              <span className="w-6 h-1 bg-primary-default rounded-md"></span>
            </div>

            {/* End Time */}
            <div className="w-[40%] border border-gray-500 rounded-md">
              <TextInput
                id="meetingEndTime"
                type="time"
                required={true}
                className="p-0 m-0"
                value={moment(formData.endTime).format('hh:mm')}
                disabled={!formData.isCreator}
                onChange={(e) => handleChange('endTime', moment(e.target.value, 'HH:mm').toDate())}
                startIcon={!formData.isCreator ? <WatchLaterIcon className="text-gray-500 -translate-y-2" /> : null}
              />
            </div>
          </div>

          {/* Reminder */}
          <div className="border border-gray-500 rounded-md mt-4">
            <SelectInput
              id="meetingReminder"
              required={true}
              options={[
                { value: '15 Min', label: '15 Min' },
                { value: '30 Min', label: '30 Min' },
                { value: '1 H', label: '1 Hour' },
              ]}
              value={formData.reminder}
              onChange={(e) => handleChange('reminder', e.target.value)}
              disabled={!formData.isCreator}
              input={
                <OutlinedInput
                  endAdornment={
                    <InputAdornment position="start">
                      <NotificationsIcon sx={{ marginRight: 1, color: 'grey' }} />
                    </InputAdornment>
                  }
                />
              }
            />
          </div>
          <div className="border border-gray-500 rounded-md mt-4">
            <MultiSelectInput
              id="meetingmembers"
              options={mappedOptions}
              value={selectedNames}
              // onChange={(selectedNames) => setSelectedNames(selectedNames)}
              onChange={handleMembersChange}
              disabled={!formData.isCreator}
              className="min-w-[150px] h-[70px] pl-0 pr-0 border-none ]"
              renderValue={(selected) => (
                <div className="flex items-center flex-wrap gap-1">
                  <GroupIcon className="mr-1 text-gray-500" />
                  {selected.length > 0 ? (
                    USER.filter((user) => selected.includes(`${user.firstname} ${user.lastname}`)).map((user) => (
                      <div key={user.id} className="flex items-center">
                        <FiberManualRecordIcon className="mr-1 text-gray-200" />
                        <p>{user.firstname}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-secondary">Select Members</p>
                  )}
                </div>
              )}
            />
          </div>
          <div className="border border-gray-500 rounded-md  mt-4 pl-4 pt-2 flex items-center">
            <TextInput
              id="meetingDescription"
              type="textarea"
              value={formData?.Description}
              onChange={(e) => handleChange('Description', e.target.value)}
              placeholder="Description"
              startIcon={<ArticleIcon className="text-gray-500 transform -translate-y-[20px]   " />}
              rows={2}
              disabled={!formData.isCreator}
            />
          </div>
          <div className="  mt-4 flex justify-end">
            {formData.isCreator ? (
              <Button type="submit" className=" margin-top: 1px; margin-right: 2px;">
                Update
              </Button>
            ) : null}
          </div>
        </form>
      </div>
    </Modal>
  );
};

export default MeetingModal;
