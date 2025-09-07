import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

// モーダルの種類を定義
type ModalType =
	| 'itemCreate' // 商品新規作成フォーム
	| 'itemEdit'
	| 'itemDeleteConfirm'
	| 'itemCreateSuccess'
	| 'itemUpdateSuccess'
	| 'itemDeleteSuccess'
	| 'error';

// モーダルに渡すプロパティの型を定義
interface ModalProps {
	itemId?: number;
	errorMessage?: string;
	successMessage?: string;
	title?: string;
}

// Sliceの状態の型を定義
interface ModalState {
	isOpen: boolean;
	type: ModalType | null;
	props: ModalProps;
	redirectPath: string | null; // 閉じた後のリダイレクト先
}

const initialState: ModalState = {
	isOpen: false,
	type: null,
	props: {},
	redirectPath: null,
};

const modalSlice = createSlice({
	name: 'modal',
	initialState,
	reducers: {
		// モーダルを開くアクション
		openModal: (
			state,
			action: PayloadAction<{
				type: ModalType;
				props?: ModalProps;
				redirectPath?: string;
			}>,
		) => {
			state.isOpen = true;
			state.type = action.payload.type;
			state.props = action.payload.props || {};
			state.redirectPath = action.payload.redirectPath || null;
		},
		// モーダルを閉じるアクション
		closeModal: (state) => {
			state.isOpen = false;
			state.redirectPath = null; // リダイレクトパスをリセット
		},
	},
});

export const { openModal, closeModal } = modalSlice.actions;
export default modalSlice.reducer;
