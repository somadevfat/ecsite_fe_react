import { apiClient } from '../base/type';
import type { components } from '../../../api-types';

type LoginRequest = components['schemas']['AuthSigninRequest'];
type LoginResponse = components['schemas']['AuthSigninResponse'];

export const login = async (credentials: LoginRequest) => {
	const response = await apiClient.post<LoginResponse>(
		'/api/auth/signin',
		credentials,
	);
	return response.data;
};

// ログイン処理とトークン保存
export const signin = async (loginRequest: LoginRequest) => {
	const result = await login(loginRequest);
	console.log('Login result:', result.token);
	localStorage.setItem('token', result.token);
	console.log('Token saved:', localStorage.getItem('token'));
	return result.token;
};

// テスト用（開発時のみ使用）
export const testLogin = async () => {
	return await signin({
		email: 'admin@lh.sandbox',
		password: 'pass',
	});
};

// signout
export const signout = async () => {
	try {
		const response = await apiClient.post(
			'/api/auth/signout',
			{},
			{
				headers: {
					accept: '*/*',
					Authorization: `Bearer ${localStorage.getItem('token')}`,
				},
			},
		);
		console.log('Signout result:', response.data);
		console.log('localstorageのトークン:', localStorage.getItem('token'));
		localStorage.removeItem('token');
		return response.data;
	} catch (error) {
		console.error('Signout failed:', error);
		throw error;
	}
};

// test signout
export const testSignout = async () => {
	try {
		await signout();
		console.log('Signout successful');
		console.log('localstorageのトークン:', localStorage.getItem('token'));
	} catch (error) {
		console.error('Signout error:', error);
	}
};
