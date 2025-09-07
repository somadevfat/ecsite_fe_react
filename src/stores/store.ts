import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/stores/authSlice';
import modalReducer from '../stores/modalSlice';

export const store = configureStore({
	reducer: {
		auth: authReducer,
		modal: modalReducer, // modalのreducerを追加
	},
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
