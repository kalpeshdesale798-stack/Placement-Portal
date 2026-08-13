export const ROLES = {
  STUDENT: 'Student',
  COORDINATOR: 'Coordinator',
};

export const APP_NAME = 'College Placement Management Portal';

export const NAV_LINKS = {
  Student: [
    { label: 'Dashboard', path: '/' },
    { label: 'Drive Announcements', path: '/drives' },
    { label: 'My Applications', path: '/applications' },
    { label: 'Resume & Profile', path: '/profile' },
  ],
  Coordinator: [
    { label: 'Overview', path: '/' },
    { label: 'Manage Drives', path: '/drives' },
    { label: 'Student Applications', path: '/applications' },
    { label: 'Analytics & Reports', path: '/analytics' },
  ],
};
