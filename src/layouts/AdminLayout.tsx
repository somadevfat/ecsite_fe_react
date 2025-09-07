import AdminHeader from '@/components/Header/admin';
import { GlobalStyles } from '@/styles/global';
import { Outlet } from 'react-router-dom';

export default function AdminLayout() {
	return (
		<>
			<AdminHeader />
			<GlobalStyles />
			<main>
				<Outlet />
			</main>
		</>
	);
}
