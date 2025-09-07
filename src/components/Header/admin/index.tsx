import { adminHeader, adminHeaderTitle, adminHeaderUser } from "./adiminHeader.styles";

const AdminHeader = () => {
	return (
		<>
			<header css={adminHeader}>
				<div css={adminHeaderTitle}>管理画面</div>
        <div css={adminHeaderUser}>
          <div>管理者: admin@admin.com</div>
          <div >ログアウト</div>
        </div>
			</header>
		</>
	);
};

export default AdminHeader;