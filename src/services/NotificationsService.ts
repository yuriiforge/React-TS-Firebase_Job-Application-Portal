import { addDoc, collection, onSnapshot, query } from 'firebase/firestore';
import moment from 'moment';
import { fireDB } from '../config/firebaseConfig';

export type NotificationStatus = 'unread' | 'read';

interface NotificationPayload {
  userId: string;
  title: string;
  onClick: string;
  status?: NotificationStatus;
}

export interface Notification {
  id?: string;
  title: string;
  onClick: string;
  status: NotificationStatus;
  createdAt: string;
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

  listenToUserNotifications(
    userId: string,
    callback: (notifications: Notification[]) => void
  ) {
    const q = query(collection(fireDB, 'users', userId, 'notifications'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const notifications: Notification[] = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data() as Omit<Notification, 'id'>;
        notifications.push({ id: doc.id, ...data });
      });

      callback(notifications);
    });

    return unsubscribe;
  }
}

export const notificationsService = new NotificationService();
