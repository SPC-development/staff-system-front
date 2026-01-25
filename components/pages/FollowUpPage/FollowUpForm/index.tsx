'use client';

import { useState } from 'react';
import { SelectChangeEvent } from '@mui/material';
import Text from '@/components/atoms/Text';
import Label from '@/components/atoms/Lable';
import SelectInput from '@/components/atoms/SelectInput';
import TextareaInput from '@/components/atoms/TextareaInput';
import FileInput from '@/components/atoms/FileInput';
import Button from '@/components/atoms/Button';
import { PROJECTS } from '@/mock/Projects';
import { EMPLOYEES } from '@/mock/Employees';
import Image from 'next/image';
import ButtonGroup from '@/components/molecules/ButtonGroup';
import SendModel from '@/components/organisms/SendModel';
import { IProject } from '@/interfaces/Project';
import { IEmployee } from '@/interfaces/Employee';
import FormRow from '@/components/atoms/FormRow';

const FollowUpForm = () => {
  const [isOpenModel, setIsOpenModal] = useState<boolean>(false);
  const [projects] = useState<IProject[]>(PROJECTS);
  const [employees] = useState<IEmployee[]>(EMPLOYEES);

  const [selectedProject, setSelectedProject] = useState<string>('');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [attachment, setAttachment] = useState<File | null>(null);

  const handleProjectChange = (e: SelectChangeEvent) => {
    setSelectedProject(e.target.value);
  };

  const handleEmployeeChange = (e: SelectChangeEvent) => {
    setSelectedEmployee(e.target.value);
  };

  const handleSubjectChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setSubject(e.target.value);
  };

  const handleFileChange = (file: File) => {
    console.log('File is, ', file);
    setAttachment(file);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsOpenModal(true);
    console.log({
      project: selectedProject,
      employee: selectedEmployee,
      subject,
      attachment,
    });
  };

  const projectOptions = projects.map((project) => ({
    value: project.id,
    label: project.title,
  }));

  const employeeOptions = employees.map((employee) => ({
    value: employee.id,
    label: `${employee.firstname} ${employee.lastname}`,
  }));

  return (
    <>
      <SendModel isOpen={isOpenModel} onClose={() => setIsOpenModal(false)} />
      <div className="bg-blue-light mt-10 p-2 rounded-lg">
        <Text weight="light" size="lg" className="text-secondary-dark">
          You Can Contact With Any Employee Via Email
        </Text>
      </div>

      <form onSubmit={handleSubmit} className="mt-10 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormRow>
            <Label htmlFor="project-select">Project</Label>
            <SelectInput
              id="project-select"
              value={selectedProject}
              onChange={handleProjectChange}
              options={[{ value: '', label: 'Select Project' }, ...projectOptions]}
              className="text-secondary-dark placeholder:text-[#C8C8C8]"
            />
          </FormRow>

          <FormRow>
            <Label htmlFor="employee-select">Employee</Label>
            <SelectInput
              id="employee-select"
              value={selectedEmployee}
              onChange={handleEmployeeChange}
              options={[{ value: '', label: 'Select Employee' }, ...employeeOptions]}
              className="text-secondary-dark placeholder:text-[#C8C8C8]"
            />
          </FormRow>
        </div>

        <FormRow>
          <Label htmlFor="subject-input">The Subject</Label>
          <TextareaInput
            id="subject-input"
            value={subject}
            onChange={handleSubjectChange}
            placeholder="The Subject"
            className="text-secondary-dark placeholder:text-[#C8C8C8]"
            minRows={5}
            maxRows={10}
          />
        </FormRow>

        <FormRow>
          <Label htmlFor="attachment-input">Attachment</Label>
          <FileInput onFileChange={handleFileChange}>
            <div className="bg-secondary-light border border-secondary-light rounded-xl p-4 cursor-pointer flex items-center justify-between  transition-colors">
              <Text size="xl" className="text-secondary-dark placeholder:text-[#C8C8C8]">
                {attachment ? attachment.name : 'Upload Attachment'}
              </Text>
              <Image src="/icons/attach-file.svg" alt="Attach File" width={24} height={24} />
            </div>
          </FileInput>
        </FormRow>
        <ButtonGroup>
          <Button
            type="submit"
            bgColor="primary"
            width="medium"
            textWeight="semibold"
            disabled={!selectedProject || !selectedEmployee || !subject}
          >
            Send
          </Button>
        </ButtonGroup>
      </form>
    </>
  );
};

export default FollowUpForm;
