import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import { deleteItem, type ItemsResponse } from '@/libs/api/item';
import { openModal } from '@/stores/modalSlice';

export const useDeleteItemMutation = () => {
	const queryClient = useQueryClient();
	const dispatch = useDispatch();

	return useMutation<void, Error, number>({
		mutationFn: deleteItem,
		onSuccess: (_, itemId) => {
			// キャッシュを手動で更新して、リストから削除されたアイテムを即座に反映
			queryClient.setQueryData<ItemsResponse>(['items'], (oldData) => {
				if (!oldData) return undefined;

				const newData = oldData.data.filter((item) => item.id !== itemId);

				return {
					...oldData,
					data: newData,
					total: oldData.total - 1,
				};
			});

			// 削除された個別のitemキャッシュは、キャッシュから削除する
			queryClient.removeQueries({ queryKey: ['items', itemId] });

			dispatch(
				openModal({
					type: 'itemDeleteSuccess',
					redirectPath: '/admin/',
					props: {
						title: '削除完了',
						successMessage: '商品の削除に成功しました。',
					},
				}),
			);
		},
		onError: (error) => {
			console.error('Item deletion failed:', error);
			dispatch(
				openModal({
					type: 'error',
					props: {
						title: '削除失敗',
						errorMessage:
							'商品の削除に失敗しました。もう一度お試しください。',
					},
				}),
			);
		},
	});
};
