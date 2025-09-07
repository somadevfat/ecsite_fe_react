import { useMutation } from '@tanstack/react-query';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import type { components } from '@/api-types';
import { login } from '@/libs/api/auth';
import { setAuth } from '../stores/authSlice';

type SigninCredentials = components['schemas']['AuthSigninRequest'];
type SigninResponse = components['schemas']['AuthSigninResponse'];

export const useLoginMutation = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	return useMutation<
		SigninResponse,
		Error, // Type on error
		SigninCredentials // Type of variables
	>({
		mutationFn: login,
		onSuccess: (data) => {
			// Dispatch synchronous action with the user data
			dispatch(setAuth(true));
			// Navigate to the my-page on success
			navigate('/my-page');

			localStorage.setItem('token', data.token);
			console.log('Signin successful:', data);
		},
		onError: (error) => {
			// Clear token on error
			localStorage.removeItem('token');
			console.error('Signin failed:', error);
		},
	});
};
