# docs/memo

**変更理由メモ** の保管庫。

[../rules/policy.md](../rules/policy.md) に従い、次の場合は必ずここに記録する:

- コメントアウトを残した（理由・期間）
- 処理を削除した（経緯・影響範囲・代替策）
- ライブラリを変更（追加／削除／メジャーアップグレード）した（理由・代替検討・ライセンス確認結果）
- カバレッジが 80% を下回った（理由・解消計画）
- スキップしているテスト（`it.skip` 等）を残した（理由・解消計画）

## 命名規則

- `YYYY-MM-DD_<short-kebab-slug>.md`
- 例: `2026-06-01_remove-legacy-fetch-wrapper.md`

## テンプレート

```md
# <Title>

- Date: YYYY-MM-DD
- Author:
- Category: comment-out | code-removal | dependency-change | coverage-exception | test-skip | other

## What
（何を行ったか）

## Why
（なぜ必要だったか）

## Alternatives considered
（他の選択肢と却下理由）

## Impact / Follow-up
（影響範囲・残課題・解消予定）
```
