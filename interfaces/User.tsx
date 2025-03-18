export interface User {
  id: string;
  firstname: string;
  lastname: string;
  position?: string;
  avatar?: string;
  role: string;
}

export default User;
