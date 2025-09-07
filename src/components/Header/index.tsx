import { headerOuter, headerInner } from './Header.styles';
import HeaderItems from './HerderItems';

const Header = () => {
	return (
		<>
			<header css={headerOuter}>
				<div css={headerInner}>
					<HeaderItems />
				</div>
			</header>
		</>
	);
};

export default Header;
