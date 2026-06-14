# GitHub Pages 上雲說明

這個專案已經整理成可直接部署到 GitHub Pages 的靜態網站。

## 部署方式

### 1. 初始化本地 git

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
```

### 2. 建立 GitHub repo 後綁定遠端

```powershell
git remote add origin <你的 GitHub repo URL>
git push -u origin main
```

### 3. 開啟 GitHub Pages

到你的 GitHub repo：

1. `Settings`
2. `Pages`
3. `Build and deployment`
4. `Source` 選 `Deploy from a branch`
5. `Branch` 選 `main`
6. `Folder` 選 `/docs`

## 發佈入口

部署完成後，網址通常會是：

```text
https://<github-username>.github.io/<repo-name>/
```

## 實際載入的是哪個頁面

GitHub Pages 入口檔是：

- `docs/index.html`

它會導向：

- `quiz.html`

目前也有同步腳本可用：

```powershell
powershell -ExecutionPolicy Bypass -File .\sync-pages-assets.ps1
```

用途：

- 把根目錄的刷題系統檔案同步到 `docs/`
- 讓 GitHub Pages 發佈版本保持最新

## 建議下一步

如果你接下來要正式公開，我建議再補：

1. 自訂網域
2. Open Graph 分享圖
3. Google Analytics 或 Plausible
4. 更正式的首頁說明頁
