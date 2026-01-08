export interface ISignup {
  email: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  location: string;
  mobileNumber: string;
}

export const initialSignupState: ISignup = {
  email: '',
  firstName: '',
  lastName: '',
  birthDate: '',
  location: '',
  mobileNumber: '',
};
