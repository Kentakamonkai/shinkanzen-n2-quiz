# 赤門会 期末テスト対策 — 総合学習サイト

赤門会の学習者向けに作成した、日本語の文法・語彙・漢字を復習する学習サイトです。PC・タブレット・スマートフォンに対応し、PWAとしてホーム画面に追加して利用できます。

**公開URL:** https://kentakamonkai.github.io/shinkanzen-n2-quiz/

## 学習モジュール

- **文法 N2:** 『新完全マスター文法 N2』第1課〜第8課に対応。基本問題200問と追加問題240問を収録し、41の文法項目を扱います。
- **文法 N3:** 第1課〜第8課と補足Jの学習ブロック。手動作成問題と追加問題を含む560問の問題バンクを搭載（ランダム出題対象は問題の適格性に基づき管理）。
- **漢字（漢字）:** Step 1 と Step 2（番号1〜250）。読みの確認、書き取り用カード、復習キュー、習熟度管理に対応。
- **語彙:** 複数週・複数日の語彙セット、意味の表示、学習セッションに対応。
- **テーマ別:** 文法・語彙などをテーマや課ごとに選んで復習できます。
- **ミニゲーム:** Boss、Survival、時間制限クイズ、Smart Review など。利用条件や報酬は各モードの設定に従います。
- **文脈辞書:** 問題文中の対象語から読み・意味を確認できます。

## 学習履歴と進捗

- 学習セッション、回答履歴、間違いノート、進捗、XP、レベル、バッジ、称号を管理します。
- 漢字の復習状況や習熟度も保存されます。
- プレイヤー名・アバター・設定を管理できます。
- ブラウザ内の個人学習データは主に `localStorage` に保存されます。ブラウザや端末をまたいだ個人履歴の完全同期を保証するものではありません。
- Supabaseを利用したクラス向けの集計・共有機能があります。個人の回答履歴や個人学習データ全体をクラウド同期する機能とは異なります。

## 対応言語

インターフェースの対応言語は11言語です。

ベトナム語、簡体字中国語、台湾繁体字中国語、韓国語、スペイン語、イタリア語、ネパール語、ミャンマー語、フランス語、英語、ベラルーシ語。

問題文・選択肢は日本語を基本とし、対応する画面・解説・訳文を選択言語で表示します。翻訳の対応範囲はモジュールごとに異なります。

## PWA・更新

- Service Worker によるアプリシェルのキャッシュ。
- アプリ専用キャッシュのバージョン管理と古いバージョンの整理。
- インストール可能なブラウザではホーム画面への追加を案内。
- 更新確認と、学習中の画面を避けた更新適用。
- 技術エラーの集計モニタリング。送信対象・集計方法・プライバシー上の制限は実装とSupabase側のポリシーに従います。

## 管理・クラス機能

管理画面には、利用可能な範囲でクラス集計、問題報告、プレイヤー情報、技術エラー集計、デザイン設定などを配置しています。外部サービスへのリンクは、そのサービスのデータをサイト内に自動取り込みすることを意味しません。

## 実行・開発

静的なHTML/CSS/JavaScriptアプリです。ローカルで確認する場合は、Node.jsを用意して依存関係をインストールし、Playwrightのブラウザを導入してください。

```bash
npm install
npx playwright install chromium
npm test
npm run test:visual
```

- `npm test`: 全JavaScriptファイルの構文検査とNode.jsユニットテスト
- `npm run test:visual`: Playwrightによるブラウザ・レスポンシブ・機能監査

GitHub Actionsでは、必須品質ゲート、サイト監査、N2ローカライズ回帰テストを実行します。CIの成功は、実ユーザー端末での全環境テストや、公開環境での実機PWA確認を代替するものではありません。

## 主なファイル

- `index.html` — 画面構成とアセット読み込み
- `styles.css` — デザインとレスポンシブ表示
- `app.js` — ダッシュボード、N2、進捗、履歴などの中核処理
- `n2.js` / `data.js` / `n2-extra-questions.js` — N2学習データと出題
- `n3.js` / `n3-data.js` / `n3-manual-data.js` — N3学習
- `kanji-study.js` / `kanji-study-data*.js` — 漢字学習
- `vocabulary*.js` — 語彙データと学習
- `theme-betsu.js` / `theme-betsu-data.js` — テーマ別学習
- `collective-sync.js` / `collective-dashboard.js` — クラス集計
- `error-monitor.js` — 技術エラーのクライアント側集計送信
- `service-worker.js` / `pwa.js` / `update-manager.js` — PWAと更新
- `admin.js` / `admin-design-lab.js` — 管理機能
- `tests/` — 自動テスト
- `VALIDATION.md` — 検証範囲と確認状況

## 品質改善プロジェクト

- **KOToba-01 — Intégrité des traductions et fiabilité des questions :** [plan maître, neuf étapes, critères d'acceptation et suivi persistant](KOTOBA-01-PLAN-INTEGRITE-TRADUCTIONS.md).
- Ce chantier vise à garantir l'association correcte entre chaque question japonaise et ses traductions, choix, réponses et explications, dans tous les modules et modes. Le document maître doit être lu au début de chaque reprise et mis à jour avec les preuves d'avancement.

## 教材上の注意

問題文・解説・翻訳は学習補助です。公式教材の代替や、教師・専門家による校閲済み教材として保証するものではありません。授業で広く利用する前に、教師・母語話者による内容確認を推奨します。
