---
title: ブランチ保護
description: gh-pages ブランチに設定している保護ルール。
---

`gh-pages` ブランチには次のルールを設定しています。

- **Require a pull request before merging**：直接 push を禁止し、PR 経由でのみ更新する
- **Required approvals: 0**：個人リポジトリなのでセルフマージを許可する

PR がマージされると `gh-pages` への push とみなされ、GitHub Pages のデプロイ（`pages-build-deployment`）が自動で始まります。
