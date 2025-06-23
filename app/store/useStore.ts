import {create} from 'zustand';

// slices
import createGeneralSlice from './slices/generalSlice';
import createNotificationSlice from './slices/notificationSlice';

// types
import iGeneralSlice from './types/iGeneralSlice';
import iNotificationSlice from './types/iNotificationSlice';

type StoreState = iGeneralSlice & iNotificationSlice;

const useStore = create<StoreState>()((...a) => ({
  ...createGeneralSlice(...a),
  ...createNotificationSlice(...a),
}));

export default useStore;
