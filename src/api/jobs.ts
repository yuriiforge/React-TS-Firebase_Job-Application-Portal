import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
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

export const getPostedJobsByUser = async (userId: string) => {
  try {
    const jobs: JobPostWithId[] = [];
    const querySnapshot = await getDocs(collection(fireDB, DbNames.Jobs));

    querySnapshot.forEach((doc) => {
      const data = doc.data() as JobPost;
      if (data.postedByUserId === userId) {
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
      message: `Fail to get job posts by user ${userId}`,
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
