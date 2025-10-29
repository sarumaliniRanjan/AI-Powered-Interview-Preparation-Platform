import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import interviewSlice from './slices/interviewSlice';
import themeSlice from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    interview: interviewSlice,
    theme: themeSlice,
  },
});

export default store;