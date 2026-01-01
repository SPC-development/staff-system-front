export interface Signup {
  email: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  location: string;
  mobileNumber: string;
}

export const initialSignupState: Signup = {
  email: '',
  firstName: '',
  lastName: '',
  birthDate: '',
  location: '',
  mobileNumber: '',
};
