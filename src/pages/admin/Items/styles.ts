import { css } from '@emotion/react';

export const container = css({ maxWidth: 960, margin: '2rem auto', padding: '0 1rem' });

export const mtSm = css({ margin: '1rem 0' });

export const table = css({
  width: '100%',
  borderCollapse: 'collapse',
  'th, td': {
    border: '1px solid #ddd',
    padding: '8px',
    textAlign: 'left',
    verticalAlign: 'middle',
  },
  'tbody tr:nth-of-type(even)': {
    backgroundColor: '#f9f9f9',
  },
});

// 汎用的なヘッダースタイル
export const th = css({});

// 画像カラムのヘッダー
export const thImage = css({
  width: '100px',
  textAlign: 'center',
});

// 説明カラムのヘッダー
export const thDescription = css({
  width: '40%',
});

// 操作ボタンカラムのヘッダー
export const thActions = css({
  width: '120px',
  textAlign: 'center',
});

// 画像セル
export const tdImage = css({
  textAlign: 'center',
  'img': {
    maxWidth: '80px',
    maxHeight: '80px',
    objectFit: 'contain',
  }
});
