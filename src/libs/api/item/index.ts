import { apiClient } from '../base/type';
import type { components } from '../../../api-types';
import type { paths } from '../../../api-types';

// 商品一覧取得
export type ItemsResponse = components['schemas']['ItemsResponse'];
// 商品詳細
export type Item = components['schemas']['Item'];
// 商品作成
export type StoreRequest = components['schemas']['StoreRequest'];
// 商品更新
export type PutRequest = components['schemas']['PutRequest'];

// 商品一覧取得時のクエリパラメータ
export type GetItemsQueries = paths['/items']['get']['parameters']['query'];

// `GET`: 商品一覧取得 (トークン不要)
export const getItems = async (queries?: GetItemsQueries) => {
	try {
		const response = await apiClient.get<ItemsResponse>('/api/items', {
			params: queries,
		});
		return response.data;
	} catch (error) {
		console.error('Error fetching items:', error);
		throw error;
	}
};

// `POST`: 商品作成 (要管理者権限, トークン必要)
export const createItem = async (item: StoreRequest) => {
	try {
		const response = await apiClient.post<Item>('/api/items', item, {
			headers: {
				accept: '*/*',
				Authorization: `Bearer ${localStorage.getItem('token')}`,
			},
		});
		console.log('Item created:', response.data);
		return response.data;
	} catch (error) {
		console.error('Error creating item:', error);
		throw error;
	}
};

// `GET`: 商品詳細取得 (トークン不要)
export const getItem = async (itemId: number) => {
	try {
		const response = await apiClient.get<Item>(`/api/items/${itemId}`);
		console.log('Item fetched:', response.data);
		return response.data;
	} catch (error) {
		console.error('Error fetching item:', error);
		throw error;
	}
};

// `PUT`: 商品更新 (要管理者権限, トークン必要)
export const updateItem = async (itemId: number, item: PutRequest) => {
	try {
		const response = await apiClient.put<Item>(`/api/items/${itemId}`, item, {
			headers: {
				accept: '*/*',
				Authorization: `Bearer ${localStorage.getItem('token')}`,
			},
		});
		console.log('Item updated:', response.data);
		return response.data;
	} catch (error) {
		console.error('Error updating item:', error);
		throw error;
	}
};

// `DELETE`: 商品削除 (要管理者権限, トークン必要)
export const deleteItem = async (itemId: number) => {
	try {
		await apiClient.delete(`/api/items/${itemId}`, {
			headers: {
				accept: '*/*',
				Authorization: `Bearer ${localStorage.getItem('token')}`,
			},
		});
		console.log('Item deleted successfully');
	} catch (error) {
		console.error('Error deleting item:', error);
		throw error;
	}
};
