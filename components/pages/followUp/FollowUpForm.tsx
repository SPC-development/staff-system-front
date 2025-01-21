'use client';

import { useState } from 'react';
import PageHeader from '@/components/ui/navigation/PageHeader';
import { TextField, Button as MUIButton } from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import Text from '@/components/ui/typography/Text';
import { RECENT_PROJECTS } from '@/mock/RecentProjects';
import { FormRow, SelectInput } from '@/components/ui/forms';
import Label from '@/components/ui/forms/Label';
import Button from '@/components/ui/buttons/Button';

export default function FollowUpForm() {
  const [project, setProject] = useState(RECENT_PROJECTS[0].projectTitle); // demo value
  const [employee, setEmployee] = useState('Muhammad Fawad'); // demo value
  const [subject, setSubject] = useState('');
  const [attachment, setAttachment] = useState<File>();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (project !== '' && employee !== '' && subject !== '') {
      console.log('project:', project);
      console.log('employee:', employee);
      console.log('subject:', subject);
      console.log('attachment:', attachment);
      setProject('');
      setEmployee('');
      setSubject('');
      setAttachment(undefined);
    } else {
      console.log('Either Project, Subject or Employee are empty!');
    }
  };

  return (
    <>
      <PageHeader title="Follow-Up Employees" addBackButton={false} />

      <Text size="xl" className="my-3 rounded p-1 bg-secondary-light">
        You Can Contact With Any Employee Via Email
      </Text>

      <form onSubmit={handleSubmit}>
        <FormRow className="flex flex-col gap-4 mt-4 mb-8">
          <div className="flex justify-between gap-4">
            <div className="flex flex-col flex-grow gap-4">
              <Label
                htmlFor="project-value-select"
                size="2xl"
                weight="semibold"
                className="!text-black"
              >
                Project
              </Label>
              <SelectInput
                id="project-value-select"
                value={project}
                label="Select Project"
                onChange={(event) => {
                  const newValue = event.target.value;
                  if (newValue) {
                    setProject(newValue);
                  }
                }}
                options={RECENT_PROJECTS.map((project) => ({
                  value: project.projectTitle,
                  label: project.projectTitle,
                }))}
              />
            </div>
            <div className="flex flex-col flex-grow gap-4">
              <Label
                htmlFor="employee-value-select"
                size="2xl"
                weight="semibold"
                className="!text-black"
              >
                Employee
              </Label>
              <SelectInput
                id="employee-value-select"
                value={employee}
                label="Select Employee"
                onChange={(event) => {
                  const newValue = event.target.value;
                  if (newValue) {
                    setEmployee(newValue);
                  }
                }}
                options={[
                  { value: 'Muhammad Fawad', label: 'Muhammad Fawad' },
                  { value: 'Salman Iyad', label: 'Salman Iyad' },
                  { value: 'Ahmed Khalid', label: 'Ahmed Khalid' },
                ]}
              />
            </div>
          </div>

          <Label
            htmlFor="subject-textfield"
            size="2xl"
            weight="semibold"
            className="!text-black"
          >
            The Subject
          </Label>
          <TextField
            id="subject-textfield"
            variant="outlined"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            fullWidth
            multiline
            rows={5}
            sx={{
              bgcolor: 'secondary.light',
              borderRadius: 4,
              minHeight: '150px',
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none',
              },
            }}
          />

          <Label
            htmlFor="attachment-field"
            size="2xl"
            weight="semibold"
            className="!text-black"
          >
            The Attachment
          </Label>

          <div className="flex items-center relative">
            <TextField
              id="attachment-field"
              fullWidth
              value={attachment ? attachment.name : ''}
              placeholder="Upload Attachment"
              onClick={() => document.getElementById('file-input')?.click()}
              slotProps={{
                input: {
                  readOnly: true,
                  sx: {
                    bgcolor: 'secondary.light',
                    '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                  },
                },
              }}
            />
            <input
              id="file-input"
              type="file"
              hidden
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                const file = e.target.files;
                if (file && file.length > 0) setAttachment(file[0]);
              }}
            />
            <MUIButton
              sx={{
                position: 'absolute',
                right: 8,
                p: 1,
                '& svg': {
                  transform: 'scaleX(-1) rotate(-45deg)',
                },
              }}
              onClick={() => document.getElementById('file-input')?.click()}
            >
              <AttachFileIcon
                sx={{
                  width: 30,
                  height: 25,
                }}
              />
            </MUIButton>
          </div>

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
        </FormRow>
      </form>
    </>
  );
}
