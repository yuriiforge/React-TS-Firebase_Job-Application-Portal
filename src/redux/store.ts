import { configureStore } from '@reduxjs/toolkit';
import alertReducer from './slices/alertSlice';
import notificationsReducer from './slices/notificationsSlice';

const store = configureStore({
  reducer: {
    alert: alertReducer,
    notifications: notificationsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export default store;
