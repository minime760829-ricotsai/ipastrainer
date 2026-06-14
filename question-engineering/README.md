# 題庫工程（Question Engineering）原型

這個模組把題庫拆成三層：

1. `knowledge-map.js`
   定義科目、章節、知識點。
2. `scenario-map.js`
   定義特定知識點可展開的產業與情境。
3. `question-templates.js`
   定義題型模板與認知層級。

再由 `question-engine.js` 將三層資料組合成可維護的題目目錄，並附上 metadata。

## 目前提供

- 兩科知識樹骨架
- 多個高價值主題的情境樹
- 6 種題型模板
- 初級 / 中級雙難度
- 題目 metadata
- 依 metadata 抽題
- 模擬考組卷
- 題量估算公式
- 範例題目輸出腳本

## 資料結構

每題輸出格式：

```json
{
  "id": "科目一__過擬合與欠擬合__過擬合__房地產__房價預測__case_judgment__初級",
  "subject": "科目一",
  "chapter": "過擬合與欠擬合",
  "topic": "過擬合",
  "domain": "房地產",
  "scenario": "房價預測",
  "difficulty": "初級",
  "question_type": "案例判斷",
  "cognitive_level": "理解",
  "stem": "某房地產單位以AI處理「房價預測」，訓練表現明顯高於實際上線表現。最可能涉及下列哪一個概念？",
  "options": [
    { "key": "A", "text": "模型過度記住訓練資料特徵，導致新資料表現下降", "isCorrect": true }
  ],
  "answer": "A"
}
```

## 執行方式

```powershell
node .\question-engineering\generate-sample.js
```

## 可直接使用的函式

- `buildCatalog()`
  產生完整題庫目錄。
- `filterCatalog(catalog, filters)`
  依 `subject`、`chapter`、`topic`、`difficulty` 等欄位篩選。
- `pickQuestions(catalog, count, filters)`
  抽出指定數量題目。
- `buildMockExam(catalog, config)`
  依條件快速組卷。

## 下一步建議

1. 把 `topicDefinitions` 從程式碼抽成 JSON 或資料表，交給命題人員維護。
2. 為每個 topic 建立 `must_know`, `common_mistakes`, `regulation_links` 欄位。
3. 在模板層加入 `single_choice`, `multi_choice`, `true_false`, `scenario_set` 類型。
4. 加入 `weakness tags` 與 `prerequisites`，支援自適應測驗。
5. 把輸出接到前端刷題介面或 API。
