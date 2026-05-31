# docs/plans

このディレクトリは、本リポジトリの **制作意図** と **今後の変更意図の判断根拠** を将来にわたって参照できるようにするための、計画書（plan）スナップショット保管庫です。

## 運用ルール

- 1計画につき1ファイル。命名は `YYYY-MM-DD_<slug>.plan.md`。
- frontmatter（YAML）に `name` / `created_at` / `source` / `overview` / `todos` を必ず記載する。
- 計画の更新が必要になった場合は、**新しい日付のファイルを追加** する（既存ファイルは履歴として残す）。差分の理由を新ファイルの「変更履歴」セクションに書く。
- 計画と実装に乖離が生じた場合は、必ずどちらかを更新して整合を取り、その経緯を `docs/memo/` に残す。

## 関連

- [../../goals.md](../../goals.md) — 最終目標と必要ファイル一覧
- [../rules/](../rules/) — チーム共有ルール本体
- [../commands/save-implementation-plan.md](../commands/save-implementation-plan.md) — 実装計画書の事後処理手順
