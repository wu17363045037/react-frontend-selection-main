# フロントエンド技術課題 - React

## 開発環境
- **OS**: Windows 10
- **Node.js**: 22.18.0
- **npm**: 10.9.3

## プロジェクト起動
- `root_dir/shell/setup.bat` を実行すると、自動的にNodeバージョンを変更しプロジェクトを起動します
- 起動コマンド: `./shell/setup.bat`

## 技術選定
### データ取得
- **Fetch API** を使用（ブラウザ環境のサポートが良く、追加パッケージが不要）

### スタイリング
- **Tailwind CSS** を採用（設計システムの構築に適し、実装効率が高い）

### テスト
- **Jest** と **React Testing Library** でコンポーネントテストを実施

## 生成AIの利用
- `User`コンポーネントのTailwind CSSスタイル生成
- `README.md`ファイルのフォーマット整形