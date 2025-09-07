
import React from 'react';

// 仮の編集フォームコンポーネント
// 本来はItemForm.tsxなどに切り出すが、まずはここに直接実装
const ItemEditForm = ({ itemId }: { itemId?: number }) => {
	// 元のEdit/index.tsxにあったロジックをここに持ってくる
	return (
		<div>
			<h3>商品詳細（編集・削除）</h3>
			<div>
				<label>
					商品名
					<input defaultValue={`LH 商品 ${itemId}`} />
				</label>
				<label>
					金額
					<input type="number" defaultValue={1000} />
				</label>
				<label>
					説明
					<textarea defaultValue="これはテキストです" rows={3} />
				</label>
				<label>
					画像
					<input type="file" />
				</label>
				<div>
					<button type="button">更新</button>
					<button type="button">削除する</button>
				</div>
			</div>
		</div>
	);
};

export default ItemEditForm;
