import { Link } from 'react-router-dom';
import { headerLink } from './HeaderText.styles';
export const HeaderText = () => {
	return (
		<>
			<Link css={headerLink} to="/">
				<h1>Lh EC Shop</h1>
			</Link>
		</>
	);
};

export default HeaderText;
