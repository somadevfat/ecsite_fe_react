import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// --- Stateの型定義 ---
interface AuthState {
	isSignedIn: boolean;
}

// --- 初期状態 ---
const initialState: AuthState = {
	isSignedIn: false,
};

// --- スライスの作成 ---
export const authSlice = createSlice({
	name: 'auth',
	initialState,
	reducers: {
		// 同期的なReducerで認証状態をセット
		setAuth: (state, action: PayloadAction<boolean>) => {
			state.isSignedIn = action.payload;
		},
		// ログアウト処理
		setSignout: (state) => {
			state.isSignedIn = false;
			localStorage.removeItem('token');
		},
	},
});

export const { setAuth, setSignout } = authSlice.actions;

export default authSlice.reducer;
