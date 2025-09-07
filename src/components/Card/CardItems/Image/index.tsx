import { image, ImageBoxLine } from './Image.styles';

// Propsをオブジェクトとして分割代入で受け取るように修正
const Image = ({ productImage }: { productImage: string }) => {
	console.log('Image:', productImage);

	return (
		<div css={ImageBoxLine}>
			{/* 
        * 画像URLの組み立てロジックを削除し、productImageを直接srcに渡します。
        * これにより、リクエストはViteのプロキシを経由するようになり、CORSエラーが解消されます。
        */}
			<img src={productImage} alt="商品画像" css={image} />
		</div>
	);
};

export default Image;
