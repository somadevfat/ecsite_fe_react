import { useCart } from '@/features/carts/hooks/useCart';
import styled from '@emotion/styled';
import { ShoppingCartIcon } from '@heroicons/react/24/outline';
import { icon } from '../Icons.styles';

// アイコンとバッジを囲むラッパー
const Wrapper = styled.div`
  position: relative;
  display: flex;
`;

const Badge = styled.div`
  position: absolute;
  top: -8px;
  right: -8px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background-color: #ff4d4f;
  color: white;
  font-size: 12px;
  font-weight: bold;
`;

const CartCount = () => {
	const { data } = useCart();
	const totalQuantity =
		data?.reduce((total, item) => total + item.quantity, 0) ?? 0;

	return (
		<Wrapper>
			<ShoppingCartIcon css={icon} />
			{totalQuantity > 0 && <Badge>{totalQuantity}</Badge>}
		</Wrapper>
	);
};

export default CartCount;
