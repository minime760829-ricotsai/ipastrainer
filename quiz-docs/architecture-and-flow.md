# 刷題系統邏輯架構圖、使用者流程說明書及流程圖

## 邏輯架構圖

```mermaid
flowchart LR
  A[Knowledge Map 知識樹] --> D[Question Engine]
  B[Scenario Map 情境樹] --> D
  C[Question Templates 命題模板] --> D
  D --> E[Question Catalog 題庫目錄]
  E --> F[Quiz UI 刷題介面]
  F --> G[Answer Submission 作答紀錄]
  G --> H[Local Storage 本地儲存]
  H --> I[History Analytics 歷史分析]
  I --> J[Weak Topic Ranking 弱點排行]
  I --> K[Strong Topic Ranking 強項排行]
  I --> L[Study Recommendations 學習建議]
  J --> F
  K --> F
  L --> F
```

## 使用者流程說明

1. 使用者開啟 `quiz.html`
2. 選擇練習模式與篩選條件
3. 系統依題庫引擎組出題目
4. 使用者作答並提交
5. 系統立即回饋答案、概念與記憶建議
6. 系統把作答紀錄寫入本地儲存
7. 系統重算弱點、強項與補強建議
8. 使用者查看歷史紀錄與能力地圖
9. 使用者可匯出或匯入進度

## 使用者流程圖

```mermaid
flowchart TD
  A[開啟系統] --> B[選擇模式與篩選條件]
  B --> C[開始刷題]
  C --> D[閱讀題目]
  D --> E[選擇答案]
  E --> F[送出答案]
  F --> G[立即回饋]
  G --> H{還有下一題?}
  H -- 是 --> D
  H -- 否 --> I[完成本輪練習]
  I --> J[寫入歷史紀錄]
  J --> K[重算弱點/強項/建議]
  K --> L[查看能力地圖與近期紀錄]
```

## 資料流說明

- 題庫資料來源：`quiz-data.js`
- 題目互動控制：`quiz-app.js`
- 視覺樣式與 RWD：`quiz-styles.css`
- 學習歷史保存：`localStorage`
- 備份交換格式：JSON
