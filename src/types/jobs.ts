import { Status } from '../enums/statuses';

export interface JobPost {
  title: string;
  industry: string;
  location: string;
  companyName: string;
  salary: string;
  jobType: string;
  experience: string;
  noticePeriod: string;
  lastDateToApply: string;
  jobDescription: string;
  postedByUserId: string;
  postedByUserName: string;
  postedOn: string;
  status: typeof Status;
}

export type JobPostWithId = JobPost & { id: string };
