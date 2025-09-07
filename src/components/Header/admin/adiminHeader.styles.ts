import { css } from "@emotion/react";
import { theme } from "@/styles/theme";

export const adminHeader = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'space-between',
	width: '100%',
	borderBottom: `1px solid ${theme.colors.border}`,
});
export const adminHeaderTitle = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
});

export const adminHeaderUser = css({
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
});