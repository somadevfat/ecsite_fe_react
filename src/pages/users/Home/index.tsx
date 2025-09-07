import { css } from '@emotion/react';
import { theme } from '@/styles/theme';
import Products from '@/components/Content/Produts';
const h1Text = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	fontSize: theme.typography.sizes.md,
	fontWeight: 'bold',
	textAlign: 'center',
	margin: '2rem 0',
	boxSizing: 'border-box',
	width: '100%',
	marginTop: '2rem',
	marginBottom: '2rem',
});
const Home = () => {
	return (
		<>
			<div css={h1Text}>
				<h1>Lh EC Shop へようこそ！！</h1>
			</div>
			<Products />
		</>
	);
};

export default Home;
