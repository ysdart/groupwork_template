# Testing（テスト方針）

> 出典: [../../goals.md](../../goals.md) L26-30

## 基本方針

- **Kent Beck 準拠の TDD** を順守する。
  - Red → Green → Refactor のサイクルを最小単位で回す。
  - 失敗するテストを先に書き、最も愚直な実装で通し、その後にリファクタリングする。
- 処理を変更したら **毎回** `npm run test` を実行し、常に成功状態を維持する。
- Formatter / Linter（Biome）も同様に毎回通す（[../tooling/biome.md](../tooling/biome.md)）。

## TDD の実行コマンド

```sh
npm run test           # 単発実行（CIと同じ。Watch しない）
npm run test:watch     # ローカル開発中の watch
npm run coverage       # = npx vitest --run --coverage
```

詳細な Vitest 設定は [../tooling/vitest.md](../tooling/vitest.md) を参照。

## テスト粒度の指針

| レイヤ | 何を検証するか | 主な粒度 |
| --- | --- | --- |
| Unit | 純粋関数・小さな関数単位 | 1関数1テストファイル |
| Integration | モジュール境界（DB/HTTP の薄いラッパー含む） | 機能単位 |
| E2E | 主要ユーザーフロー（Playwright） | フロー単位（[e2e.md](e2e.md)） |

## 禁止事項

- テストを通すためのプロダクトコード側のハードコーディング（テストの期待値をそのまま埋め込むなど）。
- スキップされたテスト（`it.skip` / `describe.skip`）の長期放置（残す場合は理由を `docs/memo/` に記録）。

## 関連

- [task-completion.md](task-completion.md) — カバレッジ基準
- [e2e.md](e2e.md) — Playwright 連動
