export enum EnumEmployeeType {
  FREELANCER = 'Freelance',
  OFFICIAL = 'Official',
}

export interface IEmployee {
  id: string;
  firstname?: string;
  lastname?: string;
  position?: string;
  avatar?: string;
  email?: string;
  phoneNumber?: string;
  employeeType?: EnumEmployeeType;
}
