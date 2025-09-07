import { css } from '@emotion/react';

export const image = css({
	width: '100%',
	height: '100%',
	objectFit: 'cover', // 画像の比率を保ったまま、コンテナを埋め尽くすように調整
});

export const ImageBoxLine = css({
	display: 'flex',
	width: '80%',
	aspectRatio: '1 / 1', // コンテナの比率を1:1（正方形）に固定
	margin: '0 auto',
	overflow: 'hidden', // はみ出した部分を隠す
});
