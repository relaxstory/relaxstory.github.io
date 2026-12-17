# CLAUDE.md — 官網（relaxstory/relaxstory.github.io）

**接續工作請先讀 `relaxstory/booking` 的 `docs/session-handoff.md`（目前進度、待辦、與店主合作方式）。**

Re:LAX Story Lab（雷凱斯故事實驗室）劇本殺工作室官網。Astro 靜態網站，push 到 `main` 後由 GitHub Actions 部署到 https://relaxstory.github.io/ 。

## 兩個 repo 的關係

| | 官網（本 repo） | 預約系統 |
|---|---|---|
| repo | `relaxstory/relaxstory.github.io` | `relaxstory/booking` |
| 網址 | https://relaxstory.github.io/ | https://relaxstory.github.io/booking/ |
| 技術 | Astro 5、Node 22 | Vite + TypeScript；Apps Script 後端；Google Sheets |

- 根網址屬於官網，`/booking/` 屬於預約系統：**官網不可建立 `/booking/` 路徑的頁面**。
- 全站預約按鈕讀 `src/data/site.ts` 的 `bookingUrl`（目前 `'/booking/'`；預約系統暫停時可改回 `'/reservation/'`，該頁只有 IG 聯絡方式）。
- **劇本資料不在本 repo**：唯一主資料是預約系統 Google Sheet 的 `scripts` 分頁。建置時由 `src/lib/catalogLoader.ts` 讀取 `GET ?action=catalog`；讀不到時改用 `src/data/catalog.snapshot.json`（GitHub Actions 會顯示 warning）。劇本 id 即網址代號（例：`/scripts/chutao-lianticun/`）。
- 外觀兩邊一致；調整配色、字型、Logo 時一併考慮預約系統（其樣式在 `relaxstory/booking` 的 `frontend/src/style.css`）。

## 內容放哪裡（使用者會自己在 GitHub 網頁上編輯，保持這些檔案好讀）

| 內容 | 檔案 |
|---|---|
| 店名、標語、聯絡方式、預約連結、劇本頁說明、費用顯示開關（`showPrice`，目前 false；金額在試算表 `host_fee` 主持服務費、`presentation_fee` 劇本呈現費） | `src/data/site.ts` |
| 劇本 | **預約系統試算表 `scripts` 分頁**（改完按試算表選單「Re:LAX → 🔄 更新官網」，或等每日 04:13 自動更新）；網站欄位對應在 `src/lib/catalogLoader.ts` |
| 主持人 | `src/content/hosts/*.md`（`kaike` 凱克、`daidai` 玳玳、`zhizhi` 芝芝）；新增主持人時，預約系統 `backend/src/Config.js` 的 `HOSTS` 也要加（預約表單「指定主持人」用） |
| 劇本詳細頁的 GM／NPC 標籤 | 試算表 `scripts` 的 `hosts` 欄＝這本可當 GM 的人、`npc_hosts` 欄＝可當 NPC 的人（詳細頁的主持人職稱只顯示 `title` 中「｜」前的部分） |
| 主持人外部連結（另開視窗的按鈕，例：凱克行程表） | 該主持人 `.md` 的 `links:` 欄位（`- { label: 名稱, url: 網址 }`；加 `hidden: true` 先不顯示） |
| 主持人頭像 | `src/assets/hosts/<主持人代號>.(jpg|png|webp)`（自動裁圓、壓縮；沒有照片顯示名字第一個字） |
| 關於我們 | `src/content/about.md`（簡易符號標記，規則寫在檔案開頭；解析器 `src/lib/parseAbout.ts`） |
| 首頁工作室理念 | `src/pages/index.astro` |
| 劇本封面 | `src/assets/covers/<劇本 id>.(jpg|png|webp)`（說明見該資料夾的 README；沒有封面時顯示預設封面） |
| 角色簡介（詳細頁，最多 7 位） | **預約系統試算表 `characters` 分頁**（`script_id`、`order`、`name`、`description`，一列一個角色） |
| 角色圖 | `src/assets/characters/<劇本 id>/<order>.(jpg|png|webp)`（自動裁圓；沒有圖顯示名字第一個字；說明見該資料夾的 README） |
| Logo、favicon | `public/brand/`、`public/favicon.png` |

- 劇本內容由店主在試算表填寫；試算表沒有的資訊（價格、難度、介紹）不要自己編，先問使用者。
- `catalog.snapshot.json` 只是備援：試算表欄位有變動時，可在 relaxstory/booking 用後端測試環境重新產生（見該 repo 的 CLAUDE.md）。
- 試算表 `featured` 勾選 TRUE 的劇本顯示在首頁精選（最多 6 部）。
- 詳細頁的故事簡介、館長筆記（署名「— K」）、體驗建議指南（適合／經驗／閱讀量）、作者、特色也來自試算表；「可反串」是一般類型標籤，寫在試算表 `genres` 欄；欄位空白時該區塊自動隱藏。

## 不要動／注意

- 不要放入私人 Email 或電話：官方聯絡窗口只有 Instagram @kac_larpgm。repo 是公開的，修改紀錄也看得到。
- 不要新增 `/booking/` 路徑。
- 手機版面優先：改版面後檢查 390px 與 320px（iPhone SE）寬度，不可左右捲動。
- 中文換行：標語、引言、強調框用「依標點切段 + `display: inline-block`」避免把詞切開（見 `about.astro`、`hosts.astro` 的 `phrases()`）；不要只靠 `text-wrap: balance`，它會在詞中間斷行。
- 標題字型 Cormorant Garamond 預設是舊式數字，標題已設定 `font-variant-numeric: lining-nums`，新增標題樣式時保留。

## 驗證

```bash
npm ci
npm run build      # 應產生約 25 頁（依劇本數量）；雲端環境連不到 Apps Script，會出現「改用 snapshot」的 warning，屬正常
npm run preview    # http://localhost:4321/
```

修改後用 Playwright 在手機尺寸截圖檢查。雲端環境連不到 `github.io`，部署結果用 `gh run list -R relaxstory/relaxstory.github.io` 確認，畫面請使用者用手機確認。

## 協作規則

- 開始前 `git pull`，完成後立刻 commit + push（push 即部署）。
- 使用者介面與文件用繁體中文（台灣用語）；commit 訊息用英文。
