import { buildCatalog, getKnowledgeTopics, getTopicDefinition } from "./quiz-data.js";

const storageKey = "ai-planner-quiz-progress-v1";
const storageVersion = 1;
const catalog = buildCatalog();
const knowledgeTopics = getKnowledgeTopics();

const state = {
  mode: "smart",
  catalog,
  history: [],
  session: null,
  selectedOption: "",
};

const els = {
  subjectFilter: document.getElementById("subjectFilter"),
  chapterFilter: document.getElementById("chapterFilter"),
  topicFilter: document.getElementById("topicFilter"),
  difficultyFilter: document.getElementById("difficultyFilter"),
  questionCountInput: document.getElementById("questionCountInput"),
  startPracticeBtn: document.getElementById("startPracticeBtn"),
  startExamBtn: document.getElementById("startExamBtn"),
  resetProgressBtn: document.getElementById("resetProgressBtn"),
  seedHistoryBtn: document.getElementById("seedHistoryBtn"),
  exportProgressBtn: document.getElementById("exportProgressBtn"),
  importProgressInput: document.getElementById("importProgressInput"),
  catalogCount: document.getElementById("catalogCount"),
  topicCount: document.getElementById("topicCount"),
  historyCount: document.getElementById("historyCount"),
  totalAnsweredMetric: document.getElementById("totalAnsweredMetric"),
  totalCorrectMetric: document.getElementById("totalCorrectMetric"),
  accuracyMetric: document.getElementById("accuracyMetric"),
  masteryMetric: document.getElementById("masteryMetric"),
  weakestMetric: document.getElementById("weakestMetric"),
  weakestMetricNote: document.getElementById("weakestMetricNote"),
  strongestMetric: document.getElementById("strongestMetric"),
  strongestMetricNote: document.getElementById("strongestMetricNote"),
  questionPanelTitle: document.getElementById("questionPanelTitle"),
  questionPanelMeta: document.getElementById("questionPanelMeta"),
  questionIndexBadge: document.getElementById("questionIndexBadge"),
  sessionModeBadge: document.getElementById("sessionModeBadge"),
  questionEmptyState: document.getElementById("questionEmptyState"),
  questionCard: document.getElementById("questionCard"),
  questionSubjectTag: document.getElementById("questionSubjectTag"),
  questionTopicTag: document.getElementById("questionTopicTag"),
  questionDifficultyTag: document.getElementById("questionDifficultyTag"),
  questionStem: document.getElementById("questionStem"),
  questionOptions: document.getElementById("questionOptions"),
  submitAnswerBtn: document.getElementById("submitAnswerBtn"),
  nextQuestionBtn: document.getElementById("nextQuestionBtn"),
  feedbackCard: document.getElementById("feedbackCard"),
  recommendationList: document.getElementById("recommendationList"),
  weakTopicList: document.getElementById("weakTopicList"),
  strongTopicList: document.getElementById("strongTopicList"),
  historyList: document.getElementById("historyList"),
  masteryBoard: document.getElementById("masteryBoard"),
  modeButtons: Array.from(document.querySelectorAll(".mode-button")),
};

function loadProgress() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    state.history = isValidHistoryPayload(parsed) ? parsed.history : [];
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function persistProgress() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      version: storageVersion,
      history: state.history,
    }),
  );
}

function isValidHistoryEntry(item) {
  return Boolean(
    item &&
      typeof item.questionId === "string" &&
      typeof item.subject === "string" &&
      typeof item.chapter === "string" &&
      typeof item.topic === "string" &&
      typeof item.difficulty === "string" &&
      typeof item.questionType === "string" &&
      typeof item.scenario === "string" &&
      typeof item.selectedKey === "string" &&
      typeof item.correctKey === "string" &&
      typeof item.isCorrect === "boolean" &&
      typeof item.answeredAt === "string",
  );
}

function isValidHistoryPayload(payload) {
  return Boolean(
    payload &&
      Array.isArray(payload.history) &&
      payload.history.every(isValidHistoryEntry),
  );
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function optionHtml(option, disabled, selectedKey) {
  const classes = ["option-button"];
  if (selectedKey === option.key) classes.push("selected");
  return `
    <button
      type="button"
      class="${classes.join(" ")}"
      data-option-key="${option.key}"
      ${disabled ? "disabled" : ""}
    >
      <span class="option-key">${option.key}</span>
      <span>${escapeHtml(option.text)}</span>
    </button>
  `;
}

function getTopicStats() {
  const stats = new Map();

  for (const item of state.history) {
    const key = item.topic;
    const current = stats.get(key) || {
      topic: item.topic,
      subject: item.subject,
      chapter: item.chapter,
      attempts: 0,
      correct: 0,
      lastSeenAt: item.answeredAt,
    };

    current.attempts += 1;
    current.correct += item.isCorrect ? 1 : 0;
    current.lastSeenAt = item.answeredAt;
    stats.set(key, current);
  }

  return Array.from(stats.values()).map((item) => ({
    ...item,
    accuracy: item.attempts ? item.correct / item.attempts : 0,
    wrong: item.attempts - item.correct,
  }));
}

function getWeakTopics(limit = 5) {
  return getTopicStats()
    .filter((item) => item.attempts >= 2)
    .sort((a, b) => {
      if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
      return b.attempts - a.attempts;
    })
    .slice(0, limit);
}

function getStrongTopics(limit = 5) {
  return getTopicStats()
    .filter((item) => item.attempts >= 3 && item.accuracy >= 0.7)
    .sort((a, b) => {
      if (a.accuracy !== b.accuracy) return b.accuracy - a.accuracy;
      return b.attempts - a.attempts;
    })
    .slice(0, limit);
}

function getAnalyticsSummary() {
  const totalAnswered = state.history.length;
  const totalCorrect = state.history.filter((item) => item.isCorrect).length;
  const accuracy = totalAnswered ? totalCorrect / totalAnswered : 0;
  const weakTopics = getWeakTopics();
  const strongTopics = getStrongTopics();
  return {
    totalAnswered,
    totalCorrect,
    accuracy,
    weakTopics,
    strongTopics,
  };
}

function getRecommendedTopics() {
  const weakTopics = getWeakTopics(3);
  if (weakTopics.length) {
    return weakTopics.map((item) => {
      const definition = getTopicDefinition(item.topic);
      return {
        title: `優先補強：${item.topic}`,
        body: `${item.chapter}正答率 ${formatPercent(item.accuracy)}。記憶建議：${definition.memoryTip}`,
      };
    });
  }

  const baseTopics = ["過擬合", "精確率與召回率", "檢索增強生成"];
  return baseTopics.map((topic) => ({
    title: `建議起手式：${topic}`,
    body: getTopicDefinition(topic).memoryTip,
  }));
}

function filterCatalog() {
  const subject = els.subjectFilter.value;
  const chapter = els.chapterFilter.value;
  const topic = els.topicFilter.value;
  const difficulty = els.difficultyFilter.value;

  return state.catalog.filter((item) => {
    if (subject !== "all" && item.subject !== subject) return false;
    if (chapter !== "all" && item.chapter !== chapter) return false;
    if (topic !== "all" && item.topic !== topic) return false;
    if (difficulty !== "all" && item.difficulty !== difficulty) return false;
    return true;
  });
}

function getWeakTopicPriorityMap() {
  const map = new Map();
  for (const item of getWeakTopics(10)) {
    map.set(item.topic, item.accuracy);
  }
  return map;
}

function selectQuestions(mode, count) {
  const pool = filterCatalog();
  if (!pool.length) return [];

  if (mode === "smart") {
    const priorityMap = getWeakTopicPriorityMap();
    return [...pool]
      .sort((a, b) => {
        const aPriority = priorityMap.has(a.topic) ? priorityMap.get(a.topic) : 2;
        const bPriority = priorityMap.has(b.topic) ? priorityMap.get(b.topic) : 2;
        if (aPriority !== bPriority) return aPriority - bPriority;
        return a.topic.localeCompare(b.topic, "zh-Hant");
      })
      .slice(0, count);
  }

  if (mode === "exam") {
    return [...pool]
      .sort((a, b) => {
        if (a.subject !== b.subject) return a.subject.localeCompare(b.subject, "zh-Hant");
        if (a.chapter !== b.chapter) return a.chapter.localeCompare(b.chapter, "zh-Hant");
        return a.topic.localeCompare(b.topic, "zh-Hant");
      })
      .slice(0, count);
  }

  return pool.slice(0, count);
}

function populateFilters() {
  const subjects = ["all", ...new Set(knowledgeTopics.map((item) => item.subject))];
  els.subjectFilter.innerHTML = subjects
    .map((item) => `<option value="${item}">${item === "all" ? "全部" : item}</option>`)
    .join("");
  syncChapterFilter();
  syncTopicFilter();
}

function syncChapterFilter() {
  const subject = els.subjectFilter.value;
  const chapters = [
    "all",
    ...new Set(
      knowledgeTopics
        .filter((item) => subject === "all" || item.subject === subject)
        .map((item) => item.chapter),
    ),
  ];
  const current = els.chapterFilter.value;
  els.chapterFilter.innerHTML = chapters
    .map((item) => `<option value="${item}">${item === "all" ? "全部" : item}</option>`)
    .join("");
  els.chapterFilter.value = chapters.includes(current) ? current : "all";
}

function syncTopicFilter() {
  const subject = els.subjectFilter.value;
  const chapter = els.chapterFilter.value;
  const topics = [
    "all",
    ...new Set(
      knowledgeTopics
        .filter((item) => {
          if (subject !== "all" && item.subject !== subject) return false;
          if (chapter !== "all" && item.chapter !== chapter) return false;
          return true;
        })
        .map((item) => item.topic),
    ),
  ];
  const current = els.topicFilter.value;
  els.topicFilter.innerHTML = topics
    .map((item) => `<option value="${item}">${item === "all" ? "全部" : item}</option>`)
    .join("");
  els.topicFilter.value = topics.includes(current) ? current : "all";
}

function startSession(mode) {
  const count = Number(els.questionCountInput.value) || 10;
  const questions = selectQuestions(mode, count);
  if (!questions.length) {
    alert("目前篩選條件下沒有可用題目，請調整科目、章節或難度。");
    return;
  }

  state.mode = mode;
  state.selectedOption = "";
  state.session = {
    mode,
    questions,
    currentIndex: 0,
    answers: [],
    startedAt: new Date().toISOString(),
    submitted: false,
  };
  render();
}

function currentQuestion() {
  if (!state.session) return null;
  return state.session.questions[state.session.currentIndex] || null;
}

function recordAnswer(question, selectedKey) {
  const isCorrect = selectedKey === question.answer;
  const entry = {
    questionId: question.id,
    subject: question.subject,
    chapter: question.chapter,
    topic: question.topic,
    difficulty: question.difficulty,
    questionType: question.questionType,
    scenario: question.scenario,
    selectedKey,
    correctKey: question.answer,
    isCorrect,
    answeredAt: new Date().toISOString(),
  };
  state.history.unshift(entry);
  persistProgress();
  return entry;
}

function submitAnswer() {
  const question = currentQuestion();
  if (!question || !state.selectedOption || state.session.submitted) return;

  const entry = recordAnswer(question, state.selectedOption);
  state.session.answers.push(entry);
  state.session.submitted = true;
  render();
}

function nextQuestion() {
  if (!state.session) return;

  if (state.session.currentIndex >= state.session.questions.length - 1) {
    const correctCount = state.session.answers.filter((item) => item.isCorrect).length;
    const total = state.session.answers.length;
    const accuracy = total ? Math.round((correctCount / total) * 100) : 0;
    alert(`本次作答完成。共 ${total} 題，答對 ${correctCount} 題，正答率 ${accuracy}%。`);
    state.session = null;
    state.selectedOption = "";
    render();
    return;
  }

  state.session.currentIndex += 1;
  state.session.submitted = false;
  state.selectedOption = "";
  render();
}

function renderMetrics() {
  const summary = getAnalyticsSummary();
  els.catalogCount.textContent = state.catalog.length.toLocaleString("zh-TW");
  els.topicCount.textContent = new Set(state.catalog.map((item) => item.topic)).size.toLocaleString("zh-TW");
  els.historyCount.textContent = state.history.length.toLocaleString("zh-TW");
  els.totalAnsweredMetric.textContent = summary.totalAnswered.toLocaleString("zh-TW");
  els.totalCorrectMetric.textContent = `正確 ${summary.totalCorrect.toLocaleString("zh-TW")} 題`;
  els.accuracyMetric.textContent = formatPercent(summary.accuracy);
  els.masteryMetric.textContent =
    summary.totalAnswered >= 20
      ? "已形成初步能力輪廓"
      : summary.totalAnswered > 0
        ? "持續累積作答資料中"
        : "尚未建立學習輪廓";

  const weakest = summary.weakTopics[0];
  const strongest = summary.strongTopics[0];
  els.weakestMetric.textContent = weakest ? weakest.topic : "尚無資料";
  els.weakestMetricNote.textContent = weakest
    ? `${weakest.chapter}，正答率 ${formatPercent(weakest.accuracy)}`
    : "先完成至少 5 題";
  els.strongestMetric.textContent = strongest ? strongest.topic : "尚無資料";
  els.strongestMetricNote.textContent = strongest
    ? `${strongest.chapter}，正答率 ${formatPercent(strongest.accuracy)}`
    : "先累積穩定正答率";
}

function renderRecommendations() {
  const recommendations = getRecommendedTopics();
  els.recommendationList.innerHTML = recommendations
    .map((item) => `<li><strong>${escapeHtml(item.title)}</strong><br />${escapeHtml(item.body)}</li>`)
    .join("");

  const weakTopics = getWeakTopics(5);
  els.weakTopicList.innerHTML = weakTopics.length
    ? weakTopics
        .map((item) => {
          const tip = getTopicDefinition(item.topic).memoryTip;
          return `
            <div class="topic-card weak">
              <strong>${escapeHtml(item.topic)}</strong>
              <span>${escapeHtml(item.chapter)} · 正答率 ${formatPercent(item.accuracy)}</span>
              <p>${escapeHtml(tip)}</p>
            </div>
          `;
        })
        .join("")
    : `<div class="topic-placeholder">先開始作答，系統才會建立你的弱點排名。</div>`;

  const strongTopics = getStrongTopics(5);
  els.strongTopicList.innerHTML = strongTopics.length
    ? strongTopics
        .map((item) => `
          <div class="topic-card strong">
            <strong>${escapeHtml(item.topic)}</strong>
            <span>${escapeHtml(item.chapter)} · 正答率 ${formatPercent(item.accuracy)}</span>
            <p>建議保持每週複習一次，避免熟悉度下降。</p>
          </div>
        `)
        .join("")
    : `<div class="topic-placeholder">尚未累積足夠資料，先完成幾輪主題練習。</div>`;
}

function renderHistory() {
  const items = state.history.slice(0, 12);
  els.historyList.innerHTML = items.length
    ? items
        .map((item) => `
          <div class="history-item ${item.isCorrect ? "correct" : "wrong"}">
            <div>
              <strong>${escapeHtml(item.topic)}</strong>
              <span>${escapeHtml(item.subject)} · ${escapeHtml(item.scenario)} · ${escapeHtml(item.difficulty)}</span>
            </div>
            <div class="history-score">${item.isCorrect ? "答對" : `答錯 · 你選 ${escapeHtml(item.selectedKey)}`}</div>
          </div>
        `)
        .join("")
    : `<div class="topic-placeholder">尚無作答紀錄。</div>`;
}

function renderMasteryBoard() {
  const stats = getTopicStats().sort((a, b) => {
    if (b.attempts !== a.attempts) return b.attempts - a.attempts;
    return a.accuracy - b.accuracy;
  });
  els.masteryBoard.innerHTML = stats.length
    ? stats
        .map((item) => `
          <div class="mastery-row">
            <div>
              <strong>${escapeHtml(item.topic)}</strong>
              <span>${escapeHtml(item.chapter)} · ${item.attempts} 題</span>
            </div>
            <div class="mastery-score ${item.accuracy >= 0.75 ? "good" : item.accuracy >= 0.5 ? "mid" : "bad"}">
              ${formatPercent(item.accuracy)}
            </div>
          </div>
        `)
        .join("")
    : `<div class="topic-placeholder">題目做完後，這裡會形成你的能力地圖。</div>`;
}

function renderQuestionPanel() {
  const question = currentQuestion();
  const hasSession = Boolean(question);

  els.sessionModeBadge.textContent =
    state.mode === "smart" ? "智能加強" : state.mode === "exam" ? "模擬考" : "主題刷題";

  if (!hasSession) {
    els.questionEmptyState.classList.remove("hidden");
    els.questionCard.classList.add("hidden");
    els.questionPanelTitle.textContent = "題目區";
    els.questionPanelMeta.textContent = "尚未開始作答";
    els.questionIndexBadge.textContent = "0 / 0";
    return;
  }

  els.questionEmptyState.classList.add("hidden");
  els.questionCard.classList.remove("hidden");

  const index = state.session.currentIndex + 1;
  const total = state.session.questions.length;
  els.questionPanelTitle.textContent = `${question.questionType} · ${question.topic}`;
  els.questionPanelMeta.textContent = `${question.subject} / ${question.chapter} / ${question.domain} / ${question.scenario}`;
  els.questionIndexBadge.textContent = `${index} / ${total}`;

  els.questionSubjectTag.textContent = question.subject;
  els.questionTopicTag.textContent = question.topic;
  els.questionDifficultyTag.textContent = question.difficulty;
  els.questionStem.textContent = question.stem;

  els.questionOptions.innerHTML = question.options
    .map((option) => optionHtml(option, state.session.submitted, state.selectedOption))
    .join("");

  const disabledSubmit = !state.selectedOption || state.session.submitted;
  els.submitAnswerBtn.disabled = disabledSubmit;
  els.nextQuestionBtn.disabled = !state.session.submitted;

  if (!state.session.submitted) {
    els.feedbackCard.classList.add("hidden");
    els.feedbackCard.innerHTML = "";
    return;
  }

  const latestAnswer = state.session.answers[state.session.answers.length - 1];
  const isCorrect = latestAnswer?.isCorrect;
  const definition = getTopicDefinition(question.topic);

  els.feedbackCard.className = `feedback-card ${isCorrect ? "correct" : "wrong"}`;
  els.feedbackCard.innerHTML = `
    <strong>${isCorrect ? "答對了" : "這題答錯了"}</strong>
    <p>正確答案：${escapeHtml(question.answer)}. ${escapeHtml(question.answerText)}</p>
    <p>概念說明：${escapeHtml(question.explanation)}</p>
    <p>記憶建議：${escapeHtml(definition.memoryTip)}</p>
  `;
  els.feedbackCard.classList.remove("hidden");
}

function render() {
  renderMetrics();
  renderRecommendations();
  renderHistory();
  renderMasteryBoard();
  renderQuestionPanel();
}

function seedHistory() {
  const samples = [
    { topic: "過擬合", isCorrect: false, difficulty: "初級", scenario: "房價預測" },
    { topic: "過擬合", isCorrect: false, difficulty: "中級", scenario: "癌症預測" },
    { topic: "精確率與召回率", isCorrect: false, difficulty: "初級", scenario: "詐欺偵測" },
    { topic: "檢索增強生成", isCorrect: true, difficulty: "初級", scenario: "SOP 查詢" },
    { topic: "工具呼叫", isCorrect: true, difficulty: "中級", scenario: "查訂單" },
    { topic: "個人資料定義", isCorrect: false, difficulty: "初級", scenario: "KYC 資料" },
    { topic: "準確率", isCorrect: true, difficulty: "初級", scenario: "疾病分類" },
    { topic: "過擬合", isCorrect: true, difficulty: "初級", scenario: "商品推薦" },
  ];

  state.history = samples.map((item, index) => {
    const question = state.catalog.find(
      (candidate) =>
        candidate.topic === item.topic &&
        candidate.difficulty === item.difficulty &&
        candidate.scenario === item.scenario,
    );
    return {
      questionId: question?.id || `seed-${index}`,
      subject: question?.subject || "科目一",
      chapter: question?.chapter || "未分類",
      topic: item.topic,
      difficulty: item.difficulty,
      questionType: question?.questionType || "概念題",
      scenario: item.scenario,
      selectedKey: item.isCorrect ? "A" : "B",
      correctKey: "A",
      isCorrect: item.isCorrect,
      answeredAt: new Date(Date.now() - index * 60000).toISOString(),
    };
  });
  persistProgress();
  render();
}

function exportProgress() {
  const payload = {
    version: storageVersion,
    exportedAt: new Date().toISOString(),
    history: state.history,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "ai-quiz-progress.json";
  anchor.click();
  URL.revokeObjectURL(url);
}

function importProgress(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!isValidHistoryPayload(parsed)) {
        throw new Error("invalid history payload");
      }
      state.history = parsed.history;
      persistProgress();
      render();
      alert("匯入完成。");
    } catch {
      alert("匯入失敗，檔案格式不正確。");
    }
  };
  reader.readAsText(file);
}

function resetProgress() {
  const confirmed = confirm("確定要清空所有學習紀錄嗎？此動作無法復原。");
  if (!confirmed) return;
  state.history = [];
  state.session = null;
  state.selectedOption = "";
  persistProgress();
  render();
}

function bindEvents() {
  els.subjectFilter.addEventListener("change", () => {
    syncChapterFilter();
    syncTopicFilter();
  });
  els.chapterFilter.addEventListener("change", syncTopicFilter);
  els.startPracticeBtn.addEventListener("click", () => startSession(state.mode));
  els.startExamBtn.addEventListener("click", () => startSession("exam"));
  els.resetProgressBtn.addEventListener("click", resetProgress);
  els.seedHistoryBtn.addEventListener("click", seedHistory);
  els.exportProgressBtn.addEventListener("click", exportProgress);
  els.importProgressInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) importProgress(file);
    event.target.value = "";
  });
  els.submitAnswerBtn.addEventListener("click", submitAnswer);
  els.nextQuestionBtn.addEventListener("click", nextQuestion);

  els.questionOptions.addEventListener("click", (event) => {
    const button = event.target.closest("[data-option-key]");
    if (!button || state.session?.submitted) return;
    state.selectedOption = button.getAttribute("data-option-key") || "";
    renderQuestionPanel();
  });

  els.modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const mode = button.getAttribute("data-mode") || "smart";
      state.mode = mode;
      els.modeButtons.forEach((item) => item.classList.toggle("active", item === button));
      renderQuestionPanel();
    });
  });
}

function init() {
  populateFilters();
  loadProgress();
  bindEvents();
  render();
}

init();
