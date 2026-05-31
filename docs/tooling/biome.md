# Biome 調整情報

> 出典: [../../goals.md](../../goals.md) L68-70

## 基本方針

- **Formatter と Linter を一本化** することで、設定の重複・整合性の崩壊を防ぐ。
- 例外ルールは `biome.json` に集中させ、ソース内に `// biome-ignore` を散乱させない（残すなら理由をコメントで明記）。
- CI（[ci-cd.md](ci-cd.md)）で `biome check` を必須化する。

## 推奨 `biome.json`

```json
{
  "$schema": "https://biomejs.dev/schemas/1.9.4/schema.json",
  "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
  "files": {
    "ignore": [
      "**/dist/**",
      "**/build/**",
      "**/coverage/**",
      "**/playwright-report/**",
      "**/.next/**",
      "**/node_modules/**",
      "**/openapi/*.gen.ts"
    ]
  },
  "formatter": {
    "enabled": true,
    "indentStyle": "space",
    "indentWidth": 2,
    "lineWidth": 100
  },
  "organizeImports": { "enabled": true },
  "linter": {
    "enabled": true,
    "rules": {
      "recommended": true,
      "suspicious": { "noExplicitAny": "warn" },
      "style": { "useImportType": "error" },
      "correctness": { "noUnusedVariables": "error" }
    }
  },
  "javascript": {
    "formatter": { "quoteStyle": "double", "semicolons": "always", "trailingCommas": "all" }
  }
}
```

## 推奨 npm scripts（[task-runner.md](task-runner.md) と整合）

```json
{
  "scripts": {
    "lint": "biome lint .",
    "format": "biome format --write .",
    "check": "biome check ."
  }
}
```

## モノレポでの注意

- `biome.json` はリポジトリ直下に1つ置き、`extends` で `apps/*` / `packages/*` の差分を上書きする。
- 自動生成ファイル（`*.gen.ts`、OpenAPI 出力）は `files.ignore` に必ず追加する。
