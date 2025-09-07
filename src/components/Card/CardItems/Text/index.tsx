export type Props = {
	name: string;
	price: number;
};
export const Text = ({ name, price }: Props) => {
	return (
		<>
			<h2>{name}</h2>
			<p>{price} 円</p>
		</>
	);
};

export default Text;
