import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const itemContainer = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'flex-start',
	gap: 12,
	boxSizing: 'border-box',
	width: '100%',
	margin: '0 auto',
	padding: '8px 16px',
	minHeight: theme.typography.sizes.md,
});
export const icon = css({
	width: '240px',
	height: '240px',
	flexShrink: 0,
});

export const ProductContainer = css({
	display: 'flex',
	alignItems: 'flex-start',
	justifyContent: 'flex-start',
	flexDirection: 'column',
	gap: 12,
	border: '1px solid #ccc',
	margin: '0 auto',
	maxWidth: '960px',
	width: '100%',
	padding: '8px 16px',
	boxSizing: 'border-box',
});

export const descriptionContainer = css({
	display: 'flex',
	flexDirection: 'column',
	boxSizing: 'border-box',
	gap: 12,
	width: '100%',
	padding: '8px 16px',
});

export const container = css({
	margin: '0 auto',
	width: 'auto',
});

export const button = css({
	display: 'flex',
	justifyContent: 'flex-end',
});
