#!/bin/bash

# --- 設定 ---
# ここにBearerトークンを設定してください
TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBsaC5zYW5kYm94IiwibmFtZSI6IkFkbWluIFVzZXIiLCJpc0FkbWluIjp0cnVlLCJpYXQiOjE3NTY5Nzk3NjUsImV4cCI6MTc1Njk4MzM2NX0.cVQyS4gpSieTxfZBIVwkLt9gm1NWsc6wsoto8cGxPMc"

# APIのエンドポイント
URL="http://localhost:9999/api/items"

# --- メイン処理 ---
# 1から20までのループ
for i in $(seq 1 20)
do
  # 商品名を生成 (例: キャンディー1, キャンディー2, ...)
  ITEM_NAME="キャンディー${i}"

  # 送信するJSONデータをヒアドキュメントで作成
  JSON_DATA=$(cat <<EOF
{
  "name": "${ITEM_NAME}",
  "price": 120,
  "content": "商品詳細！",
  "base64": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAWgAAAFoCAMAAABNO5HnAAA",
  "extension": "png"
}
EOF
)

  echo "--- 商品「${ITEM_NAME}」を作成中... ---"

  # curlコマンドを実行
  curl -X 'POST' \
    "$URL" \
    -H 'accept: application/json' \
    -H "Authorization: Bearer $TOKEN" \
    -H 'Content-Type: application/json' \
    -d "$JSON_DATA"

  # APIからのレスポンスを見やすくするために改行を入れる
  echo ""
  echo "------------------------------------"
done

echo "すべての処理が完了しました。"
