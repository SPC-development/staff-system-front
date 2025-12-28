export interface CreateAttendanceRequest {
    userId: string;
    date: string;
    checkInTime: string;
    checkOutTime?: string;
}

export interface UpdateAttendanceRequest {
    checkInTime?: string;
    checkOutTime?: string;
}
