import { useNavigate } from 'react-router-dom';
import { container, actionsRow } from './styles';
import { testSignout } from '@/libs/api/auth';
const AdminHome = () => {
	const navigate = useNavigate();
	const handleLogout = async () => {
		try {
			if (!localStorage.getItem('token')) {
				console.error(
					'トークンが保存されていません。ログインを先に行ってください。',
				);
				return;
			}
			console.log('トークンが保存されています。ログアウトを実行します。');
			console.log('localstorageのトークン:', localStorage.getItem('token'));
			await testSignout(); // ログアウトAPI呼び出し
			console.log('ログアウト成功');
			navigate('/admin/login'); // ホームに戻る（またはログイン画面）
		} catch (error) {
			console.error('ログアウトエラー:', error);
		}
	};

	return (
		<div css={container}>
			<h2>管理画面</h2>
			<p>商品登録や編集・削除ができます。</p>
			<div css={actionsRow}>
				<button type="button" onClick={() => navigate('items')}>
					商品一覧
				</button>
				<button type="button" onClick={() => navigate('items/new')}>
					商品新規登録
				</button>
				<button type="button" onClick={handleLogout}>
					ログアウト
				</button>
			</div>
		</div>
	);
};

export default AdminHome;
