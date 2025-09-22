import type { User } from './auth';
import type { JobPostWithId } from './jobs';

export type ApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface Application {
  jobId: string;
  userId: string;
  jobTitle: string;
  company: string;
  status: ApplicationStatus;
  appliedOn: string;
}

export interface ApplicationWithId extends Application {
  id: string;
}

export interface ApplyJobPayload {
  job: JobPostWithId;
  user: User;
  appliedOn?: string;
}

export interface ApplicationWithUser extends ApplicationWithId {
  userName: string;
  email: string;
  phoneNumber: string;
}
