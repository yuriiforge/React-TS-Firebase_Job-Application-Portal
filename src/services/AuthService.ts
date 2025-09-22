import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import bcrypt from 'bcryptjs';
import type { LoginFormData, RegisterFormData, User } from '../types/auth';

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

class AuthService {
  private usersCollection = collection(fireDB, DbNames.Users);

  async login(payload: LoginFormData): Promise<ApiResponse<User>> {
    try {
      const q = query(
        this.usersCollection,
        where('email', '==', payload.email)
      );
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        return { success: false, message: 'Email not found!' };
      }

      const snapshotsData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as Omit<User, 'id'>),
      }));
      const user: User = snapshotsData[0];

      const isPasswordMatch = bcrypt.compareSync(
        payload.password,
        user.password
      );
      if (!isPasswordMatch) {
        return { success: false, message: 'Password is not correct!' };
      }

      return {
        success: true,
        message: 'Login Successful!',
        data: { ...user, password: '' },
      };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  async register(payload: RegisterFormData): Promise<ApiResponse<User>> {
    try {
      const q = query(
        this.usersCollection,
        where('email', '==', payload.email)
      );
      const querySnapshot = await getDocs(q);

      if (!querySnapshot.empty) {
        return { success: false, message: 'Email already exists' };
      }

      const hashedPassword = bcrypt.hashSync(payload.password, 10);
      const registerData = { ...payload, password: hashedPassword };

      const docRef = await addDoc(this.usersCollection, registerData);

      return {
        success: true,
        message: 'User Registered Successfully!',
        data: { id: docRef.id, ...registerData },
      };
    } catch (error) {
      console.error(error);
      throw error;
    }
  }
}

export const authService = new AuthService();
