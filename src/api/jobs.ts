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
import { handleAppError } from '../utils/errorHandler';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import moment from 'moment';
import type { JobPost, JobPostWithId } from '../types/jobs';
import { Status } from '../enums/statuses';

interface AddJobResponse {
  success: boolean;
  message: string;
}

export const addNewJobPost = async (
  payload: JobPost
): Promise<AddJobResponse> => {
  const user = getUserFromLocalStorage();

  try {
    await addDoc(collection(fireDB, DbNames.Jobs), {
      ...payload,
      status: Status.Pending,
      postedByUserId: user.id,
      postedByUserName: user.name,
      postedOn: moment().format('DD-MM-YYYY'),
    });

    return {
      success: true,
      message: 'Job posted successfully!',
    };
  } catch (error) {
    handleAppError(error);

    return {
      success: false,
      message: 'Fail to add new job',
    };
  }
};

export const getJobs = async (userId?: string) => {
  try {
    const jobs: JobPostWithId[] = [];
    const qry = query(
      collection(fireDB, DbNames.Jobs),
      orderBy('postedByUserId', 'desc')
    );
    const querySnapshot = await getDocs(qry);

    querySnapshot.forEach((doc) => {
      const data = doc.data() as JobPost;

      if (!userId || data.postedByUserId === userId) {
        jobs.push({ id: doc.id, ...data });
      }
    });

    return {
      success: true,
      data: jobs,
    };
  } catch (error) {
    handleAppError(error);
    return {
      success: false,
      message: userId
        ? `Fail to get job posts by user ${userId}`
        : `Fail to get all job posts`,
    };
  }
};

export const getJob = async (jobId: string) => {
  try {
    const docRef = doc(fireDB, DbNames.Jobs, jobId);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data() as JobPost;
      return {
        success: true,
        data: { id: docSnap.id, ...data } as JobPostWithId,
      };
    } else {
      return {
        success: false,
        message: `Job with id ${jobId} not found`,
      };
    }
  } catch (error) {
    handleAppError(error);
    return {
      success: false,
      message: 'Failed to fetch job',
    };
  }
};

export const deleteJob = async (id: string) => {
  try {
    await deleteDoc(doc(fireDB, DbNames.Jobs, id));

    return {
      success: true,
      message: 'Job delete successfully!',
    };
  } catch (error) {
    handleAppError(error);

    return {
      success: false,
      message: 'Error while deleting the job',
    };
  }
};

export const editJobDetails = async (payload: Partial<JobPostWithId>) => {
  try {
    const { id, ...data } = payload;

    if (!id) {
      return { success: false, message: 'Job id is required' };
    }

    await updateDoc(doc(fireDB, DbNames.Jobs, id), {
      ...data,
      updatedOn: moment().format('DD-MM-YYYY HH:mm A'),
    });
    return {
      success: true,
      message: 'Job updated successfully',
    };
  } catch (error) {
    handleAppError(error);
    return {
      success: false,
      message: 'Something went wrong',
    };
  }
};
