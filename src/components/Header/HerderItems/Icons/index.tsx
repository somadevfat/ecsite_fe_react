import { Link } from 'react-router-dom';
import { UserIcon } from '@heroicons/react/24/outline';
import { iconContainer } from './Icons.styles';
import CartCount from './CartCount';
import { icon } from './Icons.styles';

const Icons = () => {
	return (
		<>
			<div css={iconContainer}>
				<Link to="/cart">
					<CartCount />
				</Link>
				<Link to="/my-page">
					<UserIcon css={icon} />
				</Link>
			</div>
		</>
	);
};

export default Icons;
