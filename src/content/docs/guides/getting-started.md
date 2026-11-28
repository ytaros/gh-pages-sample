---
title: はじめに
description: ローカルでの開発とビルドの方法。
---

## 必要なもの

- Node.js（v18 以降）
- npm

## セットアップ

```bash
npm install
```

## 開発サーバー

```bash
npm run dev
```

`http://localhost:4321/gh-pages-sample/` で確認できます。

:::caution
開発サーバーでは**検索が動きません**。検索インデックスはビルド時に生成されるためです。
:::

## ビルドと検索の確認

```bash
npm run build
npm run preview
```

ビルド結果は `docs/` フォルダに出力されます。`npm run preview` で開くと検索も試せます。
