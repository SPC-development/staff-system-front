"use client";

import React from 'react';
import { TextInput, FormRow, Label, SelectInput, FileInput } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';
import { SelectChangeEvent } from '@mui/material/Select';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import { useFollowUpForm } from './useFollowUpForm';
import { projectList } from '@/utils/constants';

const FollowUpForm = () => {
  const { register, handleSubmit, setValue, onSubmit, projectName, employeeName, subject, setFileName, fileName } = useFollowUpForm();

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex gap-4 w-full">
        <FormRow className="w-full">
          <Label htmlFor="projectName">Project</Label>
          <SelectInput
              id="rating"
              options={projectList.map((project : string) => ({ label: project, value: project }))}
              value={projectName}
              onChange={(event: SelectChangeEvent) => {
                const value = event.target.value as unknown as string;
                setValue('projectName', value);
              }}
              />
        </FormRow>
        <FormRow className="w-full">
          <Label htmlFor="employeeName">Employee</Label>
          <SelectInput
              id="rating"
              options={projectList.map((name) => ({ label: name, value: name }))}
              value={employeeName}
              onChange={(event: SelectChangeEvent) => {
                const value = event.target.value as unknown as string;
                setValue('employeeName', value);
              }}
              />
        </FormRow>
      </div>

      <div className="flex w-full">
        <FormRow className="w-full">
          <Label htmlFor="email">The Subject</Label>
          <TextInput 
            id="no-padding-input"
            type="text"    
            sx={{
              "& .MuiInputBase-root": { p: 0 },
            }}   
            {...register('subject')} 
            value={subject}
            onChange={(event) => {  
              const value = event.target.value as string;
              setValue('subject', value);
            }}
            multiline= {true}
            placeholder='The Subject'
            rows={4}
          />
        </FormRow>
      </div>

      <div className="flex w-full">
        <FormRow className="w-full">
          <Label htmlFor="idNumber">Attachement</Label>
          <FileInput
            onFileChange={(file: File) => {
              setFileName(file.name);
            }}
          >
            <p className="bg-secondary-light w-full px-4 py-3 rounded-xl text-secondary-default cursor-pointer">
              {fileName}
              <AttachFileIcon style={{ transform: 'rotate(45deg)', float: 'right' }} />
            </p>
          </FileInput>
        </FormRow>
      </div>
      <div className="flex justify-end mt-4 mb-4">
        <Button type="submit">Send</Button>
      </div>
    </form>
  );
};

export default FollowUpForm;
