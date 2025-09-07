import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export const outText = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'flex-start',
	textAlign: 'left',
	boxSizing: 'border-box',
	width: '100%',
	paddingLeft: 16,
	fontSize: theme.typography.sizes.md,
	fontWeight: 'bold',
});
