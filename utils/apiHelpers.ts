/**
 * API Helper Utilities
 * Common utility functions for API operations
 */

export interface ApiError {
    message: string;
    status?: number;
    errors?: Record<string, string[]>;
}

/**
 * Extract error message from API error response
 */
export function getErrorMessage(error: unknown): string {
    if (typeof error === 'object' && error !== null) {
        if ('data' in error) {
            const data = (error as { data: unknown }).data;
            if (typeof data === 'object' && data !== null && 'message' in data) {
                return String((data as { message: unknown }).message);
            }
        }
        if ('message' in error) {
            return String((error as { message: unknown }).message);
        }
    }
    return 'An unexpected error occurred';
}

/**
 * Build query string from params object
 */
export function buildQueryString(params: Record<string, unknown>): string {
    const searchParams = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
            searchParams.append(key, String(value));
        }
    });

    const queryString = searchParams.toString();
    return queryString ? `?${queryString}` : '';
}

/**
 * Format date for API requests
 */
export function formatDateForApi(date: Date | string): string {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toISOString();
}

/**
 * Check if response is successful
 */
export function isSuccessResponse(status: number): boolean {
    return status >= 200 && status < 300;
}

/**
 * Handle API response errors
 */
export function handleApiError(error: unknown): ApiError {
    const message = getErrorMessage(error);

    if (typeof error === 'object' && error !== null && 'status' in error) {
        return {
            message,
            status: Number((error as { status: unknown }).status),
        };
    }

    return { message };
}
