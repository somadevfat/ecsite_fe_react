# `useQuery` の `queryFn` における型推論の問題と解決策

## 1. 問題の概要

`@tanstack/react-query` の `useQuery` を使用した際に、APIからのレスポンスデータの型が正しく推論されず、`any` 型として扱われてしまう問題が発生しました。

これにより、以下のようなTypeScriptエラーが引き起こされていました。

```
プロパティ 'data' は型 'NonNullable<NoInfer<TQueryFnData>>' に存在しません。
パラメーター 'item' の型は暗黙的に 'any' になります。
```

これは、`useQuery` が返す `data` オブジェクトの型情報が失われていることが根本的な原因です。

## 2. 原因の分析: Before

問題が発生していたコードは以下の通りです。

**`src/features/items/hooks/useItems.ts`**
```typescript
// Before: 問題があったコード
import { useQuery } from '@tanstack/react-query';
import { getItems, type ItemsResponse } from '@/libs/api/item';

export const useItems = () => {
  return useQuery<ItemsResponse, Error>({
    queryKey: ['items'],
    queryFn: getItems, // API呼び出し関数を直接渡している
  });
};
```

### 何が起きていたか：違う型（モノサシ）でのチェック

エラーの核心は、**`useQuery`が、`getItems`関数を「期待されているのとは違う型（モノサシ）」でチェックしようとしていた**ことにあります。

1.  **`useQuery`が見ていた型**: `useQuery`は、`queryFn`に指定された関数に対し、第一引数として`QueryFunctionContext`という型のオブジェクトを自動的に渡します。これは`useQuery`の内部仕様です。

2.  **`getItems`が期待していた型**: 一方、私たちが定義した`getItems`関数は、引数としてページネーションなどの検索条件、つまり`GetItemsQueries`という型を期待していました。

3.  **型のミスマッチ**: この2つの型は全くの別物です。図にすると、以下のようなすれ違いが起きていました。

    ```
    [useQuery] --- この引数の型は【QueryFunctionContext】だよ ---> [getItems]
                                                                       ↑
                                                         いや、私が欲しいのは...
                                                     【GetItemsQueries】なんだけど...
    ```

4.  **型推論の失敗**: この「型のミスマッチ」という矛盾に直面したTypeScriptは、`getItems`関数の戻り値の型を正しく推論することを諦め、安全策として`any`型（不明な型）として扱ってしまいます。`useQuery`による、いわば**お門違いな型チェック**が、型情報が失われる原因でした。

## 3. 解決策: After

この問題を解決したコードは以下の通りです。

**`src/features/items/hooks/useItems.ts`**
```typescript
// After: 修正後のコード
import { useQuery } from '@tanstack/react-query';
import { getItems, type ItemsResponse } from '@/libs/api/item';

export const useItems = () => {
  return useQuery<ItemsResponse, Error>({
    queryKey: ['items'],
    // アロー関数でラップする
    queryFn: () => getItems(),
  });
};
```

### なぜ解決したか：お門違いなチェックの回避

`queryFn`に`getItems`を直接渡す代わりに、`() => getItems()`という**新しいアロー関数（ワンクッション）**を渡しました。

これにより、`useQuery`は`getItems`を直接見なくなり、代わりにこの新しいアロー関数とやり取りします。

1.  `useQuery`は、アロー関数に`QueryFunctionContext`オブジェクトを渡そうとします。
2.  しかし、アロー関数は引数を取るように定義されていないため、渡された`QueryFunctionContext`オブジェクトを**完全に無視**します。
3.  アロー関数の内部では、`getItems()`が**引数なしで**クリーンに呼び出されます。
4.  `getItems`は余計な引数に惑わされないため、TypeScriptは`getItems`の戻り値の型（`Promise<ItemsResponse>`）を正しく推論できます。

このワンクッションが「壁」となり、`useQuery`からのお門違いなチェックを遮断してくれたのです。

## 4. まとめ (ベストプラクティス)

`useQuery`の`queryFn`に関数を渡す際は、その関数が`useQuery`の内部仕様である`QueryFunctionContext`を意図的に利用しないのであれば、型のミスマッチによる混乱を避けるために**アロー関数でラップすること**を推奨します。

これは、それぞれの部品の**責務（役割）を明確に分離する**ための、優れた設計判断と言えます。
