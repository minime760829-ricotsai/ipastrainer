# GitHub 上雲教學

## 目的

這份文件專門記錄「把刷題系統部署到 GitHub Pages」的完整教學流程。

範圍包含：

1. GitHub 帳號登入
2. 建立 repository
3. 綁定本地 git remote
4. push 程式碼
5. 開啟 GitHub Pages
6. 驗證前台是否可從外網打開
7. 後續維護與同步 `docs/` 部署目錄

## 教學結構

### 單元 1：理解 GitHub Pages 發佈模型

- `repo` 是單一專案名稱，不是整個工作站名稱
- GitHub Pages 網址通常是：
  `https://<github-username>.github.io/<repo-name>/`
- 這只影響這個專案，不會影響你之後其他 repo

### 單元 2：命名策略

使用者在命名上有兩個常見考量：

1. 不希望網址太長
2. 不希望 repo 名稱綁死未來所有工作站

本次教學已說明：

- `repo` 只影響單一專案
- 可以用短名稱，例如：
  - `ipastrainer`
  - `ipa-strainer`

### 單元 3：手機端建立 GitHub repo

在手機 Chrome 或 GitHub App 中操作：

1. 登入 GitHub
2. 右上角 `+`
3. 選 `New repository`
4. 填入 repo 名稱
5. 設為 `Public`
6. 不勾：
   - `Add a README`
   - `Add .gitignore`
   - `Choose a license`
7. 按 `Create repository`

### 單元 4：本地端準備

本專案目前已完成：

1. `git init -b main`
2. 設定本地 git identity
3. 完成初始 commit
4. 建立 GitHub Pages 所需 `docs/` 結構
5. 建立同步腳本 `sync-pages-assets.ps1`

### 單元 5：後續待完成步驟

一旦使用者提供 GitHub repo URL，後續流程是：

1. `git remote add origin <repo-url>`
2. `git push -u origin main`
3. GitHub `Settings` -> `Pages`
4. `Deploy from a branch`
5. Branch: `main`
6. Folder: `/docs`
7. 驗證公開網址

### 單元 6：本地 git 授權與遠端收尾

真實世界裡，常見情況是：

1. 手機端 GitHub 網頁已登入
2. GitHub repo 已建立
3. 但本地 `git push` 仍然需要另一台電腦上的授權視窗確認

這代表：

- GitHub 網頁登入
- 本地 git 認證

不是同一件事。

若使用者短期內不在家中電腦前，最佳解法是：

1. 先完成 repo 建立與本地準備
2. 等能遠端控制到家中電腦畫面時
3. 完成 credential manager 授權
4. 再做 push 與 Pages 啟用

對應收尾手冊：

- [remote-completion-handbook.md](C:/Users/User/Documents/Codex/quiz-docs/remote-completion-handbook.md:1)

## 教學與對話紀錄對應

本教學對應的逐回合紀錄請看：

- [github-cloud-session-log.md](C:/Users/User/Documents/Codex/quiz-docs/github-cloud-session-log.md:1)
- [remote-completion-handbook.md](C:/Users/User/Documents/Codex/quiz-docs/remote-completion-handbook.md:1)

## 補充

若根目錄刷題檔案有更新，部署前先同步：

```powershell
powershell -ExecutionPolicy Bypass -File .\sync-pages-assets.ps1
```
