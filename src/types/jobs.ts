import { type StatusType } from '../enums/statuses';

export interface JobPost {
  jobTitle: string;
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
  updatedOn: string;
  status: StatusType;
}

export type JobPostWithId = JobPost & { id: string };
