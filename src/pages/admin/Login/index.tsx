import { useNavigate } from 'react-router-dom';
import { loginContainer, formGrid, inputFull } from './styles';

const AdminLogin = () => {
  const navigate = useNavigate();
  return (
    <div css={loginContainer}>
      <h2>管理者ログイン</h2>
      <div css={formGrid}>
        <label>
          e-mail
          <input type="email" placeholder="admin@example.com" css={inputFull} />
        </label>
        <label>
          password
          <input type="password" placeholder="••••••••" css={inputFull} />
        </label>
        <button type="button" onClick={() => navigate('/admin')}>ログイン</button>
      </div>
    </div>
  );
};

export default AdminLogin;
