export interface CreateRatingRequest {
    employeeId: string;
    projectId: string;
    value: number;
}

export interface UpdateRatingRequest {
    value?: number;
}
