// src/routes/AppRoutes.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import UserLayout from '@/layouts/UserLayout';
import AdminLayout from '@/layouts/AdminLayout';
import Home from '@/pages/users/Home';
import Cart from '@/pages/users/Cart';
import MyPage from '@/pages/users/MyPage';
import Login from '@/pages/users/Login';
import ProductDetail from '@/pages/users/ProductDetail';
import AdminHome from '@/pages/admin/Home';
import AdminLogin from '@/pages/admin/Login';
import AdminItems from '@/pages/admin/Items';
import AdminItemNew from '@/pages/admin/Items/New';
import AdminConfirm from '@/pages/admin/Confirm';
import AdminComplete from '@/pages/admin/Complete';

const AppRoutes = () => (
    <Routes>
        {/* User */}
        <Route element={<UserLayout />}>
            <Route index element={<Home />} />
            <Route path="cart" element={<Cart />} />
            <Route path="my-page" element={<MyPage />} />
            <Route path="login" element={<Login />} />
            <Route path="product/:id" element={<ProductDetail />} />
        </Route>

        {/* Admin */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminHome />} />
            <Route path="items" element={<AdminItems />} />
            <Route path="items/new" element={<AdminItemNew />} />
            <Route path="confirm" element={<AdminConfirm />} />
            <Route path="complete" element={<AdminComplete />} />
        </Route>

        {/* 存在しないページ */}
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
);
export default AppRoutes;
