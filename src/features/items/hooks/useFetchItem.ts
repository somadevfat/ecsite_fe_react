import { useQuery } from '@tanstack/react-query';

import { getItem, type Item } from '@/libs/api/item';

export const useFetchItem = (itemId: number) => {
	return useQuery<Item, Error>({
		queryKey: ['items', itemId],
		queryFn: () => getItem(itemId),
		enabled: !!itemId, // itemIdが存在する場合のみクエリを実行
	});
};