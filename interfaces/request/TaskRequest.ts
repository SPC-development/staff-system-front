import { TaskStatus } from '@/utils/types';

export interface CreateTaskRequest {
    name: string;
    projectId: string;
    startDate: string;
    deliveryDate: string;
    status?: TaskStatus;
    employeeId?: string;
    notes?: string;
    attachments?: string[];
    color?: string;
}

export interface UpdateTaskRequest {
    name?: string;
    projectId?: string;
    startDate?: string;
    deliveryDate?: string;
    endDate?: string;
    status?: TaskStatus;
    employeeId?: string;
    notes?: string;
    attachments?: string[];
    color?: string;
}
