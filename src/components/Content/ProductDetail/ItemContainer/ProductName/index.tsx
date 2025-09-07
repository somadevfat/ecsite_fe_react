type Props = {
	productId: string;
};

const ProductName = ({ productId }: Props) => {
	return (
		<>
			<div>商品名{productId}</div>
			<div>LH教本</div>
		</>
	);
};

export default ProductName;
