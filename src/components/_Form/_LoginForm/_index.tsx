import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import {
	loginForm,
	loginFormContainer,
	form,
	errorText,
} from './LoginForm.styles';
import { signin } from '@/libs/api/auth';
import {
	SigninSchema,
	type SigninDto,
} from '@/features/auth/validation/Signin.dto';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/stores/store'; // storeの型をインポート
import { setAuth } from '@/features/auth/stores/authSlice';
import type { components } from '@/api-types';
import.meta.env.ADMIN_EMAIL;
import.meta.env.ADMIN_PASSWORD;

// --- 型定義 ---
type SigninCredentials = components['schemas']['AuthSigninRequest'];

const Loginform = () => {
	// --- ディスパッチ ---
	const dispatch = useDispatch<AppDispatch>();

	// --- セレクター ---
	const { isSignedIn, isLoading, error, user } = useSelector(
		(state: RootState) => state.auth,
	);

	const navigate = useNavigate();
	useEffect(() => {
		if (isSignedIn) {
			if (user?.isAdmin) {
				navigate('/admin');
			} else {
				navigate('/');
			}
			console.log('isSignedIn', isSignedIn);
		}
	}, [isSignedIn, navigate, user]);

	const {
		register,
		handleSubmit,
		setError,
		setValue,
		formState: { errors, isSubmitting },
	} = useForm<SigninDto>({
		resolver: zodResolver(SigninSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	});

	// --- Handlers ---
	const onFormSubmit: SubmitHandler<SigninDto> = async (data) => {
		const credentials: SigninCredentials = {
			email: data.email,
			password: data.password,
		};
		dispatch(setAuth(true));
	};

	const handleAdminLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.preventDefault();
		const adminEmail = import.meta.env.VITE_ADMIN_EMAIL;
		const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD;
		if (!adminEmail || !adminPassword) {
			setError('root', { message: '管理者認証情報が設定されていません' });
			return;
		}

		setValue('email', adminEmail, { shouldValidate: true });
		setValue('password', adminPassword, { shouldValidate: true });
		const credentials: SigninCredentials = {
			email: adminEmail,
			password: adminPassword,
		};
		// signinAsyncアクションをdispatch
		dispatch(setAuth(true));
	};

	return (
		<div css={loginFormContainer}>
			<form onSubmit={handleSubmit(onFormSubmit)} css={loginForm}>
				<h1>ログイン</h1>
				<label>
					メールアドレス
					<input type="email" {...register('email')} css={form} />
					{errors.email && <p css={errorText}>{errors.email.message}</p>}
				</label>
				<label>
					パスワード
					<input type="password" {...register('password')} css={form} />
					{errors.password && <p css={errorText}>{errors.password.message}</p>}
				</label>

				{errors.root && <p css={errorText}>{errors.root.message}</p>}
				{error && <p css={errorText}>{error}</p>}

				<div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
					<button type="submit" disabled={isSubmitting || isLoading}>
						{isSubmitting ? 'ログイン中...' : 'ログイン'}
					</button>
					<button
						type="button"
						onClick={handleAdminLogin}
						disabled={isSubmitting || isLoading}
					>
						管理者ログイン
					</button>
				</div>
			</form>
		</div>
	);
};

export default Loginform;
