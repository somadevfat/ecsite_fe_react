import { intext } from './Intext.styles';
import { useUser } from '@/features/users/hooks/useUser';
export const InText = () => {
	const { data, isLoading, error } = useUser();
	console.log(data?.email);
	return (
		<>
			<div css={intext}>
				{isLoading ? (
					<div>Loading...</div>
				) : error ? (
					<div>Error: {error.message}</div>
				) : (
					<div>{data?.email}</div>
				)}
			</div>
		</>
	);
};

export default InText;
