# 解答

## AMD

- ブラウザでモジュールを非同期に読み込めるよう設計された。CommonJSは同期的であるため、依存関係の読み込みにネットワークリクエストが必要になる場合があるブラウザでは不利だった。

## UMD

- 同じファイルをインポートの方式によって、異なるモジュールシステムで動作させるようにできる。典型的なパターンは、まずAMD、次にCommonJS環境を確認し、どちらでもなければモジュールをグローバル変数として公開する方式。

## 引用

- [MDN：プラットフォームをまたぐモジュール](https://developer.mozilla.org/ja/docs/Web/JavaScript/Guide/Modules/Modules_across_platforms)
