import { apiClient } from '../base/type';
import type { components } from '../../../api-types';
// login

// user
type UserRequest = components['schemas']['User'];
type UserResponse = components['schemas']['User'];

// `GET /my/user`: ユーザー情報取得
export const getUser = async (): Promise<UserResponse> => {
	try {
		const token = localStorage.getItem('token');
		if (!token) throw new Error('No token provided');
		const response = await apiClient.get<UserResponse>('/api/my/user', {
			headers: {
				accept: '*/*',
				Authorization: `Bearer ${token}`,
			},
		});
		console.log('getUser result:', response.data);
		console.log('localstorageのトークン:', localStorage.getItem('token'));
		return response.data;
	} catch (error) {
		console.error('getUser failed:', error);
		throw error;
	}
};
