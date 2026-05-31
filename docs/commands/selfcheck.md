# Command: selfcheck

> 出典: [../../goals.md](../../goals.md) L48-54

タスク完了を宣言する前に、エージェント自身が必ず通過させるセルフレビュー手順です。

## チェック項目

1. **要件・設計の完了レビュー**
   - 渡された要件・設計を満たしているか自分でレビューする。
   - **判断できない箇所があれば必ずユーザーに確認** する。曖昧なまま完了にしない。

2. **導入コマンドが npm script として実行可能な状態**
   - 例: `npm run dev` / `npm run build` / `npm run test` / `npm run lint` / `npm run format` / `npm run coverage` / `npm run e2e` / `npm run openapi:gen` / `npm run openapi:types` が動作するか。
   - 詳細は [../tooling/task-runner.md](../tooling/task-runner.md)。

3. **カバレッジ要件 80%以上**
   - `npx vitest --run --coverage` で 80% を満たすか。
   - 100% を目標とする。

4. **デグレが無い**
   - 修正後 `npm run check`（Format → Lint → Test → Coverage）を再実行して全て成功。
   - E2E（[../rules/e2e.md](../rules/e2e.md)）も成功。

5. **修正後の selfcheck 再実行**
   - 1〜4 のいずれかで修正を行った場合、selfcheck を **最初から** やり直す。

## 未完了時の対応

- 未完了項目がある場合、エージェントは **修正プランを提示** し、ユーザーから合意を取る。
- 合意が得られない場合は、その場でジョブを終了する（無理に実装を続けない）。

## 完了宣言フォーマット（推奨）

```md
selfcheck 通過:
- [x] 要件・設計レビュー
- [x] npm scripts 動作確認: <実行したコマンドの列挙>
- [x] カバレッジ: <実測値>%（基準 80%）
- [x] デグレ無し（Format/Lint/Test/E2E green）
- [x] 修正後の selfcheck 再実行
```
