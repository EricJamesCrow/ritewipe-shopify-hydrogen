import {StateCreator} from 'zustand';

// types
import iNotificationSlice, { Notification } from '../types/iNotificationSlice';

const createNotificationSlice: StateCreator<iNotificationSlice> = (set) => ({
  notifications: [],

  addNotification: (notification) =>
    set((state) => {
      const id = `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const newNotification: Notification = {
        ...notification,
        id,
        duration: notification.duration ?? 5000, // Default 5 seconds
      };

      return {
        notifications: [...state.notifications, newNotification],
      };
    }),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
});

export default createNotificationSlice;
