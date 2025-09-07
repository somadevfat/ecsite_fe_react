import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const loginForm = css({
	display: 'flex',
	flexDirection: 'column',
	alignItems: 'stretch',
	justifyContent: 'center',
	gap: 12,
	boxSizing: 'border-box',
	margin: '0 auto',
	padding: '8px 16px',
	minHeight: theme.typography.sizes.md,
	marginTop: '32px',
	border: `1px solid ${theme.colors.border}`,
});

export const loginFormContainer = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: 12,
	boxSizing: 'border-box',
	width: '61%',
	margin: '0 auto',
	padding: '8px 16px',
	minHeight: theme.typography.sizes.md,
});

export const form = css({
	display: 'flex',
});

export const errorText = css({
	color: theme.colors.danger,
	marginTop: '4px',
});
