import { DocumentChartBarIcon } from '@heroicons/react/24/outline';
import {
	ProductContainer,
	itemContainer,
	icon,
	descriptionContainer,
	container,
	button,
} from './itemContainer';
import Description from './Description';
import ProductName from './ProductName';
import Price from './Price';
const ItemContainer = ({ productId }: { productId: string }) => {
	return (
		<>
			<div css={container}>
				<div css={ProductContainer}>
					<div css={itemContainer}>
						<DocumentChartBarIcon css={icon} />
						<div css={descriptionContainer}>
							<ProductName productId={productId} />
							<Price />
						</div>
					</div>
					<Description />
				</div>
				<div css={button}>
					<button type="button">カートに追加</button>
				</div>
			</div>
		</>
	);
};

export default ItemContainer;
