import { useSelector } from 'react-redux';

import ItemForm from '@/components/Forms/ItemForm';
import type { RootState } from '@/stores/store';

import ItemDeleteConfirmModal from './ItemDeleteConfirmModal';
import Modal from './Modal';
import NotificationModal from './NotificationModal';

const ModalProvider = () => {
	const { isOpen, type, props } = useSelector(
		(state: RootState) => state.modal,
	);

	if (!isOpen) {
		return null;
	}

	const renderModalContent = () => {
		switch (type) {
			case 'itemCreate':
				return <ItemForm />;
			case 'itemEdit':
				// eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
				return <ItemForm itemId={props.itemId} />;
			case 'itemDeleteConfirm':
				// eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-member-access
				return <ItemDeleteConfirmModal itemId={props.itemId} />;
			case 'itemCreateSuccess':
			case 'itemUpdateSuccess':
			case 'itemDeleteSuccess':
			case 'error':
				return <NotificationModal />;
			default:
				return null;
		}
	};

	// フォームを持つモーダルでは、閉じるボタンをフォーム側に委ねるため、showCloseButtonをfalseに設定
	const showCloseButton = !['itemCreate', 'itemEdit', 'itemDeleteConfirm'].includes(
		type || '',
	);

	return (
		<Modal isOpen={isOpen} showCloseButton={showCloseButton}>
			{renderModalContent()}
		</Modal>
	);
};

export default ModalProvider;
