import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export { footerOuter, footerInner };
const footerOuter = css({
	width: '100%',
	borderTop: `1px solid ${theme.colors.border}`,
	height: '160px',
});
const footerInner = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	textAlign: 'center',
	gap: 12,
	boxSizing: 'border-box',
	margin: '0 auto',
	padding: '8px 16px',
	fontSize: theme.typography.sizes.md,
	height: '160px',
});
