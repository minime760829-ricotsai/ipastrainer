const questionTemplates = [
  {
    id: "concept_definition",
    questionType: "概念題",
    cognitiveLevel: "理解",
    render(context) {
      return {
        stem: `以下何者最符合${context.topic}的描述？`,
        options: context.options,
      };
    },
  },
  {
    id: "case_judgment",
    questionType: "案例判斷",
    cognitiveLevel: "理解",
    render(context) {
      return {
        stem: `某${context.domain}單位以AI處理「${context.scenario}」，訓練表現明顯高於實際上線表現。最可能涉及下列哪一個概念？`,
        options: context.options,
      };
    },
  },
  {
    id: "best_action",
    questionType: "最佳作法",
    cognitiveLevel: "應用",
    render(context) {
      return {
        stem: `若某${context.scenario}模型出現${context.topic}，下列何者最適合作法？`,
        options: context.options,
      };
    },
  },
  {
    id: "difference_compare",
    questionType: "差異比較",
    cognitiveLevel: "分析",
    render(context) {
      return {
        stem: `${context.topic}與${context.compareTopic}的主要差異為何？`,
        options: context.options,
      };
    },
  },
  {
    id: "risk_identification",
    questionType: "風險辨識",
    cognitiveLevel: "分析",
    render(context) {
      return {
        stem: `某企業在${context.domain}情境中導入AI處理「${context.scenario}」。若忽略${context.topic}，最可能造成什麼風險？`,
        options: context.options,
      };
    },
  },
  {
    id: "project_planning",
    questionType: "專案規劃",
    cognitiveLevel: "應用",
    render(context) {
      return {
        stem: `規劃一個以「${context.scenario}」為目標的AI專案時，若要控制${context.topic}風險，第一個較合理的步驟是什麼？`,
        options: context.options,
      };
    },
  },
];

module.exports = {
  questionTemplates,
};
