import { useQuery } from '@tanstack/react-query';
import { getItems, type ItemsResponse } from '@/libs/api/item';

export const useItems = () => {
	return useQuery<ItemsResponse, Error>({
		queryKey: ['items'],
		queryFn: () => getItems(),
	});
};
