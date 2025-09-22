import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  updateDoc,
  where,
} from 'firebase/firestore';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import { handleAppError } from '../utils/errorHandler';
import moment from 'moment';
import type {
  ApplicationStatus,
  ApplicationWithId,
  ApplicationWithUser,
  ApplyJobPayload,
} from '../types/application';

interface ServiceResponse<T = undefined> {
  success: boolean;
  message?: string;
  data?: T;
}

class ApplicationService {
  private applicationsCollection = collection(fireDB, DbNames.Applications);

  async getAllApplications(): Promise<ServiceResponse<ApplicationWithId[]>> {
    try {
      const applications: ApplicationWithId[] = [];
      const qry = query(this.applicationsCollection);
      const querySnapshot = await getDocs(qry);

      querySnapshot.forEach((doc) => {
        applications.push({ ...(doc.data() as ApplicationWithId) });
      });

      return { success: true, data: applications };
    } catch (error) {
      handleAppError(error);
      return {
        success: false,
        message: 'Something went wrong fetching applications',
      };
    }
  }

  async getApplicationsByJobId(
    jobId: string
  ): Promise<ServiceResponse<ApplicationWithUser[]>> {
    try {
      const applicationsSnapshot = await getDocs(
        query(this.applicationsCollection, where('jobId', '==', jobId))
      );

      const applicationsWithUser: ApplicationWithUser[] = await Promise.all(
        applicationsSnapshot.docs.map(async (docSnap) => {
          const appData = {
            ...(docSnap.data() as ApplicationWithId),
            id: docSnap.id,
          };

          const userSnap = await getDoc(
            doc(fireDB, DbNames.Users, appData.userId)
          );
          const userData = userSnap.exists() ? userSnap.data() : {};

          return {
            ...appData,
            userName: userData?.name || 'Unknown',
            email: userData?.email || '',
            phoneNumber: userData?.phoneNumber || '',
          } as ApplicationWithUser;
        })
      );

      return {
        success: true,
        data: applicationsWithUser,
      };
    } catch (error) {
      handleAppError(error);
      return {
        success: false,
        message: 'Failed to fetch applications for this job',
        data: [],
      };
    }
  }

  async applyJob({ job, user, appliedOn }: ApplyJobPayload) {
    try {
      const q = query(
        this.applicationsCollection,
        where('jobId', '==', job.id),
        where('userId', '==', user.id)
      );
      const snapshot = await getDocs(q);
      if (!snapshot.empty) {
        return {
          success: false,
          message: 'You have already applied for this job',
        };
      }

      const response = await addDoc(this.applicationsCollection, {
        jobId: job.id,
        userId: user.id,
        jobTitle: job.jobTitle,
        company: job.companyName,
        status: 'pending' as ApplicationStatus,
        appliedOn: appliedOn || moment().format('DD-MM-YYYY'),
      });

      return {
        success: true,
        message: 'Applied successfully!',
        data: response.id,
      };
    } catch (error) {
      handleAppError(error);
      return {
        success: false,
        message: 'Failed to apply',
      };
    }
  }

  async changeStatus(payload: {
    id: string;
    status: ApplicationStatus;
    userId: string;
    jobTitle: string;
    company: string;
  }): Promise<ServiceResponse> {
    try {
      await updateDoc(doc(fireDB, DbNames.Applications, payload.id), {
        status: payload.status,
      });

      await addDoc(
        collection(fireDB, `users/${payload.userId}/notifications`),
        {
          title: `Your application for ${payload.jobTitle} in ${payload.company} is ${payload.status}`,
          onClick: '/applied-jobs',
          status: 'unread',
          createdAt: moment().format('DD-MM-YYYY HH:mm A'),
        }
      );

      return {
        success: true,
        message: 'Application status updated successfully',
      };
    } catch (error) {
      handleAppError(error);
      return {
        success: false,
        message: 'Something went wrong updating application status',
      };
    }
  }
}

export const applicationService = new ApplicationService();
