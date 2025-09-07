import { useDispatch } from 'react-redux';

import { useFetchItem } from '@/features/items/hooks/useFetchItem';
import { useDeleteItemMutation } from '@/features/items/hooks/useDeleteItemMutation';
import { closeModal } from '@/stores/modalSlice';
import { buttonGroup, container } from '../Forms/styles';

type ItemDeleteConfirmModalProps = {
	itemId: number;
};

const ItemDeleteConfirmModal = ({ itemId }: ItemDeleteConfirmModalProps) => {
	const dispatch = useDispatch();
	const { data: item, isLoading } = useFetchItem(itemId);
	const deleteItemMutation = useDeleteItemMutation();

	const handleDelete = () => {
		deleteItemMutation.mutate(itemId);
	};

	if (isLoading) {
		return <div css={container}>読み込み中...</div>;
	}

	return (
		<div css={container}>
			<h3>削除確認</h3>
			<p>
				商品「{item?.name}」を本当に削除しますか？
				<br />
				この操作は元に戻せません。
			</p>
			<div css={buttonGroup}>
				<button
					type="button"
					onClick={handleDelete}
					disabled={deleteItemMutation.isPending}
				>
					{deleteItemMutation.isPending ? '削除中...' : '削除する'}
				</button>
				<button type="button" onClick={() => dispatch(closeModal())}>
					キャンセル
				</button>
			</div>
		</div>
	);
};

export default ItemDeleteConfirmModal;
