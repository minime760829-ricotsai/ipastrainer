const { flattenKnowledgeMap } = require("./knowledge-map");
const { buildScenarioEntries, defaultScenarioMap } = require("./scenario-map");
const { questionTemplates } = require("./question-templates");

const difficultyProfiles = {
  初級: {
    label: "初級",
    distractorStyle: "basic",
  },
  中級: {
    label: "中級",
    distractorStyle: "nuanced",
  },
};

const topicDefinitions = {
  過擬合: {
    correct: "模型過度記住訓練資料特徵，導致新資料表現下降",
    actions: "增加驗證機制並簡化模型複雜度",
    compareTopic: "欠擬合",
    comparison: "過擬合通常高訓練表現、低泛化能力；欠擬合則連訓練資料都學不好",
    risk: "模型在真實資料上失準，決策品質不穩定",
    firstStep: "先用驗證集或交叉驗證確認泛化落差",
  },
  欠擬合: {
    correct: "模型過於簡化，無法充分學到資料規律",
    actions: "增加可解釋特徵或提升模型表達能力",
    compareTopic: "過擬合",
    comparison: "欠擬合在訓練與測試資料都表現不佳；過擬合則主要在測試資料崩落",
    risk: "模型長期低準確，無法支撐實際業務判斷",
    firstStep: "先檢查特徵是否不足或模型是否過於簡單",
  },
  準確率: {
    correct: "所有預測中，判斷正確的比例",
    actions: "先確認類別是否平衡，再解讀整體準確率",
    compareTopic: "精確率與召回率",
    comparison: "準確率看整體答對比例；精確率與召回率聚焦正類判斷品質",
    risk: "在不平衡資料中高估模型效果",
    firstStep: "先確認資料分布與錯誤成本",
  },
  精確率與召回率: {
    correct: "精確率重視判為正的正確性，召回率重視抓出正類的完整性",
    actions: "依業務風險調整判定閾值",
    compareTopic: "準確率",
    comparison: "精確率與召回率適合高風險正類任務；準確率較適合類別均衡情境",
    risk: "誤判高風險個案或漏抓關鍵事件",
    firstStep: "先釐清誤報與漏報哪一種成本較高",
  },
  偏見與公平性: {
    correct: "模型對不同族群產生系統性不公平結果",
    actions: "檢查資料代表性並評估不同族群指標",
    compareTopic: "可解釋性",
    comparison: "偏見與公平性關注結果是否不公；可解釋性關注判斷能否被說明",
    risk: "造成歧視、法遵問題與品牌傷害",
    firstStep: "先辨識敏感屬性與可能受影響族群",
  },
  檢索增強生成: {
    correct: "先檢索外部知識，再由模型根據檢索結果生成回答",
    actions: "改善文件切塊與檢索品質",
    compareTopic: "微調",
    comparison: "RAG以外部知識即時補充；微調則改變模型參數與行為",
    risk: "引用錯誤文件，導致回答失真",
    firstStep: "先定義知識來源與檢索範圍",
  },
  工具呼叫: {
    correct: "讓模型依任務需求呼叫外部系統或函式完成動作",
    actions: "限制工具權限並加入執行確認機制",
    compareTopic: "多步驟規劃",
    comparison: "工具呼叫重點在執行外部動作；多步驟規劃重點在拆解任務流程",
    risk: "錯誤操作外部系統或觸發未授權動作",
    firstStep: "先界定可用工具、輸入格式與安全邊界",
  },
  個人資料定義: {
    correct: "可直接或間接識別特定自然人的資料",
    actions: "盤點資料欄位並刪除非必要個資",
    compareTopic: "資料最小化",
    comparison: "個人資料定義在辨識資料是否受管制；資料最小化在限制蒐集與使用範圍",
    risk: "違反法遵要求並提高外洩衝擊",
    firstStep: "先做資料盤點與用途分類",
  },
};

const genericWrongOptions = {
  basic: [
    "只要訓練分數高，就代表模型一定可以直接上線",
    "只要增加更多畫面設計，就能解決模型問題",
    "只要部署到雲端，模型風險自然會下降",
  ],
  nuanced: [
    "只看單一指標即可完整判斷模型是否適合所有情境",
    "只要資料量夠大，就不需要驗證機制或治理流程",
    "先忽略法遵與風險，再視上線後狀況補救即可",
  ],
};

function buildOptions(topic, templateId, difficulty) {
  const definition = topicDefinitions[topic] || {
    correct: `${topic}的正確描述`,
    actions: `${topic}的合理改善作法`,
    compareTopic: "相關概念",
    comparison: `${topic}與相關概念的差異`,
    risk: `忽略${topic}的業務風險`,
    firstStep: `先盤點${topic}需求與限制`,
  };

  let correctOption;

  switch (templateId) {
    case "concept_definition":
    case "case_judgment":
      correctOption = definition.correct;
      break;
    case "best_action":
      correctOption = definition.actions;
      break;
    case "difference_compare":
      correctOption = definition.comparison;
      break;
    case "risk_identification":
      correctOption = definition.risk;
      break;
    case "project_planning":
      correctOption = definition.firstStep;
      break;
    default:
      correctOption = definition.correct;
      break;
  }

  const wrongOptions = genericWrongOptions[difficultyProfiles[difficulty].distractorStyle];
  const allOptions = [correctOption, ...wrongOptions].slice(0, 4);

  return allOptions.map((text, index) => ({
    key: String.fromCharCode(65 + index),
    text,
    isCorrect: index === 0,
  }));
}

function buildQuestion(topicEntry, scenarioEntry, template, difficulty) {
  const definition = topicDefinitions[topicEntry.topic] || {};
  const context = {
    ...topicEntry,
    ...scenarioEntry,
    difficulty,
    compareTopic: definition.compareTopic || "相關概念",
    options: buildOptions(topicEntry.topic, template.id, difficulty).map(
      ({ key, text }) => `${key}. ${text}`,
    ),
  };

  const rendered = template.render(context);
  const options = buildOptions(topicEntry.topic, template.id, difficulty);
  const answer = options.find((option) => option.isCorrect);

  return {
    id: [
      topicEntry.subject,
      topicEntry.chapter,
      topicEntry.topic,
      scenarioEntry.domain,
      scenarioEntry.scenario,
      template.id,
      difficulty,
    ].join("__"),
    subject: topicEntry.subject,
    chapter: topicEntry.chapter,
    topic: topicEntry.topic,
    domain: scenarioEntry.domain,
    scenario: scenarioEntry.scenario,
    difficulty,
    question_type: template.questionType,
    cognitive_level: template.cognitiveLevel,
    stem: rendered.stem,
    options,
    answer: answer.key,
    answer_text: answer.text,
    explanation: answer.text,
  };
}

function buildCatalog({
  scenarioMap = defaultScenarioMap,
  topics = flattenKnowledgeMap(),
  difficulties = Object.keys(difficultyProfiles),
} = {}) {
  const catalog = [];

  for (const topicEntry of topics) {
    const scenarios = buildScenarioEntries(topicEntry.topic, scenarioMap);
    if (!scenarios.length) continue;

    for (const scenarioEntry of scenarios) {
      for (const template of questionTemplates) {
        for (const difficulty of difficulties) {
          catalog.push(buildQuestion(topicEntry, scenarioEntry, template, difficulty));
        }
      }
    }
  }

  return catalog;
}

function estimateQuestionVolume({
  topicCount,
  scenarioCount,
  templateCount,
  difficultyCount,
}) {
  return topicCount * scenarioCount * templateCount * difficultyCount;
}

function filterCatalog(
  catalog,
  {
    subject,
    chapter,
    topic,
    domain,
    scenario,
    difficulty,
    questionType,
    cognitiveLevel,
  } = {},
) {
  return catalog.filter((item) => {
    if (subject && item.subject !== subject) return false;
    if (chapter && item.chapter !== chapter) return false;
    if (topic && item.topic !== topic) return false;
    if (domain && item.domain !== domain) return false;
    if (scenario && item.scenario !== scenario) return false;
    if (difficulty && item.difficulty !== difficulty) return false;
    if (questionType && item.question_type !== questionType) return false;
    if (cognitiveLevel && item.cognitive_level !== cognitiveLevel) return false;
    return true;
  });
}

function pickQuestions(catalog, count, filters = {}) {
  const pool = filterCatalog(catalog, filters);
  return pool.slice(0, count);
}

function buildMockExam(catalog, config = {}) {
  const {
    title = "AI 應用規劃師模擬考",
    count = 20,
    filters = {},
  } = config;

  const questions = pickQuestions(catalog, count, filters);

  return {
    title,
    count: questions.length,
    filters,
    questions,
  };
}

module.exports = {
  buildCatalog,
  buildMockExam,
  buildQuestion,
  difficultyProfiles,
  estimateQuestionVolume,
  filterCatalog,
  pickQuestions,
  topicDefinitions,
};
