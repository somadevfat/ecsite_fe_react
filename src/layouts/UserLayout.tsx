import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { GlobalStyles } from '@/styles/global';
import { Outlet } from 'react-router-dom';

export default function UserLayout() {
	return (
		<>
			<Header />
			<GlobalStyles />
			<main>
				<Outlet />
			</main>
			<Footer />
		</>
	);
}
