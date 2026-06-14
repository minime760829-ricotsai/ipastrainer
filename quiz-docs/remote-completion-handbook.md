# 遠端收尾手冊

## 目的

這份手冊是為了處理目前的真實停點：

- GitHub repo 已建立
- 本地專案已 commit
- remote 已綁定
- `git push` 卡在家中電腦的 GitHub 授權視窗

只要之後能碰到家中電腦畫面，就照這份手冊把最後收尾做完。

## 目前已完成

1. GitHub repo：
   - `https://github.com/minime760829-ricotsai/ipastrainer.git`
2. 本地 git repo 已初始化
3. 本地已完成 commit
4. GitHub Pages `docs/` 結構已完成
5. 本地已執行：

```powershell
git remote add origin https://github.com/minime760829-ricotsai/ipastrainer.git
```

## 目前唯一阻塞點

家中電腦跳出了：

- `Connect to GitHub`

這是 `git-credential-manager` 的授權視窗。  
沒有在那台電腦上完成授權，就無法 push。

## 未來收尾步驟

### 路線 A：看到家中電腦畫面後直接完成

1. 在家中電腦上完成 `Connect to GitHub` 授權
2. 回到專案資料夾：

```powershell
cd C:\Users\User\Documents\Codex
```

3. 執行：

```powershell
git push -u origin main
```

4. 成功後到 GitHub repo：
   - `Settings`
   - `Pages`
   - `Deploy from a branch`
   - Branch: `main`
   - Folder: `/docs`

5. 等待 Pages 建置完成
6. 驗證網址：

```text
https://minime760829-ricotsai.github.io/ipastrainer/
```

### 路線 B：若授權視窗消失

如果 `Connect to GitHub` 視窗已關掉，直接重新觸發：

```powershell
cd C:\Users\User\Documents\Codex
git push -u origin main
```

它通常會再次要求授權。

## 手機端要先準備什麼

1. 安裝並登入 `Tailscale`
2. 確認家中電腦在線
3. 確認是否有遠端控制工具：
   - Chrome Remote Desktop
   - AnyDesk
   - RustDesk
   - TeamViewer
   - Windows Remote Desktop

## 不建議的做法

不要走這些路：

1. 用手機 GitHub 網頁逐個上傳大量檔案
2. 手動重建資料夾結構
3. 同時維護本地版與手機上傳版

原因：

- 容易漏檔
- 難同步
- 後續維護成本高

## 成功標準

完成後應該同時滿足：

1. `git push` 成功
2. GitHub repo 有完整檔案
3. Pages 已開啟
4. 公開網址可從手機外網打開
5. `docs/index.html` 前台能正常載入
