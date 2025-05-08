export const PATHS = {
  HOME: {
    TITLE: 'Home',
    ROOT: '/',
    NOTIFICATIONS: '/notifications',
  },
  MEETINGS: {
    TITLE: 'Meetings',
    ROOT: '/meetings',
  },
  PROJECTS: {
    TITLE: 'Projects',
    ROOT: '/projects',
    CREATE: '/projects/create',
    DETAILS: '/projects/[id]',
  },
  AUTH: {
    TITLE: 'Auth',
    LOGIN: '/login',
    SIGNUP: '/signup',
    RESET_PASS: '/reset-password',
    FORGET_PASS: '/forget-password',
    SPLASH: '/splash',
  },
  FOLLOW_UP: {
    TITLE: 'Follow-Up',
    ROOT: '/follow-up',
    CREATE: '/follow-up/create',
    UPDATE: '/follow-up/[id]',
  },
  RATINGS: {
    TITLE: 'Ratings',
    ROOT: '/ratings',
    CREATE: '/ratings/create',
    UPDATE: '/ratings/[id]',
  },
  SETTINGS: {
    TITLE: 'Settings',
    ROOT: '/settings',
  },
  SUPPORT: {
    TITLE: 'Support',
    ROOT: '/support',
  },
  LOG_OUT: {
    TITLE: 'Log Out',
    ROOT: '/logout',
  },
  PROJECT_ESTIMATE: {
    TITLE: 'Project Estimate',
    ROOT: 'projects/estimate',
  },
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
