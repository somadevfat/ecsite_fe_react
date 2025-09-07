import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useDispatch } from 'react-redux';

import { useCreateItemMutation } from '@/features/items/hooks/useCreateItem';
import { useFetchItem } from '@/features/items/hooks/useFetchItem';
import { useUpdateItemMutation } from '@/features/items/hooks/useUpdateItemMutation';
import {
	ItemCreateFormSchema,
	type ItemCreateFormValues,
} from '@/features/items/validation/ItemCreateForm.schema';
import type { PutRequest, StoreRequest } from '@/libs/api/item';
import { closeModal } from '@/stores/modalSlice';

import { buttonGroup, container, formGrid, inputFull } from '../styles';

// ファイルをBase64に変換するヘルパー関数
const toBase64 = (file: File): Promise<string> =>
	new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = (error) => reject(error);
	});

type ItemFormProps = {
	itemId?: number;
};

const ItemForm = ({ itemId }: ItemFormProps) => {
	const dispatch = useDispatch();
	const isEditMode = !!itemId;

	// Mutations
	const createItemMutation = useCreateItemMutation();
	const updateItemMutation = useUpdateItemMutation();

	// Query (Edit mode only)
	const { data: itemData, isLoading: isItemLoading } = useFetchItem(
		itemId as number,
	);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<ItemCreateFormValues>({
		resolver: zodResolver(ItemCreateFormSchema),
	});

	// 編集モードの場合、フォームに初期値を設定
	useEffect(() => {
		if (isEditMode && itemData) {
			reset({
				name: itemData.name,
				description: itemData.content,
				price: itemData.price,
				image: null, // 画像は再アップロードする場合のみ選択
			});
		}
	}, [isEditMode, itemData, reset]);

	const onSubmit: SubmitHandler<ItemCreateFormValues> = async (data) => {
		const apiRequestData: StoreRequest | PutRequest = {
			name: data.name,
			price: data.price,
			content: data.description,
		};

		if (data.image && data.image.length > 0) {
			const file = data.image[0];
			const base64Image = await toBase64(file);
			apiRequestData.base64 = base64Image.split(',')[1];
			apiRequestData.extension = file.name.split('.').pop();
		}

		if (isEditMode) {
			updateItemMutation.mutate({
				itemId: itemId as number,
				item: apiRequestData,
			});
		} else {
			createItemMutation.mutate(apiRequestData as StoreRequest);
		}
	};

	if (isItemLoading) {
		return <div>読み込み中...</div>;
	}

	const isPending = createItemMutation.isPending || updateItemMutation.isPending;

	return (
		<div css={container}>
			<h3>{isEditMode ? '商品編集' : '商品新規登録'}</h3>
			<form onSubmit={handleSubmit(onSubmit)}>
				<div css={formGrid}>
					<label>
						商品名
						<input {...register('name')} css={inputFull} />
						{errors.name && <p>{errors.name.message}</p>}
					</label>
					<label>
						金額
						<input
							type="number"
							{...register('price', { valueAsNumber: true })}
							css={inputFull}
						/>
						{errors.price && <p>{errors.price.message}</p>}
					</label>
					<label>
						説明
						<textarea {...register('description')} rows={3} css={inputFull} />
						{errors.description && <p>{errors.description.message}</p>}
					</label>
					<label>
						画像 (変更する場合のみ)
						<input type="file" {...register('image')} css={inputFull} />
						{errors.image && <p>{errors.image.message}</p>}
					</label>
					<div css={buttonGroup}>
						<button type="submit" disabled={isPending}>
							{isPending
								? isEditMode
									? '更新中...'
									: '登録中...'
								: isEditMode
								  ? '商品情報更新'
								  : '商品情報登録'}
						</button>
						<button type="button" onClick={() => dispatch(closeModal())}>
							キャンセル
						</button>
					</div>
				</div>
			</form>
		</div>
	);
};

export default ItemForm;
