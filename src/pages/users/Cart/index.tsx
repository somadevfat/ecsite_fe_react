import { useCart } from '@/features/carts/hooks/useCart';
import CartItem from '@/components/CartItem';
import {
	Container,
	Title,
	CartContents,
	Summary,
	TotalPrice,
	CheckoutButton,
	EmptyCartMessage,
} from './Cart.styles';
import { Link } from 'react-router-dom';

const Cart = () => {
	const { data: cartItems, isLoading, isError } = useCart();

	// 合計金額の計算
	const totalPrice = cartItems?.reduce((sum, item) => {
		// item.itemが存在し、そのpriceが数値であるかを確認
		const price = item.item?.price ?? 0;
		return sum + price * item.quantity;
	}, 0) ?? 0;

	if (isLoading) {
		return <Container>ローディング中...</Container>;
	}

	if (isError) {
		return <Container>エラーが発生しました。</Container>;
	}

	return (
		<Container>
			<Title>ショッピングカート</Title>
			{cartItems && cartItems.length > 0 ? (
				<CartContents>
					{cartItems.map((item) => (
						<CartItem key={item.id} item={item} />
					))}
					<Summary>
						<TotalPrice>合計金額: ¥{totalPrice.toLocaleString()}</TotalPrice>
						<CheckoutButton>購入手続きへ</CheckoutButton>
					</Summary>
				</CartContents>
			) : (
				<EmptyCartMessage>
					<p>カートは空です。</p>
					<Link to="/">お買い物を続ける</Link>
				</EmptyCartMessage>
			)}
		</Container>
	);
};

export default Cart;