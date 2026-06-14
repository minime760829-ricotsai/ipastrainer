const { flattenKnowledgeMap } = require("./knowledge-map");
const { defaultScenarioMap } = require("./scenario-map");
const {
  buildCatalog,
  buildMockExam,
  estimateQuestionVolume,
} = require("./question-engine");

const topics = flattenKnowledgeMap();
const catalog = buildCatalog({
  scenarioMap: defaultScenarioMap,
  topics,
});

const scenarioCount = Object.values(defaultScenarioMap)
  .flatMap((industries) => Object.values(industries))
  .reduce((sum, scenarios) => sum + scenarios.length, 0);

const report = {
  knowledge_topics_in_map: topics.length,
  topics_with_scenarios: Object.keys(defaultScenarioMap).length,
  generated_questions: catalog.length,
  sample_volume_formula: estimateQuestionVolume({
    topicCount: 120,
    scenarioCount: 10,
    templateCount: 6,
    difficultyCount: 2,
  }),
  current_scenario_leaves: scenarioCount,
  mock_exam_preview: buildMockExam(catalog, {
    title: "過擬合主題測驗",
    count: 3,
    filters: {
      topic: "過擬合",
      difficulty: "初級",
    },
  }),
  samples: catalog.slice(0, 6),
};

process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
