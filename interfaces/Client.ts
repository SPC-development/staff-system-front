export enum EvalutionEnum {
  NOT_YET = 'not yet',
  EXCELLENT = 'Excellent',
  VERY_GOOD = 'Very Good',
  GOOD = 'Good',
  BAD = 'Bad',
  VERY_BAD = 'Very Bad',
}

export interface IClient {
  _id?: string;
  firstName: string;
  lastName: string;
  classification: 'individual' | 'company';
  totalProjects: number;
  country: string;
  preCooperation: 'yes' | 'no';
  identityNo: string;
  image: string;
  evaluation: EvalutionEnum;
}
