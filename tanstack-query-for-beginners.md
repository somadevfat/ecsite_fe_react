## TanStack Queryってなに？ Reduxだけじゃダメなの？（初心者むけ解説）

ReactでAPIからデータを取ってくるとき、こんなことで困っていませんか？

*   `useEffect`でデータを取ってくるけど、コードがごちゃごちゃする…
*   「ローディング中...」や「エラー発生！」の表示を切り替えるのが地味に面倒…
*   Reduxを使い始めたら、もっとたくさんのファイルとコードを書くことになって大変…

TanStack Query（昔はReact Queryと呼ばれていました）は、そんな**面倒な「サーバーとの通信」に関するお悩みを、めちゃくちゃ楽にしてくれる専門家ライブラリ**です。

### 一体なにが違うの？：ただの「メモ帳」 vs 「魔法のメモ帳」

Redux ThunkとTanStack Queryの違いを、メモ帳に例えてみましょう。

#### **Redux Thunk：ただの「To-Doリスト」**

Redux Thunkは、自分で手順をすべて書き出す必要がある、普通の「To-Doリスト」のようなものです。

```
// 商品リストを取ってくるためのTo-Doリスト

1. 「ローディング中」フラグをONにする。
2. APIサーバーに「商品リストください」とお願いする (fetch)。
3. もし成功したら…
    - 受け取った商品リストをReduxストアに書き込む。
    - 「ローディング中」フラグをOFFにする。
4. もし失敗したら…
    - エラーメッセージをReduxストアに書き込む。
    - 「ローディング中」フラグをOFFにする。
```

これを全部、自分でコードとして書く必要があります。大変ですよね。

#### **TanStack Query：「魔法のメモ帳」**

TanStack Queryは、欲しいものを書くだけで、あとは全部やってくれる「魔法のメモ帳」です。

```
// 商品リストが欲しい！
```

あなたがやるのは、これだけです。すると、「魔法のメモ帳」が裏側で勝手にこんなことをやってくれます。

*   **自動で「ローディング中...」の状態を教えてくれる。**
*   **失敗したら、自動で「エラー発生！」の状態を教えてくれる。**
*   **一度取得した内容は覚えていて（キャッシュ）、次に同じものを頼んだら一瞬で出してくれる。**
*   **たまに「情報が古くないかな？」と勝手にチェックして、新しくしてくれる（自動再取得）。**

--- 

### かんたんなビフォー・アフター

「商品リストを取得するコンポーネント」を例に、コードがどれだけシンプルになるか見てみましょう。

#### **【ビフォー】 Redux Thunkを使った場合**

たくさんの「お決まりコード」が必要です。

**`productsSlice.ts` （Reduxの状態管理ファイル）**
````typescript
// APIを叩く非同期処理
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await fetch('/api/products');
  return response.json();
});

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  // 待機・成功・失敗の3つの状態を自分で管理
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.pending, (state) => {
      state.isLoading = true;
    });
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.isLoading = false;
      state.items = action.payload;
    });
    builder.addCase(fetchProducts.rejected, (state, action) => {
      state.isLoading = false;
      state.error = action.error.message;
    });
  },
});
````

**`ProductList.tsx` （コンポーネントファイル）**
````typescript
const ProductList = () => {
  const dispatch = useDispatch();
  const { items, isLoading, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (isLoading) return <div>ローディング中...</div>;
  if (error) return <div>エラー: {error}</div>;

  return (
    <ul>
      {items.map(product => <li key={product.id}>{product.name}</li>)}
    </ul>
  );
};
````

#### **【アフター】 TanStack Queryを使った場合**

ReduxのSliceファイルは不要になります。コンポーネントもこれだけ。

**`ProductList.tsx` （コンポーネントファイル）**
````typescript
// APIを叩く関数（どこか別のファイルに定義）
const fetchProducts = async () => {
  const response = await fetch('/api/products');
  return response.json();
};

const ProductList = () => {
  // この一行だけで、ローディング・エラー・データを全部取得！
  const { data, isLoading, error } = useQuery({ 
    queryKey: ['products'], 
    queryFn: fetchProducts 
  });

  if (isLoading) return <div>ローディング中...</div>;
  if (error) return <div>エラー: {error.message}</div>;

  return (
    <ul>
      {data.map(product => <li key={product.id}>{product.name}</li>)}
    </ul>
  );
};
````

--- 

### TanStack Queryのメリット・デメリット

#### **メリット（嬉しいこと）**

1.  **コードが超シンプルになる**
    *   ビフォー・アフターの通り、書くコードが劇的に減ります。ローディングやエラー管理のロジックを自分で書く必要がありません。

2.  **アプリがサクサク動く（キャッシュのおかげ）**
    *   一度取得したデータは覚えているので、ユーザーがページを再訪問したときにAPI通信を待たずに一瞬で表示されます。

3.  **データがいつも新しい（自動更新）**
    *   ユーザーが他のウィンドウから戻ってきた時などに、自動でデータを最新の状態に更新してくれます。

#### **デメリット（注意点）**

1.  **新しい「お作法」を覚える必要がある**
    *   `useQuery`や`queryKey`など、TanStack Query独自の書き方や考え方に、少し慣れが必要です。

2.  **Reduxとの役割分担に少し悩むかも**
    *   「このデータはRedux？ それともTanStack Query？」と、最初はどちらで管理すべきか少し迷うかもしれません。（答え：サーバーに関係するデータは全部TanStack QueryでOKです！）

### まとめ

TanStack Queryは、**サーバーとの通信に関する面倒なことを全部引き受けてくれる、超優秀なアシスタント**です。

これを使うことで、私たちは本来集中すべき「面白いUIを作ること」や「アプリケーションのビジネスロジックを考えること」にもっと時間を使えるようになります。
