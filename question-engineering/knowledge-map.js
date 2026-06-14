const knowledgeMap = [
  {
    subject: "科目一",
    chapters: [
      {
        chapter: "AI基礎",
        topics: [
          "AI定義與類型",
          "監督式學習",
          "非監督式學習",
          "強化學習",
        ],
      },
      {
        chapter: "資料科學",
        topics: [
          "資料蒐集",
          "資料清理",
          "資料標註",
        ],
      },
      {
        chapter: "機器學習",
        topics: [
          "訓練集與測試集",
          "分類與回歸",
          "偏差與變異",
        ],
      },
      {
        chapter: "深度學習",
        topics: [
          "神經網路",
          "卷積神經網路",
          "遞迴神經網路",
        ],
      },
      {
        chapter: "模型評估",
        topics: [
          "準確率",
          "精確率與召回率",
          "混淆矩陣",
        ],
      },
      {
        chapter: "過擬合與欠擬合",
        topics: [
          "過擬合",
          "欠擬合",
          "交叉驗證",
          "正則化",
        ],
      },
      {
        chapter: "特徵工程",
        topics: [
          "特徵選擇",
          "特徵縮放",
          "類別編碼",
        ],
      },
      {
        chapter: "AI倫理",
        topics: [
          "偏見與公平性",
          "可解釋性",
          "透明性",
        ],
      },
      {
        chapter: "AI應用",
        topics: [
          "醫療AI",
          "金融AI",
          "零售AI",
        ],
      },
    ],
  },
  {
    subject: "科目二",
    chapters: [
      {
        chapter: "生成式AI概論",
        topics: [
          "生成式AI定義",
          "生成式AI應用場景",
          "生成式AI限制",
        ],
      },
      {
        chapter: "LLM",
        topics: [
          "Token",
          "上下文視窗",
          "幻覺",
        ],
      },
      {
        chapter: "Prompt Engineering",
        topics: [
          "角色設定",
          "Few-shot prompting",
          "Chain-of-thought",
        ],
      },
      {
        chapter: "ChatGPT",
        topics: [
          "ChatGPT能力邊界",
          "ChatGPT工作流程",
          "ChatGPT風險",
        ],
      },
      {
        chapter: "RAG",
        topics: [
          "檢索增強生成",
          "文件切塊",
          "重排序",
        ],
      },
      {
        chapter: "Agent",
        topics: [
          "工具呼叫",
          "多步驟規劃",
          "代理風險",
        ],
      },
      {
        chapter: "向量資料庫",
        topics: [
          "Embedding",
          "相似度搜尋",
          "索引更新",
        ],
      },
      {
        chapter: "AI專案規劃",
        topics: [
          "需求盤點",
          "KPI設計",
          "PoC規劃",
        ],
      },
      {
        chapter: "AI治理",
        topics: [
          "模型監控",
          "權限控管",
          "稽核留痕",
        ],
      },
      {
        chapter: "著作權",
        topics: [
          "訓練資料來源",
          "輸出內容侵權",
          "授權條款",
        ],
      },
      {
        chapter: "個資法",
        topics: [
          "個人資料定義",
          "蒐集目的",
          "資料最小化",
        ],
      },
      {
        chapter: "AI風險管理",
        topics: [
          "模型漂移",
          "錯誤回應應變",
          "高風險應用管控",
        ],
      },
    ],
  },
];

function flattenKnowledgeMap() {
  return knowledgeMap.flatMap(({ subject, chapters }) =>
    chapters.flatMap(({ chapter, topics }) =>
      topics.map((topic) => ({
        subject,
        chapter,
        topic,
      })),
    ),
  );
}

module.exports = {
  knowledgeMap,
  flattenKnowledgeMap,
};
