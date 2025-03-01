export interface Login {
  email: string;
  password: string;
};

export const initialLoginState: Login = {
  email: '',
  password: '',
};