import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';

import { addToCart, type Cart, type UpdateCartRequest } from '@/libs/api/cart';
import { closeModal } from '@/stores/modalSlice';
export const useAddCartMutation = () => {
	const queryClient = useQueryClient();
	const dispatch = useDispatch();

	return useMutation<Cart[], Error, UpdateCartRequest>({
		mutationFn: addToCart,
		onSuccess: (data) => {
			console.log('Cart added successfully:', data);
			queryClient.invalidateQueries({ queryKey: ['carts'] });
			dispatch(closeModal());
		},
		onError: (error) => {
			console.error('Cart addition failed:', error);
		},
	});
};
