export interface IEmployee {
  id: string;
  firstName?: string;
  lastname?: string;
  position?: string;
  avatar?: string;
  email?: string;
  codeCountry?: string;
  phoneNumber?: string;
  employeeType?: 'freelance' | 'official';
}
