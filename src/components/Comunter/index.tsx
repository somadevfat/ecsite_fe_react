import useCart from '@/features/carts/hooks/useCart';

const Counter = () => {
	const { data } = useCart();
	console.log(data);
	return (
		<>
			<div>{data.}カート</div>
		</>
	);
};

export default Counter;
