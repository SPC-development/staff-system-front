import { PaginationMeta } from '../request/PaginationParams';

export interface ApiResponse<T> {
    data: T;
    message?: string;
    success: boolean;
}

export interface PaginatedApiResponse<T> extends ApiResponse<T[]> {
    pagination: PaginationMeta;
}
