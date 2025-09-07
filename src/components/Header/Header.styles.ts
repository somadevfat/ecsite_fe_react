import { css } from '@emotion/react';
import { theme } from '@/styles/theme';

export { headerOuter, headerInner };
const headerOuter = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	width: '100%',
	borderBottom: `1px solid ${theme.colors.border}`,
});
const headerInner = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'space-between',
	textAlign: 'center',
	gap: 12,
	boxSizing: 'border-box',
	margin: '0 auto',
	padding: '8px 16px',
	width: '80%',
});
