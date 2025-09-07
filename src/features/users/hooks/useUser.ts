import type { components } from '@/api-types';
import { useQuery } from '@tanstack/react-query';
import { getUser } from '@/libs/api/user';

export type User = components['schemas']['User'];

export const useUser = () => {
	return useQuery<User, Error>({
		queryKey: ['user', 'me'],
		queryFn: () => getUser(),
	});
};
export default useUser;
