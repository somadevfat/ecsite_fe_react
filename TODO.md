# TODOリスト

## ユーザー機能
- [x] TanStack Queryを使い、ページロード時にカート内の商品数を表示する
- [x] 商品一覧ページで、APIから取得した商品データを表示する
- [x] 商品一覧の各アイテムをクリックすると、その商品の詳細ページに遷移し、APIから取得した詳細情報を表示する
- [ ] カートページで、カート内の商品一覧を表示する

## 管理者機能
- [ ] 管理者画面で、商品一覧を表示する
- [x] 商品情報の編集機能をモーダルウィンドウに実装する
- [ ] モーダルで正しく操作する実装
- [ ] モーダル内での変更が、データベースに即時反映されるようにする

## 管理者機能：商品編集のモーダル化
- [ ] 編集モーダルコンポーネントを作成する (`src/pages/admin/Items/EditModal.tsx`など)
- [ ] 画像アップロード機能を実装する
- [ ] 商品一覧ページ(`Items/index.tsx`)を修正し、「編集」ボタンクリックでモーダルを開くように変更する
- [ ] 不要になった商品編集ページ関連のファイル (`src/pages/admin/Items/Edit/`) を削除する
- [ ] ルーティングファイルから、商品編集ページへのルート (`/admin/items/:id`) を削除する

# フロントエンド APIクライアント実装 TODO

---

### redux導入
- [ ] 

### `/auth/signin`
- [x] `POST`: ユーザーログイン (`src/libs/api/auth/index.ts` の `signin` 関数)
- [x] ログインUI
- [ ] ログイン処理実装
### `/auth/signout`
- [x] `POST`: ログアウト (`src/libs/api/auth/index.ts` の `signout` 関数)
- [ ] ログアウトUI
- [ ] ログアウト処理実装

### `/my/user`
- [x] `GET`: ログインユーザー情報取得 (`src/libs/api/user/index.ts` の `getUser` 関数)
- [ ] ユーザー情報表示UI
- [ ] ユーザー情報表示処理実装

### `/items`
- [x] `GET`: 商品一覧取得 (`src/libs/api/item/index.ts` の `getItems` 関数)
- [ ] 商品一覧表示UI
- [x] `POST`: 商品作成 (要管理者権限) (`src/libs/api/item/index.ts` の `createItem` 関数)
- [ ] 商品作成処理実装
### `/items/{itemId}`
- [x] `GET`: 商品詳細取得 (`src/libs/api/item/index.ts` の `getItem` 関数)
- [x] `PUT`: 商品更新 (要管理者権限) (`src/libs/api/item/index.ts` の `updateItem` 関数)
- [x] `DELETE`: 商品削除 (要管理者権限) (`src/libs/api/item/index.ts` の `deleteItem` 関数)
- [ ] 商品詳細表示UI
- [ ] 商品更新処理実装
- [ ] 商品削除処理実装

### `/carts`
- [x] `GET`: カート情報取得 (`src/libs/api/cart/index.ts` の `getCart` 関数)
- [x] `POST`: カートに商品追加 (`src/libs/api/cart/index.ts` の `addToCart` 関数)
- [ ] カート表示UI及び実装
- [ ] カート更新処理実装

### `/carts/{cartId}`
- [x] `PUT`: カートの商品数量を更新 (`src/libs/api/cart/index.ts` の `updateCartItem` 関数)
- [x] `DELETE`: カートから商品を削除 (`src/libs/api/cart/index.ts` の `deleteCartItem` 関数)
- [ ] カート削除処理実装
- [ ] カート削除UI実装

---



  ┌──────────────┬────────────────────────────────────┬─────────────────────────────────────────┐
  │ ファイル...  │ 作成場所の例                       │ 役割                                    │
  ├──────────────┼────────────────────────────────────┼─────────────────────────────────────────┤
  │ Slice        │ `src/features/auth/stores/authSlice.ts`... │ 機能ごとの状態とロジックを定義          │
  │ Store        │ src/stores/store.ts                │ 全てのSliceを束ね、アプリ全体のState... │
  │ Provider     │ src/main.tsx                       │ ReactアプリにStoreを提供                │
  └──────────────┴────────────────────────────────────┴─────────────────────────────────────────┘


---