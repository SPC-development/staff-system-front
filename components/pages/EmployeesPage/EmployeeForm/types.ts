import { IEmployee } from '@/interfaces/Employee';

// Extended form data interface (includes additional fields not in main Employee)

// position?: string;
// avatar?: string;
// email?: string;
// codeCountry?: string;
// phoneNumber?: string;
// employeeType?: 'freelance' | 'official';

export interface EmployeeFormData extends Omit<IEmployee, 'id'> {
  // Required fields from Employee (make them required for form)
  firstName: string;
  lastname: string;
  email: string;
  position: string;
  phoneNumber: string;
  codeCountry: string;

  // Additional form-only fields
  dateOfBirth?: Date | null;
  country?: string;
  city?: string;
  employmentStatus?: 'fullTime' | 'partTime' | 'internship';
  experience?: string;
  contractStartDate?: Date | null;
  contractEndDate?: Date | null;
  salary?: string;
}

// Form props interface
export interface EmployeeFormProps {
  initialData?: Partial<EmployeeFormData>;
  onSubmit: (employeeData: EmployeeFormData) => void;
  onCancel?: () => void;
  isLoading?: boolean;
  submitText?: string;
}

// Field type for validation/config
export type EmployeeFormField = keyof EmployeeFormData;

// Options for select inputs
export interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

export interface EmploymentStatusOption {
  value: string;
  label: string;
}

// Country options
export const countryOptions: SelectOption[] = [
  { value: 'pakistan', label: 'Pakistan' },
  { value: 'usa', label: 'USA' },
  { value: 'uk', label: 'UK' },
  { value: 'canada', label: 'Canada' },
];

export const countryCodeOption: SelectOption[] = [
  { label: '+970', value: '+970' },
  { label: '+75', value: '+75' },
  { label: '+972', value: '+972' },
  { label: '+58', value: '+58' },
  { label: '+333', value: '+333' },
];

// City options
export const cityOptions: SelectOption[] = [
  { value: 'karachi', label: 'Karachi' },
  { value: 'lahore', label: 'Lahore' },
  { value: 'islamabad', label: 'Islamabad' },
];

// Employee type options
export const employeeTypeOptions: SelectOption[] = [
  { value: 'full-time', label: 'Full Time' },
  { value: 'part-time', label: 'Part Time' },
  { value: 'contractor', label: 'Contractor' },
  { value: 'intern', label: 'Intern' },
];

// Default form values
export const defaultEmployeeFormData: EmployeeFormData = {
  firstName: '',
  lastname: '',
  email: '',
  position: '',
  codeCountry: '',
  phoneNumber: '',
  avatar: '',
  dateOfBirth: new Date(),
  country: '',
  city: '',
  employeeType: 'official',
  // employmentType: 'official',
  employmentStatus: 'fullTime',
  experience: '',
  contractStartDate: new Date(),
  contractEndDate: new Date(),
  salary: '',
};
