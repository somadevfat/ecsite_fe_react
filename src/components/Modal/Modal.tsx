import { useEffect, useRef, type ReactNode } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { closeModal } from '@/stores/modalSlice';
import type { RootState } from '@/stores/store'; // RootStateをインポート
import styled from '@emotion/styled';

const StyledDialog = styled.dialog`
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 24px;
  width: 80%;
  max-width: 500px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  &::backdrop {
    background-color: rgba(0, 0, 0, 0.5);
  }
`;

type ModalProps = {
	isOpen: boolean;
	children: ReactNode;
	showCloseButton?: boolean;
};

const Modal = ({ isOpen, children, showCloseButton = true }: ModalProps) => {
	const dialogRef = useRef<HTMLDialogElement>(null);
	const dispatch = useDispatch();
	const navigate = useNavigate();

	// stateからリダイレクトパスを取得
	const redirectPath = useSelector(
		(state: RootState) => state.modal.redirectPath,
	);

	useEffect(() => {
		const dialog = dialogRef.current;
		if (!dialog) return;

		if (isOpen) {
			dialog.showModal();
		} else {
			dialog.close();
		}
	}, [isOpen]);

	// モーダルを閉じる処理を共通化
	const handleClose = () => {
		dispatch(closeModal());
		// リダイレクトパスがあれば遷移
		if (redirectPath) {
			navigate(redirectPath);
		}
	};

	const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
		if (e.target === dialogRef.current) {
			handleClose();
		}
	};

	return (
		<StyledDialog ref={dialogRef} onClick={handleBackdropClick}>
			{children}
			{showCloseButton && (
				<button type="button" onClick={handleClose}>
					閉じる
				</button>
			)}
		</StyledDialog>
	);
};

export default Modal;
