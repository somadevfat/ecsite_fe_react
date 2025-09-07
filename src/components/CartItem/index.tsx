import type { CartsResponse } from '@/libs/api/cart';
import { useAddCartMutation } from '@/features/carts/hooks/useAddCartMutation';
import {
	CartItemContainer,
	ItemImage,
	ItemInfo,
	ItemName,
	ItemPrice,
	ItemControls,
	QuantitySelector,
	QuantityButton,
	QuantityDisplay,
	DeleteButton,
} from './CartItem.styles';

// CartItemコンポーネントのpropsの型を定義
type CartItemProps = {
	item: CartsResponse[number];
};

const CartItem = ({ item }: CartItemProps) => {
	const { mutate: updateCart, isLoading } = useAddCartMutation();

	// カートアイテムに紐づく商品情報
	const product = item.item;

	// 数量変更ハンドラ
	const handleQuantityChange = (newQuantity: number) => {
		// 数量が0未満にならないように制御
		if (newQuantity < 0) return;
		updateCart([{ item_id: item.itemId, quantity: newQuantity }]);
	};

	if (!product) {
		return null;
	}

	return (
		<CartItemContainer>
			<ItemImage src={product.image} alt={product.name} />
			<ItemInfo>
				<ItemName>{product.name}</ItemName>
				<ItemPrice>¥{product.price.toLocaleString()}</ItemPrice>
			</ItemInfo>

			<ItemControls>
				<QuantitySelector>
					<QuantityButton
						onClick={() => handleQuantityChange(item.quantity - 1)}
						disabled={isLoading}
					>
						-
					</QuantityButton>
					<QuantityDisplay>{item.quantity}</QuantityDisplay>
					<QuantityButton
						onClick={() => handleQuantityChange(item.quantity + 1)}
						disabled={isLoading}
					>
						+
					</QuantityButton>
				</QuantitySelector>
				<DeleteButton
					onClick={() => handleQuantityChange(0)}
					disabled={isLoading}
				>
					削除
				</DeleteButton>
			</ItemControls>
		</CartItemContainer>
	);
};

export default CartItem;
