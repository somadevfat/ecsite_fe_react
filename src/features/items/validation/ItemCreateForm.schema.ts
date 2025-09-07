import { z } from 'zod';

// 許可するファイルサイズ(5MB)と形式を定義
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = [
	'image/jpeg',
	'image/jpg',
	'image/png',
	'image/webp',
];

// 商品作成フォームのバリデーションスキーマ
export const ItemCreateFormSchema = z.object({
	name: z.string().min(1, '商品名は必須です'),
	price: z
		.number({ message: 'invalid_type_error: 価格を数値で入力してください' })
		.int({ message: '価格は整数で入力してください' })
		.min(1, '価格は1円以上で入力してください'),
	description: z.string().min(1, '商品説明は必須です'),
	image: z
		.nullable(z.instanceof(FileList))
		.optional()
		.refine((files) => {
			// ファイルが選択されていない場合は、チェックをパス
			if (!files || files.length === 0) return true;
			// ファイルが選択されていれば、サイズをチェック
			return files[0].size <= MAX_FILE_SIZE;
		}, `画像サイズは5MBまでです。`)
		.refine((files) => {
			// ファイルが選択されていない場合は、チェックをパス
			if (!files || files.length === 0) return true;
			// ファイルが選択されていれば、ファイル形式をチェック
			return ACCEPTED_IMAGE_TYPES.includes(files[0].type);
		}, '対応しているファイル形式は .jpg, .jpeg, .png, .webp です。'),
});

// スキーマからTypeScriptの型を生成
export type ItemCreateFormValues = z.infer<typeof ItemCreateFormSchema>;
