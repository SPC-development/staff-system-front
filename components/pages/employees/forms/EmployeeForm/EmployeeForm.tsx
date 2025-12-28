'use client';

import React, { useState, useEffect, ChangeEvent } from 'react';
import { SelectChangeEvent } from '@mui/material';
import { TextInput, SelectInput, PhoneInput } from '@/components/ui/forms';
import FormRow from '@/components/ui/forms/containers/FormRow';
import Button from '@/components/ui/buttons/Button';
import {
  EmployeeFormProps,
  EmployeeFormData,
  defaultEmployeeFormData,
  employeeTypeOptions,
  EmploymentStatusOption,
} from './types';

// Define employment status options locally since they might not be in types.ts
const employmentStatusOptions: EmploymentStatusOption[] = [
  { value: 'fullTime', label: 'Full Time' },
  { value: 'partTime', label: 'Part Time' },
  { value: 'internship', label: 'Internship' },
];

export function EmployeeForm({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
  submitText = 'Save Changes',
}: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>(defaultEmployeeFormData);

  // Initialize form
  useEffect(() => {
    if (initialData) {
      setFormData((prev: EmployeeFormData) => ({
        ...defaultEmployeeFormData,
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  // Generic change handlers
  const handleChange = (field: keyof EmployeeFormData) => (value: string | ChangeEvent<HTMLInputElement>) => {
    const newValue = typeof value === 'string' ? value : value.target.value;
    setFormData((prev: EmployeeFormData) => ({ ...prev, [field]: newValue }));
  };

  // Handle select changes separately
  const handleSelectChange = (field: keyof EmployeeFormData) => (e: SelectChangeEvent) => {
    setFormData((prev: EmployeeFormData) => ({ ...prev, [field]: e.target.value }));
  };

  // Handle phone input change
  const handlePhoneChange = (value: string) => {
    setFormData((prev: EmployeeFormData) => ({ ...prev, phoneNumber: value }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* General Section */}
      <div className="space-y-6">
        <h2 className="text-base font-semibold text-teal-500 border-b border-gray-100 pb-2">General</h2>

        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormRow>
            <label htmlFor="firstname">First Name</label>
            <TextInput
              id="firstname"
              type="text"
              value={formData.firstname}
              onChange={handleChange('firstname')}
              placeholder="Enter First Name"
              required
              variant="outlined"
            />
          </FormRow>

          <FormRow>
            <label htmlFor="lastname">Last Name</label>
            <TextInput
              id="lastname"
              type="text"
              value={formData.lastname}
              onChange={handleChange('lastname')}
              placeholder="Enter Last Name"
              required
              variant="outlined"
            />
          </FormRow>
        </div>

        {/* Date of Birth */}
        <FormRow>
          <label htmlFor="dateOfBirth">Date of Birth</label>
          <TextInput
            id="dateOfBirth"
            type="date"
            value={formData.dateOfBirth || ''}
            onChange={handleChange('dateOfBirth')}
            variant="outlined"
          />
        </FormRow>

        {/* Email */}
        <FormRow>
          <label htmlFor="email">Email Address</label>
          <TextInput
            id="email"
            type="email"
            value={formData.email}
            onChange={handleChange('email')}
            placeholder="Enter Email Address"
            required
            variant="outlined"
          />
        </FormRow>

        {/* Phone Number */}
        <FormRow>
          <label htmlFor="phoneNumber">Phone Number</label>
          <PhoneInput id="phoneNumber" value={formData.phoneNumber} onChange={handlePhoneChange} required />
        </FormRow>

        {/* Country and City - Changed to text inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormRow>
            <label htmlFor="country">Country</label>
            <TextInput
              id="country"
              type="text"
              value={formData.country || ''}
              onChange={handleChange('country')}
              placeholder="Enter Country"
              variant="outlined"
            />
          </FormRow>

          <FormRow>
            <label htmlFor="city">City</label>
            <TextInput
              id="city"
              type="text"
              value={formData.city || ''}
              onChange={handleChange('city')}
              placeholder="Enter City"
              variant="outlined"
            />
          </FormRow>
        </div>
      </div>

      {/* Employment Section */}
      <div className="space-y-6">
        <h2 className="text-base font-semibold text-teal-500 border-b border-gray-100 pb-2">Employment</h2>

        {/* Position */}
        <FormRow>
          <label htmlFor="position">Position</label>
          <TextInput
            id="position"
            type="text"
            value={formData.position}
            onChange={handleChange('position')}
            placeholder="Enter Position"
            required
            variant="outlined"
          />
        </FormRow>

        {/* Employee Type */}
        {/* <FormRow>
          <label htmlFor="employeeType">Employee Type</label>
          <SelectInput
            id="employeeType"
            value={formData.employeeType}
            onChange={handleSelectChange("employeeType")}
            options={employeeTypeOptions}
            required
          />
        </FormRow> */}

        {/* Employment Type - Now using global Button components */}
        <FormRow>
          <label>Employment Type</label>
          <div className="flex gap-4 w-full">
            {['freelance', 'official'].map((type) => (
              <Button
                key={type}
                type="button"
                onClick={() => handleChange('employmentType')(type)}
                aria-pressed={formData.employmentType === type}
                className="flex-1 justify-center"
                bgColor={formData.employmentType === type ? 'primary' : 'secondary'}
                bgVariant={formData.employmentType === type ? 'dark' : 'light'}
                textColor={formData.employmentType === type ? 'white' : 'secondary'}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </Button>
            ))}
          </div>
        </FormRow>

        {/* Employment Status - Now using global Button components */}
        <FormRow>
          <label>Employment Status</label>
          <div className="flex gap-4 w-full">
            {employmentStatusOptions.map((option: EmploymentStatusOption) => (
              <Button
                key={option.value}
                type="button"
                onClick={() => handleChange('employmentStatus')(option.value)}
                aria-pressed={formData.employmentStatus === option.value}
                className="flex-1 justify-center"
                bgColor={formData.employmentStatus === option.value ? 'primary' : 'secondary'}
                bgVariant={formData.employmentStatus === option.value ? 'dark' : 'light'}
                textColor={formData.employmentStatus === option.value ? 'white' : 'secondary'}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </FormRow>

        {/* Experience */}
        <FormRow>
          <label htmlFor="experience">Years of Experience</label>
          <TextInput
            id="experience"
            type="text"
            value={formData.experience || ''}
            onChange={handleChange('experience')}
            placeholder="Years of Experience"
            variant="outlined"
          />
        </FormRow>

        {/* Contract Duration */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormRow>
            <label htmlFor="contractStartDate">Start Date</label>
            <TextInput
              id="contractStartDate"
              type="date"
              value={formData.contractStartDate || ''}
              onChange={handleChange('contractStartDate')}
              variant="outlined"
            />
          </FormRow>

          <FormRow>
            <label htmlFor="contractEndDate">End Date</label>
            <TextInput
              id="contractEndDate"
              type="date"
              value={formData.contractEndDate || ''}
              onChange={handleChange('contractEndDate')}
              variant="outlined"
            />
          </FormRow>
        </div>

        {/* Salary */}
        <FormRow>
          <label htmlFor="salary">Salary / Project Rate</label>
          <TextInput
            id="salary"
            type="text"
            value={formData.salary || ''}
            onChange={handleChange('salary')}
            placeholder="Salary / Project Rate"
            variant="outlined"
          />
        </FormRow>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        {onCancel && (
          <Button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            bgColor="secondary"
            bgVariant="light"
            textColor="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
        )}

        <Button
          type="submit"
          disabled={isLoading}
          bgColor="primary"
          bgVariant="dark"
          className={onCancel ? 'flex-1' : 'w-full'}
        >
          {isLoading ? 'Saving...' : submitText}
        </Button>
      </div>
    </form>
  );
}

export default EmployeeForm;
