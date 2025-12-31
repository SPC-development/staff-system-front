export const PATHS = {
  HOME: {
    ROOT: '/',
    NOTIFICATIONS: '/notifications',
  },
  EMPLOYEES: '/employees',
  /**
   * can you create with this paths
   * 
   * CLIENTS: {
   *  ROOT: '/clients',
   *  ID: '/clients/action/create',
   * },
   * ATTENDANCE: {
   *  ROOT: '/attendance',
   *  ID: '/attendance/id'
   * },
   * 
   */
  CLIENTS: '/clients',
  CLIENTSID: '/clients/action/create',
  MEETINGS: '/meetings',
  ATTENDANCE: '/attendance',
  ATTENDANCEID: '/attendance/id',
  RECIPTVOUCHER: '/receiptvoucher',
  CONTRACT: '/contract',
  PROJECTS: {
    ROOT: '/projects',
    CREATE: '/projects/create',
    DETAILS: '/projects/[id]',
  },
  AUTH: {
    LOGIN: '/login',
    SIGNUP: '/signup',
    RESET_PASS: '/reset-password',
    FORGET_PASS: '/forget-password',
    SPLASH: '/splash',
  },
  RATINGS: {
    ROOT: '/ratings',
    CREATE: '/ratings/create',
    UPDATE: '/ratings/[id]',
  },
  SETTINGS: '/settings',
  SUPPORT: '/support',
  PROJECTESTIMATE: '/projects/estimate',
};

export function isAuthPath(pathname: string): boolean {
  return Object.values(PATHS.AUTH).includes(pathname);
}

export function generateUrl(path: string, params: Record<string, string | number> = {}): string {
  if (!path) {
    throw new Error('Path must be provided');
  }

  let url = path.replace(/\[([^\]]+)\]/g, (_, key: string) => {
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
