import { Global, css } from '@emotion/react';

export const GlobalStyles = () => (
	<Global
		styles={css`
    html, body, #root { height: 100%; }
    body {
      margin: 0;
      background: #FFFFFF;        
      color: #1c1c1c;             
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      font-family: 'font-geist-sans', sans-serif;
    }
    #root {
    min-height: 100vh; /* モバイル配慮なら 100dvh も可 */
    display: grid;
    grid-template-rows: auto 1fr auto;
    }
    a { color: inherit; text-decoration: none; }
    a:visited { color: inherit; }
    a:hover { color: #ab8f70; }  
  `}
	/>
);
