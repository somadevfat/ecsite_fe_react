import { useLocation, useNavigate } from 'react-router-dom';
import { container, card } from './styles';
/*
URLSearchParamsでurlのクエリパラメータを取得
取得したパラメーターでtypeを判定してモーダル表示文を変更
*/
function useQueryUrl() {
  // searchのみを返す 分割代入
  const { search } = useLocation();
  return new URLSearchParams(search);
}

const AdminComplete = () => {
  const q = useQueryUrl();
  const navigate = useNavigate();
  const type = q.get('type');

  const text =
    type === 'created'
      ? '商品情報の登録が完了しました。'
      : type === 'delete'
      ? '削除が完了しました。'
      : '更新が完了しました。';

  return (
    <div css={container}>
      <h3>確認モーダル</h3>
      <div css={card}>
        <p>{text}</p>
        <button type="button" onClick={() => navigate('/admin')}>閉じる</button>
      </div>
    </div>
  );
};

export default AdminComplete;
