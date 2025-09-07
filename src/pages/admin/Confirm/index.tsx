import { useLocation, useNavigate } from 'react-router-dom';
import { container, card, actionsEnd, mutedText } from './styles';
/*
URLSearchParamsでurlのクエリパラメータを取得
取得したパラメーターでtypeを判定してモーダル表示文を変更
*/
function useQuery() {
  const { search } = useLocation();
  //?type=update&id=1
  //パラメータテキストをオブジェクト化 type
  console.log(Object.fromEntries(new URLSearchParams(search))); // { type: 'update', id: '1' } 
  return new URLSearchParams(search);
  //https://developer.mozilla.org/ja/docs/Web/API/URLSearchParams/URLSearchParams

}

const AdminConfirm = () => {
  const q = useQuery();
  console.log(q.get('type'))
  const navigate = useNavigate();
  const type = q.get('type') || 'update';
  const id = q.get('id') || '';

  const title = type === 'delete' ? '削除確認' : '更新確認';
  const message =
    type === 'delete'
      ? '本当に削除してよろしいですか？'
      : 'この内容で更新してよろしいですか？';

  return (
    <div css={container}>
      <h3>{title}</h3>
      <div css={card}>
        <p>{message}</p>
        {id && <p css={mutedText}>対象ID: {id}</p>}
        <div css={actionsEnd}>
          <button type="button" onClick={() => navigate(-1)}>戻る</button>
          <button type="button" onClick={() => navigate(`/admin/complete?type=${type}`)}>OK</button>
        </div>
      </div>
    </div>
  );
};

export default AdminConfirm;
