# 工房ノート — GitHubプロフィール

[ポートフォリオ](https://portfolio-amz-jpcslr.vercel.app/)の「紙デザイン」と同じ見た目にそろえています。繊維の入ったクリーム色の紙、鋳物の真鍮の銘板とボタン、「A」の歯車の印、点線のレールと歯車、セリフ体の英字見出し、台紙に貼った作品カードと真鍮のケースを使い、ポートフォリオのイラスト・作品画面・ツールのアイコン・見出し用フォント（Klee One）をSVGに埋め込んでいます。

## 編集と確認

Node.js 22以上で動作します。パッケージのインストールや外部APIは不要です。

```sh
npm run build
npm run check
npm run preview
```

[プレビュー](http://127.0.0.1:4175)または `preview.html` を開きます。画像はOSやGitHubの配色に合わせて昼（クリーム色）と夜（ポートフォリオの夜の工房の色）を切り替え、540px以下では縦長の画像を使います。プレビューの Light / Dark ボタンは本文の背景だけを切り替えるので、夜の画像を確認するときはOSのダークモードを使ってください。

- `profile.json`: 名前、強みの一文（tagline）、自己紹介、所属、得意なこと（skills）、開発で大事にしていること（principles）、ツール、作品と掲載順。はじめの `featured` 件が主要作品で、その後に「その他の作品」が続きます。先頭の作品は `latest` の紹介文と一緒に「最新の個人開発」として見せます。ソースを公開していない作品は、`link` で「コード」の代わりのリンク（ダウンロードなど）を指定します。
- `scripts/notebook-art.mjs`: ヘッダー、見出し、作品カード、About、区切りのSVGを生成します。色・素材・歯車の形はポートフォリオの `notebook/style.css`・`materials.css`・`mechanism.css` と `notebook/gears/` に合わせています。
- `scripts/generate.mjs`: READMEとプレビューの組み立て。
- `scripts/prepare-images.py`: ポートフォリオのリポジトリから、イラストと作品画面の縮小、ツールのアイコンのコピー、見出し用フォントの切り出し（画像で使う文字だけ）を行い、`assets/source/` へ保存します。画像を差し替えたときと、`profile.json` のユーザー名・名前・強みの一文を変えたときに手動で実行します（`pip install pillow fonttools brotli` の後、`python3 scripts/prepare-images.py ../Portfolio/site`）。フォントに文字が足りないときは `npm run build` がエラーで知らせます。
- `assets/notebook/`: 自動生成する画像。直接編集すると再生成で上書きします。

作品カードと「コード」はGitHubへ、「作品ページ」はポートフォリオの作品ページへ移動します。ポートフォリオに合わせて、自動で動くアニメーションは使っていません。外部フォント・JavaScript・外部画像は読み込みません（フォントとアイコンは画像の中に埋め込んでいます。Klee One は SIL Open Font License、アイコンは Devicon の MIT License で、ライセンス文を `assets/source/` に置いています）。作品の説明が長くて画像に収まらないときも `npm run build` がエラーで知らせます。

`npm run check` と `git diff --check` の後に、READMEと生成画像を同じコミットに含めてpushすると、Overviewに反映されます。
