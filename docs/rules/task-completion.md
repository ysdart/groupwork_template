# Task 完了基準

> 出典: [../../goals.md](../../goals.md) L32-37

タスクは下記をすべて満たしたときにのみ「完了」とみなす。

## 必須条件

1. **デグレが無い**
   - 直前に成功していたテスト・E2E が引き続き成功する。
   - 変更前後で動作差分が無いことを Lint/Test/E2E の結果で確認する。
2. **Format / Lint / Test の一貫成功**
   - `npm run format` → `npm run lint` → `npm run test` の順で全てクリーン。
3. **カバレッジ 80% 以上必達 / 100% を目標**
   - 取得コマンド: `npx vitest --run --coverage`
   - 80% を下回ったら原則マージ不可。下回らざるを得ない場合は `docs/memo/` に理由と対策を記録。
4. **E2E が通っている**
   - 主要フローが Playwright で成功（[e2e.md](e2e.md)）。

## チェックフロー

```mermaid
flowchart LR
    A[Format] --> B[Lint]
    B --> C[Unit Test]
    C --> D[Coverage 80%+]
    D --> E[E2E]
    E --> F[Done]
    C -.fail.-> X[修正]
    D -.fail.-> X
    E -.fail.-> X
    X --> A
```

## CIでの強制

- 上記すべてを GitHub Actions（[../tooling/ci-cd.md](../tooling/ci-cd.md)）で必須ジョブとして実行する。
- ローカルでも `npm run check`（= format → lint → test → coverage）で一括実行できるようにする（[../tooling/task-runner.md](../tooling/task-runner.md)）。

## 自己確認

- 完了宣言の前に [../commands/selfcheck.md](../commands/selfcheck.md) を実行する。
