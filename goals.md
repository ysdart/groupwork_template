# 最終目標

複数人でAI駆動開発をするときに必要な情報をまとめたファイル群をつくる。

# 必要ファイル

## チーム共有ruleファイル

### policy

- セキュリティ最優先
- KISS原則
- コメントアウト、処理削除、ライブラリ変更時はdoc/memoに記録
- 依存パッケージは極力増やさず、標準機能で代替かの課を検討

### Doc

- implementation-plan.mdを用いた実装をした場合、以下を行う
  - ファイル内容と実装を比較してimplementation-plan.mdを最新化
  - コマンド"save-implementation-plan"での事後作業を推奨

### Tips

- 実行コマンドはCI/CD要を仕様。Pagerは使わない

### Test

- Kent Beck準拠のTDDを順守
- 処理変更のたびに"npm run test"を実行して、常に成功させる
- Formatter/Linterも常に通す

### Task完了基準

- 常にデグレがないことを確認する
- Format/Lint/Testが一貫して成功している
- テストカバレッジは80%以上必達、100%を目指す
- カバレッジ取得コマンド"npx vitest --run --coverage"

## save-implementation-plan.md

Document管理は以下のとおりとする。

1. "implementation-plan.md"を "docs/prompt"へ格納する(ファイル名はimplementation_plan_yyyymmddhhmmss.md)
2. "implementation-plan.md"の内容からMichael Nygard準拠のADRを "docs/adr"へ格納する
3. "implementation-plan.md"の内容からGoogle Design Docs準拠のDesign Docを "docs/design"へ格納する
4. "implementation-plan.md"を削除する

## selfcheck.md

- 渡された要件・設計が完了しているかレビューする。判断できなければ必ず確認する
- 導入コマンドがnpm scriptとして実行可能な状態になっていること
- カバレッジ要件についても80%以上を満たしていること
- 修正後はデグレがないようにselfchekを再度実行
- 未完了があれば修正プランを提示し、必ず合意を得る。合意できない場合はそこでジョブを終了する。

## Ignore系

- gitやClaude、Clineで使用するIgnoreファイルの原型

## workspace生成の為のサンプルプロンプト

- フォルダ構成や技術スタックを記述しているサンプルプロンプト

## 自動テスト(Vitest)調整情報

- 基本方針（KentBeck準拠等）他、Vitestを調整した情報

## Biome調整情報

- 基本方針他、Biomeを調整した情報

## タスクランナー情報

- npmに調整した情報

## llms.txt

- 参考に見てもらうために置いてる。意味は薄い。

## CI/CDパイプライン情報

- 概要説明(git actions等をどう扱うか、内部処理)

## 型安全情報(Zod)

- zodの扱い

## coding.md

### 開発スタイル

- 既存コードベースの尊重
  - 重複実装の禁止
- ライブラリ導入
  - 標準ライブラリや既存ライブラリで実装できるものは、原則導入しない
  - （必要であれば）新規ライブラリ導入時、ライセンスを確認
- コード変更は関係がある個所のみ
  - リファクタリングが必要な個所については、実装は行わず指摘のみに留める
- Git Commitは明示的な依頼があるときのみ行う
- Debugは1観点ごとに実施する。他の観点を試す前に必ず正確に元の状態に戻す

### E2Eテスト

- すべてのコードの作成・修正・削除時に主要なユーザーフローをPlaywrightでE2E検証する
- E2Eはすべてのunit testが完了した後の最終チェックとする
- E2Eテスト実行時に以下の順に実施する
  - "/doc"のOpenAPIJsonを生成
  - openapi-typescriptで型を更新
  openapi-fetchクライアントの再生成

- サーバーフロントを起動して "npx playwright test"を実行
- テストデータは毎回リセット可能にして、他テストと状態を共有しない
- 失敗時はスクリーン書っと・動画を自動保存。
- CIでは"playwright test --reporter=list,html"を必須とする

## フロントエンド/バックエンド連携

- サーバーとクライアントが別チームでも、スキーマ共有と型安全性を確保しながらの開発を目的とし、フロントエンドとバックエンドは以下の方式で連携する。
1. hogehoge
2. fugafuga

## workspaceがどんな感じになるかのサンプルディレクトリ

- モノレポで置いとく