// store.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import quizReducer from '../features/quizzes/quizzesSlice';
import announcementReducer from '../features/announcments/announcmentsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    quizzes: quizReducer,
    announcements: announcementReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
