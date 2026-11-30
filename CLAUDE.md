# CLAUDE.md

## プロジェクト概要

- プロジェクト名: task-board
- 内容: タスクの追加、完了・未完了の切り替え、削除ができるタスクボードアプリ。タスクはブラウザのlocalStorageに保存する
- 依存パッケージのインストール: `npm install`
- 開発サーバーの起動: `npm run dev`
- ビルド: `npm run build`
- 公開: `main` へのプッシュで、GitHub Actions([deploy.yml](.github/workflows/deploy.yml))がGitHub Pagesに公開する
- テスト: 未定

「未定」の項目は、決まった時点でこのファイルを更新する。

## デプロイ先

https://uta3in0ni3.github.io/task-board/

## 技術スタック

| 分類 | 使用技術 |
|---|---|
| 言語 | JavaScript(ES Modules、JSX)。TypeScriptは使わない |
| UI | React 19(関数コンポーネントとHooks) |
| ビルド・開発サーバー | Vite 8、`@vitejs/plugin-react` |
| スタイル | 素のCSS(`src/index.css`) |
| 状態管理 | Reactの `useState`。`App` がタスクの一覧を持ち、propsで渡す |
| データ保存 | localStorage(キーは `tasks`)。読み書きは `src/storage.js` に集約する |
| パッケージ管理 | npm |
| CI/CD・公開 | GitHub Actions(Node.js 24)、GitHub Pages |

## コンポーネントの命名規約

| 対象 | 規約 | 例 |
|---|---|---|
| コンポーネント | PascalCase。タスク関連の部品は `Task` + 役割 | `App`、`TaskForm`、`TaskItem` |
| コンポーネントのファイル | コンポーネントと同名の `.jsx`。1ファイル1コンポーネントで、`export default function` で公開する | `TaskItem.jsx` |
| コンポーネント以外のファイル | camelCaseの `.js`。関数は名前付きexportで公開する | `storage.js` |
| イベントを渡すprops | `on` + 動詞 | `onAdd`、`onToggle`、`onDelete` |
| コンポーネント内のイベント処理 | `handle` + イベント名 | `handleSubmit` |
| 状態を変更する関数 | 動詞 + 対象(camelCase) | `addTask`、`toggleTask`、`deleteTask` |
| 状態 | `[値, set + 値]` | `[tasks, setTasks]` |
| モジュールの定数 | UPPER_SNAKE_CASE | `STORAGE_KEY` |
| CSSクラス | kebab-case | `task-form`、`task-list` |

ローカルのimportでは拡張子を省略しない(例: `import TaskItem from './TaskItem.jsx'`)。

## Git運用ルール

**コードを変更するたびに、コミットしてGitHubにプッシュする。** このルールに沿った通常のコミットとプッシュは、都度の確認なしで行ってよい。

### 手順

1. `git status` と `git diff` で変更内容を確認する
2. テストやビルドのコマンドがあれば実行し、成功を確認する
3. 関係するファイルだけを `git add <ファイル>` でステージする
4. コミットする
5. `git push` する(そのブランチの初回は `git push -u origin <ブランチ名>`)
6. プッシュの成否を報告する

### コミットの単位とメッセージ

- 1つの依頼・目的につき1コミットを目安とし、ファイルを保存するたびには分けない
- メッセージは日本語で、何をなぜ変えたかが分かるように書く

### ブランチ

- `main` に直接コミットしてプッシュする
- 別のブランチで作業中の場合は、そのブランチにプッシュする

### 確認が必要な操作

次の操作は、必ず事前にユーザーの許可を得る。

- `git push --force` などの強制プッシュ
- `git reset --hard` など、変更や履歴を失う操作
- ブランチやタグの削除
- GitHubリポジトリの新規作成、公開設定の変更

### コミットしないもの

- `.env`、APIキー、パスワード、トークンなどの機密情報
- `node_modules/` などの依存パッケージ、ビルド生成物、ログ

これらは `.gitignore` に登録する。誤ってコミットした場合は、プッシュせずに報告する。

### うまくいかないとき

- テストやビルドが失敗したら、修正してからプッシュする。解決できなければプッシュせずに報告する
- リモートが先行していてプッシュを拒否されたら、`git pull --rebase` してから再度プッシュする。コンフリクトの解消方法に迷う場合はユーザーに確認する
- Gitやリモートが未設定、または認証エラーの場合は、その旨を報告する
