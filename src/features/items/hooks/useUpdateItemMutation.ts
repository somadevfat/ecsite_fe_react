import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import {
	updateItem,
	type Item,
	type ItemsResponse,
	type PutRequest,
} from '@/libs/api/item';
import { openModal } from '@/stores/modalSlice';

type UpdateItemPayload = {
	itemId: number;
	item: PutRequest;
};

export const useUpdateItemMutation = () => {
	const queryClient = useQueryClient();
	const dispatch = useDispatch();

	return useMutation<
		Item, // 成功時のデータ型
		Error, // エラーの型
		UpdateItemPayload // 送信する変数の型
	>({
		mutationFn: ({ itemId, item }) => updateItem(itemId, item),
		onSuccess: (updatedItem) => {
			// 商品一覧リストのキャッシュを手動で更新
			queryClient.setQueryData<ItemsResponse>(['items'], (oldData) => {
				if (!oldData) return undefined;

				const newData = oldData.data.map((item) =>
					item.id === updatedItem.id ? updatedItem : item,
				);

				return {
					...oldData,
					data: newData,
				};
			});

			// 更新された商品個別のキャッシュも更新
			queryClient.setQueryData(['items', updatedItem.id], updatedItem);

			dispatch(
				openModal({
					type: 'itemUpdateSuccess',
					redirectPath: '/admin/',
					props: {
						title: '更新完了',
						successMessage: '商品の更新に成功しました。',
					},
				}),
			);
		},
		onError: (error) => {
			console.error('Item update failed:', error);
			dispatch(
				openModal({
					type: 'error',
					props: {
						title: '更新失敗',
						errorMessage:
							'商品の更新に失敗しました。もう一度お試しください。',
					},
				}),
			);
		},
	});
};
