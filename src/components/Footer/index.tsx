import { footerOuter, footerInner } from './Footer.styles';
import Text from './Items/Text';
const Footer = () => {
	return (
		<>
			<footer css={footerOuter}>
				<div css={footerInner}>
					<Text />
				</div>
			</footer>
		</>
	);
};

export default Footer;
