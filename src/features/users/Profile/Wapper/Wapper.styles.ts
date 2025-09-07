import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const wapper = css({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'stretch',
	justifyContent: 'flex-start',
	gap: 12,
	boxSizing: 'border-box',
	width: '61%',
	margin: '0 auto',
	padding: '8px 16px',
	minHeight: theme.typography.sizes.md,
	marginTop: '32px',
});
