# サンライズ版のセットアップ手順（Phase 23）

サンライズ株式会社用の CRM は、NICOLY CRM と**同じコード**を、**別の環境**（別の Supabase・別の Vercel）で動かします。データは NICOLY と完全に分かれます。画面の社名・ロゴ・色は、Vercel の環境変数 `NEXT_PUBLIC_BRAND=sunrise` で切り替わります。

**ブラウザの操作だけで完結します。** 細かい画面の操作は、NICOLY のときの手順書 `docs/setup.md` の同じ番号を見てください（ここでは、サンライズで違うところだけ書きます）。

- キーやパスワードは**チャットやリポジトリに貼らず**、Supabase・GitHub・Vercel の画面に直接入力してください。
- `（ ）` の部分はご自身の値に置き換えてください。

## 全体の流れ

| 順番 | やること | 目安 |
|---|---|---|
| ① | Supabase のプロジェクトをもう1つ作る（`sunrise-crm`） | 10分 |
| ② | Google ログインの準備（おすすめ） | 10分 |
| ③ | メール送信の準備 | 10分 |
| ④ | GitHub: 合言葉（Secrets）を Environment `sunrise` に登録 | 10分 |
| ⑤ | データベースを作る（GitHub のボタン。対象「サンライズ」） | 5分 |
| ⑥ | Vercel でもう1つのプロジェクトを公開する（`NEXT_PUBLIC_BRAND=sunrise`） | 10分 |
| ⑦ | 最初のオーナーを登録する（GitHub のボタン。対象「サンライズ」） | 3分 |
| ⑧ | ログインして最初の設定と名簿の取り込み | 20分 |

②・③ は後回しにもできます（`docs/setup.md` の冒頭と同じ）。

---

## ① Supabase のプロジェクト（Pro）

`docs/setup.md` ① と同じ手順で、**もう1つ**プロジェクトを作ります。違うところ:

- Name: `sunrise-crm`
- 組織は NICOLY と同じでも、別でもかまいません（請求を分けるなら別の組織）
- **Authentication → URL Configuration**
  - Site URL: `https://sunrise-crm.vercel.app`
  - Redirect URLs: `https://sunrise-crm.vercel.app/auth/callback`
- **Authentication → Emails → Templates → Magic Link**
  - Subject: `サンライズ CRM ログイン用リンク`
  - Message body: リポジトリの `supabase/templates/magic_link_sunrise.html` の中身をコピーして貼り付け
- 控える値（Project ID・Project URL・Publishable key・Secret key・データベースのパスワード・アクセストークン）は同じです。**NICOLY の値と混ざらないように、メモの見出しに「サンライズ」と書いておいてください**

## ② Google ログインの準備（おすすめ）

`docs/setup.md` ② と同じです。Google Cloud の OAuth クライアントは NICOLY のものを使い回せます。**承認済みのリダイレクト URI** に、サンライズのプロジェクトのコールバック URL（Supabase の Google の設定画面に出ます）を**追加**してください。

## ③ メール送信の準備

`docs/setup.md` ③ と同じです。送信元のアドレスは、サンライズのもの（例: `noreply@（サンライズのドメイン）`）にすると、スタッフや管理者に分かりやすくなります。

## ④ GitHub（合言葉を Environment `sunrise` に登録）

NICOLY の合言葉はリポジトリの Secrets に入っています。サンライズの合言葉は、混ざらないように **Environment** に分けて入れます。

1. https://github.com/Beekon963/nicolyCRM → **Settings → Environments → New environment**
   - Name: `sunrise` → **Configure environment**
2. その画面の **Environment secrets → Add environment secret** を4回

| Name | Secret |
|---|---|
| `SUPABASE_PROJECT_REF` | サンライズのプロジェクトの英数字 |
| `SUPABASE_DB_PASSWORD` | サンライズのデータベースのパスワード |
| `SUPABASE_ACCESS_TOKEN` | アクセストークン（`sbp_` で始まる。サンライズのプロジェクトにだけ権限のあるもの） |
| `SUPABASE_SECRET_KEY` | サンライズの Secret key（`sb_secret_` で始まる） |

- 値は Supabase のコピーボタンでコピーして貼ってください（最後に改行が入ると失敗します）
- NICOLY の分（リポジトリの Secrets）はそのままで大丈夫です。GitHub のボタンで「どの会社の本番か」に **NICOLY** を選ぶと今までどおりリポジトリの Secrets、**サンライズ** を選ぶとこの Environment の Secrets が使われます
- 「NICOLY」を選んで実行すると、`nicoly` という名前の Environment が GitHub に自動で作られます。中は空のままで大丈夫です（空のときはリポジトリの Secrets が使われます）

## ⑤ データベースを作る（GitHub のボタン）

`docs/setup.md` ⑤ と同じですが、**「どの会社の本番か」で「サンライズ」を選びます**。

1. **Actions** → **本番のデータベースを更新** → **Run workflow**
   - Use workflow from: `main`
   - どの会社の本番か: **サンライズ**
   - 何をするか: **確認だけ（反映しない）** → 緑のチェックを確認
2. もう一度、どの会社の本番か: **サンライズ**、何をするか: **本番に反映する**

今後 NICOLY のデータベースを更新するときも、同じボタンで「NICOLY」を選ぶだけです（**会社ごとに1回ずつ**実行してください）。

## ⑥ Vercel（もう1つのプロジェクト）

`docs/setup.md` ⑥ と同じ手順で、**同じリポジトリから2つ目のプロジェクト**を作ります。

- Project Name: `sunrise-crm`（URL が `https://sunrise-crm.vercel.app` になります）
- **Environment Variables**

| 名前 | 値 | 種類 |
|---|---|---|
| `NEXT_PUBLIC_BRAND` | `sunrise` | Config |
| `NEXT_PUBLIC_SUPABASE_URL` | サンライズの Project URL | Config |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | サンライズの Publishable key | Config |
| `SUPABASE_SECRET_KEY` | サンライズの Secret key | Secret |
| `CRON_SECRET` | 長いランダムな文字列（`docs/setup.md` ⑨〜⑫ と同じ考え方。NICOLY とは別の値） | Secret |

- `NEXT_PUBLIC_BRAND` を入れ忘れると、画面が「NICOLY CRM」のまま公開されます。入れたあとは **Redeploy** してください（ビルドと実行の両方で使う値です。Vercel の環境変数は両方に渡ります）
- 公開後の URL が `https://sunrise-crm.vercel.app` でなかった場合は、① の URL をその URL に書き換えてください
- 独自ドメインを使う場合だけ、`NEXT_PUBLIC_SITE_URL` に `https://（独自ドメイン）` を入れて再デプロイしてください
- 定期実行（LINE の送信・シートの読み書き）は `vercel.json` のとおり、このプロジェクトでも自動で動きます。使わない機能は設定でオフのままで問題ありません

## ⑦ 最初のオーナーを登録する（GitHub のボタン）

`docs/setup.md` ⑦ と同じですが、**「どの会社の本番か」で「サンライズ」を選びます**。共同代表の2人のうち、まず1人をここで登録し、もう1人は ⑧ の「設定 → ユーザー」で招待します（どちらもオーナーにできます）。

## ⑧ ログインして最初の設定

1. `https://sunrise-crm.vercel.app` を開いてログイン（画面の名前が「サンライズ CRM」、差し色がピンクになっていることを確認）
2. **設定 → 締切・会社情報**: 会社名を `サンライズ株式会社` にする（支払明細書などの書類に出ます。最初は「サンライズ」が入っています）、稼働可能日の締切日、実績報告の期限
3. **設定 → ユーザー**: もう1人の代表を招待する（ログイン用のメールが届きます）
4. **設定 → 役割 / 獲得項目 / ランク（基準日当）/ エリア**: サンライズの決まりに合わせて直す（最初は NICOLY と同じ初期値が入っています）
5. **設定 → 文面テンプレート**: 打診・確定連絡・前日リマインド・提出依頼の文を、サンライズの言い方に直す
6. **設定 → お金の設定**: 消費税・源泉・支払日・遠方の上乗せ・freee の科目（税・源泉の扱いは税理士に確認）
7. **その他 → データ取り込み**: スタッフ名簿・取引先・会場の CSV を取り込む（`docs/manual_admin.md` 7）。いつもの管理用シートがあれば「シートを自動で読む」を設定（同 ②-4）
8. **会場**の色と「場所の短い名前」、**取引先**の「扱うキャリア」を入れる（稼働表のチップが読みやすくなります）
9. （任意）LINE 公式アカウント・AI・Google カレンダー・シートへの書き出しは、`docs/setup.md` ⑨〜⑫ と同じ手順。サンライズ用に別の公式アカウント・別の Anthropic のキーを用意してください（NICOLY と共用しない）

## NICOLY との違い（運用上の注意）

- **データは完全に別**です。NICOLY のスタッフ名簿・取引先・会場はサンライズに自動では入りません。必要なら CSV で取り込んでください
- **コードは同じ**なので、機能の追加は両方に入ります。データベースの更新（⑤）は会社ごとに1回ずつ実行が必要です。こちらから「DB の更新が要る」とお知らせしたときは、NICOLY とサンライズの両方で実行してください
- 月額の目安は `docs/setup.md` の「月額の目安」が**もう1組**かかります（Supabase Pro・Vercel Pro。Vercel は同じチームなら追加のプロジェクトは無料のことがあります。LINE 公式アカウントは通数が別）
