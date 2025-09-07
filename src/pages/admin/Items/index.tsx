import { useDispatch } from 'react-redux';
import { openModal } from '@/stores/modalSlice';
import { useItems } from '@/features/items/hooks/useItems';
import { container, mtSm, table, th, thImage, thDescription, thActions, tdImage } from './styles';

const AdminItems = () => {
  const dispatch = useDispatch();
  const { data: itemsResponse, isLoading, isError } = useItems();

  const handleCreateClick = () => {
    dispatch(openModal({ type: 'itemCreate' }));
  };

  const handleEditClick = (itemId: number) => {
    dispatch(openModal({ type: 'itemEdit', props: { itemId } }));
  };

  const handleDeleteClick = (itemId: number) => {
    // TODO: itemDeleteConfirmモーダルが itemName を表示できるように改修後、propsに渡す
    dispatch(openModal({ type: 'itemDeleteConfirm', props: { itemId } }));
  };

  if (isLoading) {
    return <div css={container}>読み込み中...</div>;
  }

  if (isError) {
    return <div css={container}>エラーが発生しました。</div>;
  }

  if (!itemsResponse?.data || itemsResponse.data.length === 0) {
    return (
      <div css={container}>
        <h3>商品一覧</h3>
        <div css={mtSm}>
          <button type="button" onClick={handleCreateClick}>+ 商品新規登録</button>
        </div>
        <p>商品がありません。</p>
      </div>
    );
  }

  const items = itemsResponse.data;

  return (
    <div css={container}>
      <h3>商品一覧</h3>
      <div css={mtSm}>
        <button type="button" onClick={handleCreateClick}>+ 商品新規登録</button>
      </div>
      <table css={table}>
        <thead>
          <tr>
            <th css={thImage}>画像</th>
            <th css={th}>商品名</th>
            <th css={th}>金額</th>
            <th css={thDescription}>説明</th>
            <th css={thActions}>操作</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => (
            <tr key={it.id}>
              <td css={tdImage}>
                {it.image && <img src={it.image} alt={it.name} width="80" />}
              </td>
              <td>{it.name}</td>
              <td>¥{it.price.toLocaleString()}</td>
              <td>{it.content}</td>
              <td>
                <button type="button" onClick={() => handleEditClick(it.id)}>
                  編集
                </button>
                <button type="button" onClick={() => handleDeleteClick(it.id)}>
                  削除
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminItems;
