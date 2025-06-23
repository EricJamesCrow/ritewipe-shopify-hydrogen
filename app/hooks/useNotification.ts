import useStore from '~/store/useStore';
import type { NotificationType } from '~/store/types/iNotificationSlice';

export function useNotification() {
  const { addNotification, removeNotification } = useStore((state) => ({
    addNotification: state.addNotification,
    removeNotification: state.removeNotification,
  }));

  const notify = {
    success: (title: string, message?: string, duration?: number) =>
      addNotification({ type: 'success', title, message, duration }),
    error: (title: string, message?: string, duration?: number) =>
      addNotification({ type: 'error', title, message, duration }),
    warning: (title: string, message?: string, duration?: number) =>
      addNotification({ type: 'warning', title, message, duration }),
    info: (title: string, message?: string, duration?: number) =>
      addNotification({ type: 'info', title, message, duration }),
  };

  return { notify, removeNotification };
}
