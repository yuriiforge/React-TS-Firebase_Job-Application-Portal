import { addDoc, collection, getDocs, query, where } from 'firebase/firestore';
import { fireDB } from '../config/firebaseConfig';
import { DbNames } from '../enums/db-names';
import type { LoginFormData, RegisterFormData, User } from '../types/auth';
import bcrypt from 'bcryptjs';

export const LoginUser = async (payload: LoginFormData) => {
  try {
    const usersRef = collection(fireDB, DbNames.Users);
    const q = query(usersRef, where('email', '==', payload.email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return {
        success: false,
        message: 'Email not found!',
      };
    }

    const snapshotsData = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...(doc.data() as Omit<User, 'id'>),
    }));
    const user: User = snapshotsData[0];

    const isPasswordMatch = bcrypt.compare(user.password, payload.password);

    if (!isPasswordMatch) {
      return {
        success: false,
        message: 'Password is not correct!',
      };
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
};

export const RegisterUser = async (payload: RegisterFormData) => {
  try {
    const usersRef = collection(fireDB, DbNames.Users);
    const q = query(usersRef, where('email', '==', payload.email));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.size > 0) {
      return {
        success: false,
        message: 'Email already exists',
      };
    }

    const hashPassword = bcrypt.hashSync(payload.password, 10);
    const registerData = { ...payload, password: hashPassword };

    const response = await addDoc(
      collection(fireDB, DbNames.Users),
      registerData
    );

    return {
      success: true,
      message: 'User Registered Successfully!',
      data: response,
    };
  } catch (error) {
    console.error(error);
    throw error;
  }
};
