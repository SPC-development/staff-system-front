'use client';
import {
  FileInput,
  FormRow,
  Label,
  SelectInput,
  TextInput,
} from '@/components/ui/forms';
import PageHeader from '@/components/ui/navigation/PageHeader';
import React, { useState } from 'react';
import Button from '@/components/ui/buttons/Button';
import ButtonGroup from '@/components/ui/buttons/ButtonGroup';
import AttachFileIcon from '@mui/icons-material/AttachFile';

const ProjectForm = () => {
  const [fileName, setFileName] = useState<string>('Upload The File');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
  };

  return (
    <>
      <PageHeader title="New Porject" addBackButton={true} />
      <form onSubmit={handleSubmit} className="mt-7">
        <FormRow>
          <Label htmlFor={'projectName'} required>
            Project Name
          </Label>
          <TextInput
            id="projectName"
            type="text"
            placeholder="Project Name"
            required={true}
          />
        </FormRow>
        <FormRow>
          <Label htmlFor={'projectDocument'} required>
            Project Document
          </Label>
          <FileInput
            onFileChange={(file: File) => {
              setFileName(file.name);
            }}
          >
            <p className="bg-secondary-light w-full px-4 py-3 rounded-xl text-secondary-default cursor-pointer">
              {fileName}
              <AttachFileIcon
                style={{ transform: 'rotate(45deg)', float: 'right' }}
              />
            </p>
          </FileInput>
        </FormRow>
        <FormRow>
          <Label htmlFor={'peroid'} required>
            Project Peroid
          </Label>
          <div className="w-full flex flex-row justify-between items-center">
            <div className="w-[47%]">
              <TextInput id="projectStartDate" type="date" required={true} />
            </div>
            <div className="w-[6%] flex items-center justify-center">
              <span className="w-6 h-1 bg-primary-default rounded-md"></span>
            </div>
            <div className="w-[47%]">
              <TextInput id="projectEndDate" type="date" required={true} />
            </div>
          </div>
        </FormRow>

        <div className="w-full flex flex-row justify-between items-center">
          <FormRow className="w-[47%]">
            <Label htmlFor={'numOfEmployees'} required>
              Number Of Employees
            </Label>
            <TextInput
              id="numOfEmployees"
              type="number"
              placeholder="0"
              required={true}
            />
          </FormRow>
          <FormRow className="w-[47%]">
            <Label htmlFor={'numOfEmployees'} required>
              Required Positions
            </Label>
            <SelectInput
              id="numOfEmployees"
              required={true}
              options={[
                { value: '1', label: 'Position 1' },
                { value: '2', label: 'Position 2' },
                { value: '3', label: 'Position 3' },
              ]}
            />
          </FormRow>
        </div>

        <ButtonGroup>
          <Button
            type="submit"
            bgColor="primary"
            width="fit"
            textSize="2xl"
            textWeight="semibold"
          >
            Create Project
          </Button>
        </ButtonGroup>
      </form>
    </>
  );
};

export default ProjectForm;
