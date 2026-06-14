# Codex Workspace

這個工作區目前包含兩個靜態前端原型：

1. `index.html`
   保險業務 AI CRM 原型
2. `quiz.html`
   AI 應用規劃師刷題系統

## 刷題系統

主要檔案：

- `quiz.html`
- `quiz-app.js`
- `quiz-data.js`
- `quiz-styles.css`
- `quiz-docs/`

本地啟動：

```powershell
node .\serve-crm.js
```

開啟：

```text
http://127.0.0.1:4175/quiz.html
```

## GitHub Pages 部署

這個專案已經準備好用 `docs/` 當作 GitHub Pages 發佈目錄。

部署後入口會是：

- `https://<你的帳號>.github.io/<repo 名稱>/`

部署檔案：

- `docs/index.html`
- `docs/quiz.html`
- `docs/quiz-app.js`
- `docs/quiz-data.js`
- `docs/quiz-styles.css`
- `docs/.nojekyll`
- `sync-pages-assets.ps1`

### 建議流程

1. 在 GitHub 建立新 repo
2. 在本地執行：

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <你的 GitHub repo URL>
git push -u origin main
```

3. 到 GitHub repo 設定：
   `Settings` -> `Pages` -> `Build and deployment`
4. Source 選：
   `Deploy from a branch`
5. Branch 選：
   `main`
6. Folder 選：
   `/docs`

若你後續修改了根目錄的刷題檔案，記得同步一次：

```powershell
powershell -ExecutionPolicy Bypass -File .\sync-pages-assets.ps1
```

## 補充

刷題系統交付文件在：

- `quiz-docs/README.md`
