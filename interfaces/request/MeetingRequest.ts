export interface CreateMeetingRequest {
    projectId: string;
    memberIds: string[];
    date: string;
    duration: number;
    link?: string;
    reminder?: string;
}

export interface UpdateMeetingRequest {
    projectId?: string;
    memberIds?: string[];
    date?: string;
    duration?: number;
    link?: string;
    reminder?: string;
}
