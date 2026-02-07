export const PATHS = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  OWNER: '/owner',
  NOTIFICATIONS: '/notifications',
  EMPLOYEES: '/employees',
  MEETINGS: '/meetings',
  RECIPTVOUCHER: '/receiptvoucher',
  CONTRACT: '/contract',
  SETTINGS: '/settings',
  SUPPORT: '/support',
  CLIENTS: {
    ROOT: '/clients',
    CLIENT_ID: '/clients/action/create',
  },
  ATTENDANCE: {
    ROOT: '/attendance',
    ATTENDANCE_ID: '/attendance/[id]',
  },
  PROJECTS: {
    ROOT: '/projects',
    CREATE: '/projects/create',
    DETAILS: '/projects/[id]',
    PROJECT_ESTIMATE: '/projects/estimate',
  },
  AUTH: {
    LOGIN: '/login',
    SIGNUP: '/signup',
    RESET_PASS: '/reset-password',
    FORGET_PASS: '/forget-password',
    SPLASH: '/splash',
    UN_AUTHORIZED: '/unauthorized'
  },
  RATINGS: {
    ROOT: '/ratings',
    CREATE: '/ratings/create',
    EMPLOYEE_DETAILS: '/ratings/employee/[id]',
    UPDATE: '/ratings/[id]',
  },
};

export function isAuthPath(pathname: string): boolean {
  return Object.values(PATHS.AUTH).includes(pathname);
}

export function generateUrl(path: string, params: Record<string, string | number> = {}): string {
  if (!path) {
    throw new Error('Path must be provided');
  }

  const url = path.replace(/\[([^\]]+)\]/g, (_, key: string) => {
    if (!(key in params)) {
      throw new Error(`Missing parameter: ${key}`);
    }

    return String(params[key]);
  });

  const queryParams = Object.entries(params)
    .filter(([key]) => !path.includes(`[${key}]`))
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(String(value))}`)
    .join('&');

  return queryParams ? `${url}?${queryParams}` : url;
}
