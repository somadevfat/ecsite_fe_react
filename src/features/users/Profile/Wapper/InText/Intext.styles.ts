import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const intext = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: 12,
	padding: '8px 16px',
	fontSize: theme.typography.sizes.md,
	textAlign: 'center',
	border: `1px solid ${theme.colors.border}`,
	height: '160px',
	margin: '16px',
});
