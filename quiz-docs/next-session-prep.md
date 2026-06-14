# 下次對話的準備

## 建議直接接著做的四件事

1. 把 `quiz-data.js` 的 `topicDefinitions` 抽成可維護 JSON
2. 新增真正的模擬考成績單頁面
3. 加入錯題本與收藏題
4. 補一個管理者後台，用來批次新增知識點與情境

## GitHub 上雲目前停點

目前不是卡在 repo 建立，而是卡在：

- 家中電腦的 `Connect to GitHub` 授權視窗

所以如果下次要先收尾上雲，優先順序是：

1. 取得家中電腦畫面
2. 完成 GitHub 授權
3. 執行 `git push -u origin main`
4. 開啟 Pages
5. 驗證公開網址

對應手冊：

- [remote-completion-handbook.md](C:/Users/User/Documents/Codex/quiz-docs/remote-completion-handbook.md:1)

## 下次開場可以直接說

1. 「請把這個刷題系統改成有錯題本和收藏題」
2. 「請把題庫資料改成 JSON 檔與匯入工具」
3. 「請幫我做管理者後台，能新增知識點、情境、題型」
4. 「請把這套系統包成可部署網站」

## 下次我需要的上下文

- 目前入口頁是 `quiz.html`
- GitHub Pages 部署入口是 `docs/index.html`
- 題庫邏輯在 `quiz-data.js`
- 互動與分析邏輯在 `quiz-app.js`
- 同步部署檔請先跑 `sync-pages-assets.ps1`
- 文件在 `quiz-docs/`
- GitHub remote 已綁到 `https://github.com/minime760829-ricotsai/ipastrainer.git`
- 本地 push 曾觸發 `git-credential-manager` 的 `Connect to GitHub` 視窗
