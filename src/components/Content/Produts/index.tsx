import no_image from '@/assets/images/no_image.jpg';
import { Card } from '@/components/Card';
import { useItems } from '@/features/items/hooks/useItems';
import { container } from './Productsstyles';
import type { Item } from '@/libs/api/item';

const Products = () => {
	const { data, isLoading, error } = useItems();

	console.log('Image:', data?.data[0].image);

	// ローディング中の表示
	if (isLoading) {
		return <div>読み込み中...</div>;
	}

	// エラー発生時の表示
	if (error) {
		return <div>エラーが発生しました: {error.message}</div>;
	}

	// データがない、またはdata.dataが存在しない場合の表示
	if (!data || !data.data) {
		return <div>商品がありません。</div>;
	}

	return (
		<div css={container}>
			{data.data.map((item: Item) => (
				<Card
					key={item.id}
					name={item.name}
					price={item.price}
					productImage={item?.image ?? no_image}
					productId={item.id}
				/>
			))}
		</div>
	);
};

export default Products;
