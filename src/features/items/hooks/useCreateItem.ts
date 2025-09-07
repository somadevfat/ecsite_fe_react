import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import {
	createItem,
	type Item,
	type ItemsResponse,
	type StoreRequest,
} from '@/libs/api/item';
import { openModal } from '@/stores/modalSlice';

export const useCreateItemMutation = () => {
	const queryClient = useQueryClient();
	const dispatch = useDispatch();

	return useMutation<
		Item, // 成功時のデータ型
		Error, // エラーの型
		StoreRequest // 送信する変数の型
	>({
		mutationFn: createItem,
		onSuccess: (newItem) => {
			// キャッシュを手動で更新して、リストに新しいアイテムを即座に追加
			queryClient.setQueryData<ItemsResponse>(['items'], (oldData) => {
				if (!oldData) {
					// キャッシュが存在しない場合は、再取得をトリガー
					queryClient.invalidateQueries({ queryKey: ['items'] });
					return undefined;
				}

				const newData = [newItem, ...oldData.data];

				return {
					...oldData,
					data: newData,
					total: oldData.total + 1,
				};
			});

			dispatch(
				openModal({
					type: 'itemCreateSuccess',
					redirectPath: '/admin/',
					props: {
						title: '登録完了',
						successMessage: '商品の登録に成功しました。',
					},
				}),
			);
		},
		onError: (error) => {
			console.error('Item creation failed:', error);
			dispatch(
				openModal({
					type: 'error',
					props: {
						title: '登録失敗',
						errorMessage:
							'商品の登録に失敗しました。もう一度お試しください。',
					},
				}),
			);
		},
	});
};
