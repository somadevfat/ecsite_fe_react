import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const icon = css({
	width: theme.typography.sizes.md,
	height: theme.typography.sizes.md,
});

export const iconContainer = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: 32,
});
