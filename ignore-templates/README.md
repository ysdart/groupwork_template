# ignore-templates

各種 ignore ファイルの **原型**。新しい workspace を立ち上げる際に、リポジトリ直下にコピーしてサフィックスを外して利用する。

| テンプレート | コピー先 |
| --- | --- |
| [gitignore.template](gitignore.template) | `.gitignore` |
| [claudeignore.template](claudeignore.template) | `.claudeignore` |
| [clineignore.template](clineignore.template) | `.clineignore` |
| [cursorignore.template](cursorignore.template) | `.cursorignore` |

`.template` サフィックスを付けたまま管理することで、本テンプレートリポジトリ自体には適用されない（誤って秘密ファイルを ignore 対象として扱ってしまうリスクを避ける）。

## コピー例（PowerShell）

```powershell
Copy-Item ignore-templates/gitignore.template .gitignore
Copy-Item ignore-templates/claudeignore.template .claudeignore
Copy-Item ignore-templates/clineignore.template .clineignore
Copy-Item ignore-templates/cursorignore.template .cursorignore
```

## 関連

- [../docs/rules/policy.md](../docs/rules/policy.md) — セキュリティ最優先（秘密情報の取り扱い）
