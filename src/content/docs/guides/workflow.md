---
title: 運用フロー
description: ページを更新して公開するまでのブランチ運用。
---

## ブランチ

| ブランチ | 役割 |
|---|---|
| `gh-pages` | ソース + ビルド結果（`docs/`）。GitHub Pages の公開元。PR 必須 |
| `feature/*` | 作業用ブランチ |
| `main` | README のみ |

## 更新の手順

1. `gh-pages` から作業ブランチを切る
   ```bash
   git switch gh-pages && git pull
   git switch -c feature/add-page
   ```
2. `src/content/docs/` 配下の Markdown を編集する
3. コミットする（pre-commit hook が自動で `npm run build` を実行し、`docs/` もコミットに含める）
4. push して `gh-pages` 宛ての PR を作る
5. セルフマージすると、約 1 分で GitHub Pages に反映される

## コンフリクトしたら

`docs/` のコンフリクトは手で直さず、`gh-pages` を取り込んだあと `npm run build` で作り直します。
