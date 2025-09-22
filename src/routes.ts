export const ROUTES = {
  base: '/',
  home: '/home',

  login: '/login',
  register: '/register',

  profile: '/profile',
  appliedJobs: '/applied-jobs',
  postedJobs: '/posted-jobs',
  postedJobsNew: '/posted-jobs/new',
  postedJobsEdit: '/posted-jobs/edit/:id',
  jobsEdit: (id: string) => `/posted-jobs/edit/${id}`,
  jobDescription: (id: string) => `/job-description/${id}`,

  // Admin routes
  applications: '/admin/applications',
  jobs: '/admin/jobs',
  allUsers: '/admin/users',
};
