import { useNavigate } from 'react-router-dom';
import styled from '@emotion/styled'; // styledをインポート
import { card, homeCard } from './Card.styleds';
import { ImageBoxLine } from './CardItems/Image/Image.styles';
import Image from './CardItems/Image';
import Text from './CardItems/Text';

// クリック可能なカードのためのボタンスタイルを作成
const CardButton = styled.button`
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-align: inherit;
  font: inherit;
  ${card}
`;

export const Card = ({
	name,
	price,
	home = true,
	productImage,
	productId,
}: {
	name: string;
	price: number;
	home?: boolean;
	productImage: string;
	productId: number;
}) => {
	const navigate = useNavigate();
	const handleCardClick = (id: number) => {
		navigate(`/product/${id}`);
	};
	return (
		<>
			{home ? (
				<CardButton onClick={() => handleCardClick(productId)}>
					<Image productImage={productImage} />
					<Text name={name} price={price} />
				</CardButton>
			) : (
				<div css={homeCard}>
					<div css={ImageBoxLine}>
						<Image productImage={productImage} />
					</div>
					<Text name={name} price={price} />
					<button type="button">削除</button>
				</div>
			)}
		</>
	);
};

export default Card;
