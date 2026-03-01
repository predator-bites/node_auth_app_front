import { configureStore } from '@reduxjs/toolkit';
import { loginSlice } from '../features/LoginStatus';

export const store = configureStore({
  reducer: {
    loginStatus: loginSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
