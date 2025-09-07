import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getItem, type Item, type ItemsResponse } from '@/libs/api/item';
import { useAddCartMutation } from '@/features/carts/hooks/useAddCartMutation';
import {
	Container,
	ProductImage,
	ProductName,
	ProductPrice,
	Description,
	AddToCartButton,
	QuantitySelector,
	QuantityButton,
	QuantityDisplay,
} from './ProductDetail.styles';

const ProductDetail = () => {
	const { id } = useParams<{ id: string }>();
	const queryClient = useQueryClient();
	const { mutate: addCart, isPending: isAddingToCart } = useAddCartMutation();

	const [quantity, setQuantity] = useState(1);

	const productId = Number(id);
	if (isNaN(productId)) {
		return <div>無効な商品IDです。</div>;
	}

	const {
		data: product,
		isLoading,
		isError,
	} = useQuery<Item>({
		queryKey: ['product', productId],
		queryFn: () => getItem(productId),
		initialData: () => {
			const allProductsQueries = queryClient.getQueriesData<ItemsResponse>({
				queryKey: ['products'],
				exact: false,
			});
			let foundProduct: Item | undefined = undefined;
			for (const [, queryData] of allProductsQueries) {
				if (queryData?.data) {
					const product = queryData.data.find((p) => p.id === productId);
					if (product) {
						foundProduct = product;
						break;
					}
				}
			}
			return foundProduct;
		},
		staleTime: 1000 * 60,
	});

	const handleAddToCart = () => {
		addCart([{ item_id: productId, quantity: quantity }]);
	};

	if (isLoading) {
		return <div>ローディング中...</div>;
	}

	if (isError) {
		return <div>エラーが発生しました。</div>;
	}

	if (!product) {
		return <div>商品が見つかりません。</div>;
	}

	return (
		<Container>
			{product.image && <ProductImage src={product.image} alt={product.name} />}
			<ProductName>{product.name}</ProductName>
			<ProductPrice>¥{product.price.toLocaleString()}</ProductPrice>
			<Description>
				<p>{product.content}</p>
			</Description>

			<QuantitySelector>
				<QuantityButton
					onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
				>
					-
				</QuantityButton>
				<QuantityDisplay>{quantity}</QuantityDisplay>
				<QuantityButton onClick={() => setQuantity((prev) => prev + 1)}>
					+
				</QuantityButton>
			</QuantitySelector>

			<AddToCartButton onClick={handleAddToCart} disabled={isAddingToCart}>
				{isAddingToCart ? '追加中...' : 'カートに入れる'}
			</AddToCartButton>
		</Container>
	);
};

export default ProductDetail;
