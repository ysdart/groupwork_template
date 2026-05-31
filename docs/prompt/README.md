# docs/prompt

`implementation-plan.md` を `save-implementation-plan` コマンドで時刻付き退避する先。

## 命名規則

- `implementation_plan_<YYYYMMDDhhmmss>.md`
- 例: `implementation_plan_20260601004700.md`

## 役割

- 過去の「実装計画原本」を時系列で残し、ADR / Design Doc の根拠資料とする。
- ここに格納された後、原則として手で書き換えない（誤って改変した場合は `docs/memo/` に理由を残す）。

## 関連

- [../commands/save-implementation-plan.md](../commands/save-implementation-plan.md)
- [../rules/doc-workflow.md](../rules/doc-workflow.md)
- [../plans/](../plans/) — こちらは「制作意図そのもの」を残す場所。本ディレクトリは「実装計画書の履歴」を残す場所、として住み分ける。
