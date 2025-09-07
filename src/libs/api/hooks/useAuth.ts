import type {components} from '../../../api-types';
import {login} from '../auth';

type LoginRequest = components['schemas']['AuthSigninRequest'];

export const useAuth = () => {
  const handleLogin = async (credentials: LoginRequest) => {
    const response = await login(credentials); // インポートしたlogin関数を使用
    return response;
  };
  return {login: handleLogin}; // 外部に公開する名前はloginのまま
};