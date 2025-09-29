import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import type { User } from '../types/auth';
import type { UpdateProfileFormData, UserData } from '../types/profile';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import { getUserFromLocalStorage } from '../utils/getUserFromLocalStorage';
import { handleAppError } from '../utils/errorHandler';

type Response<T> = {
  success: boolean;
  message?: string;
  data?: T;
};

class UserService {
  private usersCollection = collection(fireDB, DbNames.Users);

  async getProfile(id: string): Promise<Response<UserData>> {
    try {
      const docRef = doc(this.usersCollection, id);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        return { success: false, message: 'No user found' };
      }

      return {
        success: true,
        data: { id: docSnap.id, ...(docSnap.data() as Omit<UserData, 'id'>) },
      };
    } catch (error: unknown) {
      handleAppError(error);
      return { success: false, message: 'Error while getting user data!' };
    }
  }

  async getAll(): Promise<Response<User[]>> {
    try {
      const users: User[] = [];
      const querySnapshot = await getDocs(this.usersCollection);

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
      return { success: false, message: 'Error fetching users' };
    }
  }

  async updateProfile(
    payload: Partial<UpdateProfileFormData>
  ): Promise<Response<UserData>> {
    const user = getUserFromLocalStorage();

    if (!user?.id) {
      return { success: false, message: 'User not found in localStorage' };
    }

    try {
      await updateDoc(doc(this.usersCollection, user.id), payload);
      return { success: true, message: 'Profile updated successfully' };
    } catch (error: unknown) {
      handleAppError(error);
      return {
        success: false,
        message: 'Something went wrong updating profile',
      };
    }
  }
}

export const userService = new UserService();
