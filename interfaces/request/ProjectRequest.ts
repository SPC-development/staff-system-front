import { ProjectStatus } from '@/utils/types';

export interface CreateProjectRequest {
    title: string;
    startDate: string;
    deadline: string;
    status?: ProjectStatus;
    clientId?: string;
    description?: string;
}

export interface UpdateProjectRequest {
    title?: string;
    startDate?: string;
    deadline?: string;
    status?: ProjectStatus;
    clientId?: string;
    description?: string;
    percentageProgress?: number;
}
