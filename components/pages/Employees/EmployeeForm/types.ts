import { EnumEmployeeType, IEmployee } from '@/interfaces/Employee';

// Extended form data interface (includes additional fields not in main Employee)
export interface EmployeeFormData extends Omit<IEmployee, 'id'> {
  // Required fields from Employee (make them required for form)
  firstname: string;
  lastname: string;
  email: string;
  position: string;
  phoneNumber: string;
  employeeType: EnumEmployeeType;

  // Additional form-only fields
  dateOfBirth?: string;
  country?: string;
  city?: string;
  employmentType?: 'freelance' | 'official';
  employmentStatus?: 'fullTime' | 'partTime' | 'internship';
  experience?: string;
  contractStartDate?: string;
  contractEndDate?: string;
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

// Country options
export const countryOptions: SelectOption[] = [
  { value: 'pakistan', label: 'Pakistan' },
  { value: 'usa', label: 'USA' },
  { value: 'uk', label: 'UK' },
  { value: 'canada', label: 'Canada' },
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
  firstname: '',
  lastname: '',
  email: '',
  position: '',
  phoneNumber: '',
  employeeType: EnumEmployeeType.OFFICIAL,
  avatar: '',
  dateOfBirth: '',
  country: '',
  city: '',
  employmentType: 'official',
  employmentStatus: 'fullTime',
  experience: '',
  contractStartDate: '',
  contractEndDate: '',
  salary: '',
};
export interface EmploymentStatusOption {
  value: string;
  label: string;
}
