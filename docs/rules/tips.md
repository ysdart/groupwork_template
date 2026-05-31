# Tips（実行コマンド共通ルール）

> 出典: [../../goals.md](../../goals.md) L22-24

## 実行コマンドは CI/CD 仕様

- ローカル実行コマンドは **CI で動くものと同一** にする。`npm run xxx` の `xxx` を一致させ、ローカル限定オプションを付けない。
- これにより「ローカルでは通るが CI では通らない」を防ぐ。

## Pager を使わない

- `git log` / `git diff` / `man` などで pager（`less` 等）に入ると、自動化エージェントがブロックされる。次のいずれかで回避する:

```sh
# 一時的な回避
git --no-pager log
git --no-pager diff

# 環境変数で恒久的に
GIT_PAGER=cat npm run <task>
PAGER=cat npm run <task>
```

- スクリプト内では `2>&1 | cat` などで明示的に pager 化を避ける。
- `npm` の出力も `--no-progress` を CI 側で付与する（[../tooling/ci-cd.md](../tooling/ci-cd.md)）。

## 出力の冪等性

- 同じコマンドを2回叩いて結果が変わらないように設計する（例: `openapi:gen` は差分が無ければ何も書き換えない）。
- これにより、CI のキャッシュや差分検出が安定する。
