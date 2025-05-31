'use client';

import { Divider } from '@/components/ui/typography/Divider';
import { H4 } from '@/components/ui/typography/Heading';
import { FormRow, Label, SelectInput, TextInput } from '@/components/ui/forms';
import { FileInput } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';
import { useState, ReactNode } from 'react';
import Image from 'next/image';
import Client from '@/interfaces/Client';
import { COUNTRIES, CLASSIFICATIONS, EVALUATIONS, PRE_COOPERATIONS, TOTAL_PROJECTS } from '@/utils/constants';

interface ClientFormProps {
  client?: Client;
}

const selectFields = [
  {
    id: 'classification',
    label: 'Classification',
    options: CLASSIFICATIONS,
  },
  {
    id: 'evaluation',
    label: 'Evaluation',
    options: EVALUATIONS,
  },
  {
    id: 'preCoop',
    label: 'Pre-Cooperation',
    options: PRE_COOPERATIONS,
  },
  {
    id: 'totalProjects',
    label: 'Total Projects',
    options: TOTAL_PROJECTS,
  },
] as const;

const ClientForm = ({ client }: ClientFormProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const [formData, setFormData] = useState({
    image: client?.image || undefined,
    firstName: client?.firstName || '',
    lastName: client?.lastName || '',
    country: client?.country || '',
    noId: client?.noId || '',
    classification: client?.classification || '',
    evaluation: client?.evaluation || '',
    preCoop: client?.preCoop || '',
    totalProjects: client?.totalProjects || '',
  });

  const handleChange = <K extends keyof typeof formData>(key: K, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => {
    setIsHovering(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsHovering(false);

    const file = e.dataTransfer.files?.[0];
    if (!file) return;
    fileHandler(file);
  };

  const uploadImage: ReactNode = (
    <div>
      <div
        className={`border border-dashed rounded-lg p-6 flex flex-row items-center justify-center cursor-pointer transition-colors ${isHovering ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex items-center justify-center w-10 h-10">
          <Image src="/images/arrow-up-tray.png" alt="Upload" width={24} height={24} />
        </div>
        <p className="text-xl text-gray-400 text-center">Upload Picture</p>
      </div>
    </div>
  );

  const currentImage: ReactNode = (
    <div className="relative w-24 h-24 cursor-pointer hover:opacity-90 transition-opacity">
      <Image src={formData.image!} alt="Profile" fill className="object-cover rounded-full" />
      <div className="absolute bg-gray-200 rounded-full bottom-0 right-0 flex items-center justify-center w-10 h-10">
        <Image src="/images/arrow-up-tray.png" alt="Upload" width={24} height={24} />
      </div>
    </div>
  );

  const fileHandler = (file: File): void => {
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setFormData({ ...formData, image: e.target.result as string });
      }
    };
    reader.readAsDataURL(file);
  };

  const isFormValid = [
    formData.firstName,
    formData.lastName,
    formData.country,
    formData.noId,
    formData.classification,
    formData.evaluation,
    formData.preCoop,
    formData.totalProjects,
  ].every((value) => value.trim() !== '');

  const handleSubmit = () => {
    if (!isFormValid) return;
    const clientData: Client = { ...formData };
    console.log('Submitting form:', clientData);
    // TODO: Connect to API or state handler
  };

  return (
    <>
      <div>
        <div className="flex items-center my-10">
          <H4 className="text-primary-default">General</H4>
          <Divider className="ml-2 my-4 flex-1" color="primary" />
        </div>

        <FormRow>
          <Label htmlFor="file-input" className="w-fit">
            Profile Picture
          </Label>
          <FileInput onFileChange={fileHandler}>{formData.image ? currentImage : uploadImage}</FileInput>
        </FormRow>

        <div className="flex justify-between">
          <FormRow className="w-1/2 mr-4">
            <Label htmlFor="first-name">First Name</Label>
            <TextInput
              id="first-name"
              type="text"
              placeholder="Client First Name"
              value={formData.firstName}
              onChange={(e) => handleChange('firstName', e.target.value)}
            />
          </FormRow>
          <FormRow className="w-1/2 ml-4">
            <Label htmlFor="last-name">Last Name</Label>
            <TextInput
              id="last-name"
              type="text"
              placeholder="Client Last Name"
              value={formData.lastName}
              onChange={(e) => handleChange('lastName', e.target.value)}
            />
          </FormRow>
        </div>

        <FormRow>
          <Label htmlFor="country">Country</Label>
          <SelectInput
            id="country"
            options={COUNTRIES}
            value={formData.country}
            onChange={(e) => handleChange('country', e.target.value)}
          />
        </FormRow>

        <FormRow>
          <Label htmlFor="no-id">No. Identity</Label>
          <TextInput
            id="no-id"
            type="number"
            placeholder="Ex: 41581252"
            value={formData.noId}
            onChange={(e) => handleChange('noId', e.target.value)}
          />
        </FormRow>
      </div>

      <div>
        <div className="flex items-center my-10">
          <H4 className="text-primary-default">Details</H4>
          <Divider className="ml-2 my-4 flex-1" color="primary" />
        </div>

        {selectFields.map(({ id, label, options }) => (
          <FormRow key={id}>
            <Label htmlFor={id}>{label}</Label>
            <SelectInput
              id={id}
              options={options}
              value={formData[id]}
              onChange={(e) => handleChange(id, e.target.value)}
            />
          </FormRow>
        ))}
      </div>

      <div className="flex justify-end pt-20">
        <Button className="py-2 px-10" disabled={!isFormValid} onClick={handleSubmit}>
          {client ? 'Save Changes' : 'Add Client'}
        </Button>
      </div>
    </>
  );
};

export default ClientForm;
