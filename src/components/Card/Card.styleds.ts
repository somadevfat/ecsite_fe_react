import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const card = css({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'center',
	justifyContent: 'center',
	padding: '1rem',
	margin: '1rem',
	border: `1px solid ${theme.colors.border}`,
	borderRadius: '8px',
	width: '320px',
});

export const homeCard = css({
	display: 'flex',
	flexDirection: 'row',
	alignItems: 'center',
	justifyContent: 'center',
	padding: '1rem',
	margin: '1rem',
	borderRadius: '8px',
	width: '320px',
		border: `1px solid ${theme.colors.border}`,
	});

	export const homeCardImage = css({
		display: 'flex',
		alignItems: 'center',
		justifyContent: 'center',
		width: '100%',
		height: '100%',
	});