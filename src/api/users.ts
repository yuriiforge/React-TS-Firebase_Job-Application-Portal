import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import type { UpdateProfileFormData, UserData } from '../types/profile';
import { handleAppError } from '../utils/errorHandler';
import type { User } from '../types/auth';

type UpdateUserProfileResponse =
  | { success: true; message: string }
  | { success: false; message: string };

export const updateUserProfile = async (
  payload: Partial<UpdateProfileFormData>
): Promise<UpdateUserProfileResponse> => {
  const user = getUserFromLocalStorage();

  if (!user?.id) {
    return {
      success: false,
      message: 'User not found in localStorage',
    };
  }

  try {
    await updateDoc(doc(fireDB, DbNames.Users, user.id), payload);

    return {
      success: true,
      message: 'Profile updated successfully',
    };
  } catch (error: unknown) {
    handleAppError(error);

    return {
      success: false,
      message: 'Something went wrong updating profile',
    };
  }
};

type GetUserProfileResponse =
  | { success: true; data: UserData }
  | { success: false; message: string };

export const getUserProfile = async (
  id: string
): Promise<GetUserProfileResponse> => {
  try {
    const docRef = doc(fireDB, DbNames.Users, id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      return {
        success: true,
        data: {
          id: docSnap.id,
          ...(docSnap.data() as Omit<UserData, 'id'>),
        },
      };
    } else {
      return {
        success: false,
        message: 'No user found',
      };
    }
  } catch (error: unknown) {
    handleAppError(error);

    return {
      success: false,
      message: 'Error while getting user data!',
    };
  }
};

export const getAllUsers = async () => {
  try {
    const users: User[] = [];

    const querySnapshot = await getDocs(collection(fireDB, DbNames.Users));
    querySnapshot.forEach((doc) => {
      users.push({ id: doc.id, ...(doc.data() as Omit<User, 'id'>) });
    });

    return {
      success: true,
      message: 'All users fetched successfully',
      data: users,
    };
  } catch (error) {
    handleAppError(error);

    return {
      success: false,
      message: 'Error fetching users',
    };
  }
};
