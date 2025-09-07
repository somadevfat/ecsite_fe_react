import { ThemeProvider } from '@emotion/react';
import { theme } from '@/styles/theme';
import AppRoutes from '@/routes/AppRoutes';
import ModalProvider from '@/components/Modal'; // ModalProviderをインポート

export default function App() {
	return (
		<ThemeProvider theme={theme}>
			<AppRoutes />
			<ModalProvider /> {/* ルートにModalProviderコンポーネントを配置 */}
		</ThemeProvider>
	);
}
