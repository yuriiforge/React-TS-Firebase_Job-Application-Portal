import { addDoc, collection } from 'firebase/firestore';
import moment from 'moment';
import { fireDB } from '../config/firebaseConfig';

interface NotificationPayload {
  userId: string;
  title: string;
  onClick: string;
  status?: 'unread' | 'read';
}

interface Response {
  success: boolean;
  message: string;
}

class NotificationService {
  async send(payload: NotificationPayload): Promise<Response> {
    try {
      await addDoc(
        collection(fireDB, `users/${payload.userId}/notifications`),
        {
          ...payload,
          status: payload.status || 'unread',
          createdAt: moment().format('DD-MM-YYYY HH:mm A'),
        }
      );

      return {
        success: true,
        message: 'Application updated successfully',
      };
    } catch (error) {
      console.error('Failed to send notification', error);
      return {
        success: false,
        message: 'Something went wrong',
      };
    }
  }
}

export const notificationsService = new NotificationService();
