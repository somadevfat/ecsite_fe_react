import { useParams } from 'react-router-dom';
import ItemContainer from './ItemContainer';

const ProductDetail = () => {
	const { id } = useParams<{ id: string }>();

	if (!id) {
		return <div>商品IDが指定されていません。</div>;
	}

	return (
		<>
			<ItemContainer productId={id} />
		</>
	);
};

export default ProductDetail;
