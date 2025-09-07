export type MockData = {
	id: number;
	name: string;
	price: number;
};

export const mockDatas = (count: number): MockData[] =>
	Array.from({ length: count }, (_, i) => ({
		id: i + 1,
		name: `商品名${i + 1}`,
		price: 1000 + i * 100,
	}));
