export interface CreateEmployeeRequest {
    firstname: string;
    lastname: string;
    email: string;
    phoneNumber?: string;
    position?: string;
    employeeType?: string;
    avatar?: string;
}

export interface UpdateEmployeeRequest {
    firstname?: string;
    lastname?: string;
    email?: string;
    phoneNumber?: string;
    position?: string;
    employeeType?: string;
    avatar?: string;
}
