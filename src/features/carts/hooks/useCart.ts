import { useQuery } from '@tanstack/react-query';
import { getCart, type CartsResponse } from '@/libs/api/cart';

export const useCart = () => {
	return useQuery<CartsResponse, Error>({
		queryKey: ['carts'],
		queryFn: getCart,
	});
};
