import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  updateDoc,
} from 'firebase/firestore';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import type { JobPost, JobPostWithId } from '../types/jobs';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { Status } from '../enums/statuses';
import moment from 'moment';
import { handleAppError } from '../utils/errorHandler';

interface ServiceResponse {
  success: boolean;
  message: string;
}

interface GetJobsResponse<T = JobPostWithId[]> extends ServiceResponse {
  data?: T;
}

interface JobFilters {
  location?: string;
  industry?: string;
  experience?: string;
}

class JobService {
  private jobsCollection = collection(fireDB, DbNames.Jobs);

  async add(payload: JobPost): Promise<ServiceResponse> {
    const user = getUserFromLocalStorage();

    try {
      await addDoc(this.jobsCollection, {
        ...payload,
        status: Status.Pending,
        postedByUserId: user.id,
        postedByUserName: user.name,
        postedOn: moment().format('DD-MM-YYYY'),
      });

      return { success: true, message: 'Job posted successfully!' };
    } catch (error) {
      handleAppError(error);
      return { success: false, message: 'Fail to add new job' };
    }
  }

  async getAll(
    userId?: string,
    filters?: JobFilters
  ): Promise<GetJobsResponse> {
    try {
      const jobs: JobPostWithId[] = [];
      const qry = query(this.jobsCollection, orderBy('postedByUserId', 'desc'));
      const querySnapshot = await getDocs(qry);

      querySnapshot.forEach((doc) => {
        const data = doc.data() as JobPost;

        if (!userId || data.postedByUserId !== userId) {
          if (
            (!filters?.location || data.location === filters.location) &&
            (!filters?.industry || data.industry === filters.industry) &&
            (!filters?.experience || data.experience === filters.experience)
          ) {
            jobs.push({ id: doc.id, ...data });
          }
        }
      });

      return {
        success: true,
        message: 'Successfully received all jobs',
        data: jobs,
      };
    } catch (error) {
      handleAppError(error);
      return { success: false, message: 'Failed to fetch jobs' };
    }
  }

  async getById(jobId: string): Promise<GetJobsResponse<JobPostWithId>> {
    try {
      const docRef = doc(this.jobsCollection, jobId);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return { success: false, message: `Job with id ${jobId} not found` };
      }

      const data = docSnap.data() as JobPost;
      return {
        success: true,
        message: `Successfully received user with id ${jobId}`,
        data: { id: docSnap.id, ...data } as JobPostWithId,
      };
    } catch (error) {
      handleAppError(error);
      return { success: false, message: 'Failed to fetch job' };
    }
  }

  async update(payload: Partial<JobPostWithId>): Promise<ServiceResponse> {
    const { id, ...data } = payload;

    if (!id) return { success: false, message: 'Job id is required' };

    try {
      await updateDoc(doc(this.jobsCollection, id), {
        ...data,
        updatedOn: moment().format('DD-MM-YYYY HH:mm A'),
      });
      return { success: true, message: 'Job updated successfully' };
    } catch (error) {
      handleAppError(error);
      return { success: false, message: 'Something went wrong updating job' };
    }
  }

  async delete(jobId: string): Promise<ServiceResponse> {
    try {
      await deleteDoc(doc(this.jobsCollection, jobId));
      return { success: true, message: 'Job deleted successfully!' };
    } catch (error) {
      handleAppError(error);
      return { success: false, message: 'Error while deleting the job' };
    }
  }
}

export const jobService = new JobService();
