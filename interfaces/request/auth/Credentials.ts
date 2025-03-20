export interface Credentials {
  email: string;
  password: string;
};

export const initialLoginState: Credentials = {
  email: '',
  password: '',
};
