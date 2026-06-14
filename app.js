const storageKey = "insurance-crm-v1";
const aiSettingsKey = "insurance-crm-ai-settings-v1";

const customerStages = [
  { value: "lead", label: "潛在" },
  { value: "meeting", label: "已約訪" },
  { value: "proposal", label: "提案中" },
  { value: "won", label: "成交" },
  { value: "dormant", label: "暫緩" },
];

const defaultCustomerStage = customerStages[0].value;

const state = {
  customers: [],
  selectedId: null,
  analysis: null,
  editingId: null,
  customerFilter: "all",
  aiSettings: {
    mode: "local",
    endpoint: "https://api.openai.com/v1/chat/completions",
    model: "gpt-4.1-mini",
    apiKey: "",
  },
};

const els = {
  customerList: document.getElementById("customerList"),
  customerSearch: document.getElementById("customerSearch"),
  emptyState: document.getElementById("emptyState"),
  customerPanel: document.getElementById("customerPanel"),
  customerName: document.getElementById("customerName"),
  customerMeta: document.getElementById("customerMeta"),
  detailPhone: document.getElementById("detailPhone"),
  detailLine: document.getElementById("detailLine"),
  detailSource: document.getElementById("detailSource"),
  detailTags: document.getElementById("detailTags"),
  detailNotes: document.getElementById("detailNotes"),
  suggestionList: document.getElementById("suggestionList"),
  progressBar: document.getElementById("progressBar"),
  progressLabel: document.getElementById("progressLabel"),
  progressVisits: document.getElementById("progressVisits"),
  progressPending: document.getElementById("progressPending"),
  briefCard: document.getElementById("briefCard"),
  taskList: document.getElementById("taskList"),
  visitHistory: document.getElementById("visitHistory"),
  timelineList: document.getElementById("timelineList"),
  analysisEmpty: document.getElementById("analysisEmpty"),
  analysisPanel: document.getElementById("analysisPanel"),
  summaryList: document.getElementById("summaryList"),
  concernList: document.getElementById("concernList"),
  promiseList: document.getElementById("promiseList"),
  todoList: document.getElementById("todoList"),
  todayTodo: document.getElementById("todayTodo"),
  reminderList: document.getElementById("reminderList"),
  statCustomers: document.getElementById("statCustomers"),
  statVisits: document.getElementById("statVisits"),
  statTodos: document.getElementById("statTodos"),
  statPipeline: document.getElementById("statPipeline"),
  refreshTasksBtn: document.getElementById("refreshTasksBtn"),
  saveAiSettingsBtn: document.getElementById("saveAiSettingsBtn"),
  aiModeSelect: document.getElementById("aiModeSelect"),
  aiEndpointInput: document.getElementById("aiEndpointInput"),
  aiModelInput: document.getElementById("aiModelInput"),
  aiApiKeyInput: document.getElementById("aiApiKeyInput"),
  generateAiBtn: document.getElementById("generateAiBtn"),
  copySummaryBtn: document.getElementById("copySummaryBtn"),
  copyBriefBtn: document.getElementById("copyBriefBtn"),
  addCustomerBtn: document.getElementById("addCustomerBtn"),
  editCustomerBtn: document.getElementById("editCustomerBtn"),
  deleteCustomerBtn: document.getElementById("deleteCustomerBtn"),
  seedBtn: document.getElementById("seedBtn"),
  exportBtn: document.getElementById("exportBtn"),
  importInput: document.getElementById("importInput"),
  addVisitBtn: document.getElementById("addVisitBtn"),
  visitForm: document.getElementById("visitForm"),
  visitDate: document.getElementById("visitDate"),
  visitLocation: document.getElementById("visitLocation"),
  visitTranscript: document.getElementById("visitTranscript"),
  visitMemo: document.getElementById("visitMemo"),
  clearVisitBtn: document.getElementById("clearVisitBtn"),
  calcResetBtn: document.getElementById("calcResetBtn"),
  calculatorForm: document.getElementById("calculatorForm"),
  calcAnnual: document.getElementById("calcAnnual"),
  calcYears: document.getElementById("calcYears"),
  calcRate: document.getElementById("calcRate"),
  calcLumpSum: document.getElementById("calcLumpSum"),
  calcMode: document.getElementById("calcMode"),
  calcReinvestRatio: document.getElementById("calcReinvestRatio"),
  calcTotalInput: document.getElementById("calcTotalInput"),
  calcFinalValue: document.getElementById("calcFinalValue"),
  calcTotalGain: document.getElementById("calcTotalGain"),
  calcAnnualCashflow: document.getElementById("calcAnnualCashflow"),
  calcModeNote: document.getElementById("calcModeNote"),
  planAValue: document.getElementById("planAValue"),
  planBValue: document.getElementById("planBValue"),
  planCValue: document.getElementById("planCValue"),
  customerDialog: document.getElementById("customerDialog"),
  customerDialogTitle: document.getElementById("customerDialogTitle"),
  customerForm: document.getElementById("customerForm"),
  customerNameInput: document.getElementById("customerNameInput"),
  customerPhoneInput: document.getElementById("customerPhoneInput"),
  customerLineInput: document.getElementById("customerLineInput"),
  customerSourceInput: document.getElementById("customerSourceInput"),
  customerStageInput: document.getElementById("customerStageInput"),
  customerTagsInput: document.getElementById("customerTagsInput"),
  customerNotesInput: document.getElementById("customerNotesInput"),
};

const seedCustomers = [
  {
    id: crypto.randomUUID(),
    name: "陳小姐",
    phone: "0912-345-678",
    line: "chen2026",
    source: "朋友介紹",
    stage: "proposal",
    tags: ["家庭保障", "重視現金流"],
    notes: "已談到保單配置與家庭預算，想先看比較簡單的方案。",
    visits: [
      {
        id: crypto.randomUUID(),
        date: todayString(),
        location: "咖啡廳",
        transcript:
          "客戶關心家庭保障、繳費壓力跟未來現金流，希望先看可接受的保費範圍。",
        memo: "先整理兩個方案，下一次帶給她看。",
        analysis: null,
      },
    ],
  },
  {
    id: crypto.randomUUID(),
    name: "王先生",
    phone: "0988-222-111",
    line: "wang_pro",
    source: "LINE OA",
    stage: "lead",
    tags: ["高資產", "風險控管"],
    notes: "剛加好友，適合先建立信任與了解需求。",
    visits: [],
  },
];

function todayString() {
  return new Date().toISOString().slice(0, 10);
}

function addDays(dateString, days) {
  const date = new Date(`${dateString}T00:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function formatMoney(value) {
  return new Intl.NumberFormat("zh-TW", {
    style: "currency",
    currency: "TWD",
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function selectedCustomer() {
  return state.customers.find((customer) => customer.id === state.selectedId) || null;
}

function stageLabel(stage) {
  return customerStages.find((item) => item.value === stage)?.label || "未知";
}

function normalizeCustomer(customer) {
  return {
    ...customer,
    stage: customerStages.some((item) => item.value === customer.stage) ? customer.stage : defaultCustomerStage,
    visits: Array.isArray(customer.visits) ? customer.visits : [],
    tasks: Array.isArray(customer.tasks) ? customer.tasks : [],
  };
}

function loadState() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    state.customers = Array.isArray(parsed.customers) ? parsed.customers.map(normalizeCustomer) : [];
    state.selectedId = parsed.selectedId || null;
    if (state.selectedId && !state.customers.some((customer) => customer.id === state.selectedId)) {
      state.selectedId = state.customers[0]?.id || null;
    }
  } catch {
    localStorage.removeItem(storageKey);
  }
}

function persistState() {
  localStorage.setItem(
    storageKey,
    JSON.stringify({
      customers: state.customers,
      selectedId: state.selectedId,
    }),
  );
}

function loadAiSettings() {
  const raw = localStorage.getItem(aiSettingsKey);
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      state.aiSettings = { ...state.aiSettings, ...parsed };
    } catch {
      localStorage.removeItem(aiSettingsKey);
    }
  }
  syncAiSettingsUi();
}

function syncAiSettingsUi() {
  els.aiModeSelect.value = state.aiSettings.mode;
  els.aiEndpointInput.value = state.aiSettings.endpoint;
  els.aiModelInput.value = state.aiSettings.model;
  els.aiApiKeyInput.value = state.aiSettings.apiKey;
}

function saveAiSettings() {
  state.aiSettings = {
    mode: els.aiModeSelect.value,
    endpoint: els.aiEndpointInput.value.trim(),
    model: els.aiModelInput.value.trim(),
    apiKey: els.aiApiKeyInput.value.trim(),
  };
  localStorage.setItem(aiSettingsKey, JSON.stringify(state.aiSettings));
}

function saveAndRender() {
  persistState();
  render();
}

function ensureCustomerTasks(customer) {
  customer.tasks = Array.isArray(customer.tasks) ? customer.tasks : [];
  const known = new Set(customer.tasks.map((task) => `${task.sourceVisitId || ""}:${task.text}`));

  (customer.visits || []).forEach((visit) => {
    (visit.analysis?.todos || []).forEach((todoText) => {
      const key = `${visit.id}:${todoText}`;
      if (!known.has(key)) {
        customer.tasks.unshift({
          id: crypto.randomUUID(),
          text: todoText,
          status: "open",
          createdAt: visit.date,
          sourceVisitId: visit.id,
          sourceVisitDate: visit.date,
          dueAt: "",
        });
        known.add(key);
      }
    });
  });

  return customer.tasks;
}

function summarizeTranscript(transcript, memo = "") {
  const text = `${transcript}\n${memo}`.toLowerCase();
  const summary = [];
  const concerns = [];
  const promises = [];
  const todos = [];

  if (/保費|預算|費用/.test(text)) {
    summary.push("客戶在意保費負擔與預算上限。");
    concerns.push("需要確認每月可接受金額。");
    todos.push("整理不同保費區間的方案。");
  }
  if (/家庭|小孩|父母|保障/.test(text)) {
    summary.push("客戶在意家庭保障與風險轉嫁。");
    concerns.push("需要確認家庭成員與保障缺口。");
    todos.push("補齊家庭成員資訊與保障優先順序。");
  }
  if (/現金流|退休|資產|理財|投資/.test(text)) {
    summary.push("客戶也在意現金流或資產配置。");
    concerns.push("要先釐清風險承受度。");
    todos.push("準備現金流與資產放大試算。");
  }
  if (/下次|再約|再看|聯絡|追蹤/.test(text)) {
    promises.push("已安排後續追蹤。");
    todos.push("設定下一次跟進日期。");
  }
  if (/資料|資料/.test(text)) {
    promises.push("需要再補資料。");
    todos.push("請客戶補齊必要資料。");
  }

  if (!summary.length) summary.push("這次拜訪以建立需求與信任為主。");
  if (!concerns.length) concerns.push("目前尚未看到明顯阻礙，可持續追蹤。");
  if (!promises.length) promises.push("先持續觀察客戶反應與決策節奏。");
  if (!todos.length) todos.push("安排下一次拜訪或追蹤。");

  return {
    summary,
    concerns,
    promises,
    todos,
    nextStep: summary[0] || "安排下一次追蹤",
  };
}

function buildSuggestions(customer) {
  const latest = customer.visits?.[0];
  const tags = customer.tags || [];
  const suggestions = [];

  if (tags.some((tag) => tag.includes("家庭"))) {
    suggestions.push("先從家庭保障缺口開始聊，比較容易進入需求。");
  }
  if (tags.some((tag) => tag.includes("現金流") || tag.includes("理財"))) {
    suggestions.push("可用現金流試算當開場，讓客戶看得懂差異。");
  }
  if (latest?.analysis?.promises?.length) {
    suggestions.push("先把承諾事項補完，避免下次拜訪失焦。");
  }
  suggestions.push("準備 1 分鐘版本的客戶摘要，方便現場快速對焦。");

  return suggestions;
}

function calculateProjection({ annual, years, rate, lumpSum, mode, reinvestRatio }) {
  let balance = lumpSum;
  let totalInput = lumpSum;
  let annualCashflow = 0;
  let paidOut = 0;

  for (let index = 0; index < years; index += 1) {
    balance += annual;
    totalInput += annual;
    const growth = balance * rate;

    if (mode === "cash") {
      paidOut += growth;
      annualCashflow = growth;
    } else if (mode === "reinvest") {
      balance += growth;
      annualCashflow = 0;
    } else {
      const reinvestAmount = growth * reinvestRatio;
      const cashAmount = growth - reinvestAmount;
      balance += reinvestAmount;
      paidOut += cashAmount;
      annualCashflow = cashAmount;
    }
  }

  return {
    totalInput,
    finalValue: balance + paidOut,
    annualCashflow,
    note:
      mode === "cash"
        ? "Plan A：偏現金流。"
        : mode === "reinvest"
          ? "Plan B：偏複利累積。"
          : "Plan C：混合策略。"
  };
}

function renderCustomerList() {
  const query = els.customerSearch.value.trim().toLowerCase();
  const customers = state.customers.filter((customer) => {
    const haystack = [customer.name, customer.phone, customer.line, customer.source, ...(customer.tags || [])]
      .join(" ")
      .toLowerCase();
    const matchesQuery = haystack.includes(query);
    const matchesStage = state.customerFilter === "all" || (customer.stage || defaultCustomerStage) === state.customerFilter;
    return matchesQuery && matchesStage;
  });

  els.customerList.innerHTML = customers.length
    ? customers
        .map((customer) => {
          const latestVisit = customer.visits?.[0];
          const tags = (customer.tags || []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
          const stage = stageLabel(customer.stage || defaultCustomerStage);
          return `
            <div class="customer-item ${customer.id === state.selectedId ? "active" : ""}" data-id="${customer.id}">
              <div class="customer-item-top">
                <strong>${escapeHtml(customer.name)}</strong>
                <span class="stage-pill">${escapeHtml(stage)}</span>
              </div>
              <div class="meta-row">${tags}</div>
              <small>${escapeHtml(customer.phone || "沒有電話")}</small>
              <small>${latestVisit ? `最近拜訪 ${escapeHtml(latestVisit.date)}` : "尚未有拜訪紀錄"}</small>
            </div>
          `;
        })
        .join("")
    : `<div class="muted">沒有符合條件的客戶。</div>`;

  els.customerList.querySelectorAll("[data-id]").forEach((node) => {
    node.addEventListener("click", () => selectCustomer(node.dataset.id));
  });

  document.querySelectorAll("[data-customer-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.customerFilter === state.customerFilter);
  });
}

function selectCustomer(id) {
  state.selectedId = id;
  state.analysis = null;
  render();
}

function renderProgress(customer) {
  const visits = customer.visits?.length || 0;
  const pending = ensureCustomerTasks(customer).filter((task) => task.status !== "done").length;
  const stageIndex = customerStages.findIndex((item) => item.value === (customer.stage || defaultCustomerStage));
  const stageProgress = Math.max(0, stageIndex + 1) * 15;
  const progress = Math.min(100, visits * 20 + Math.max(0, 35 - pending * 7) + stageProgress);
  let label = "尚未開始";
  if (visits >= 4 && pending === 0) label = "流程很完整";
  else if (visits >= 2) label = "進入持續追蹤";
  else if (visits >= 1) label = "正在建立需求";

  els.progressBar.style.width = `${progress}%`;
  els.progressLabel.textContent = `${label} / ${stageLabel(customer.stage || defaultCustomerStage)}`;
  els.progressVisits.textContent = `拜訪次數：${visits}`;
  els.progressPending.textContent = `待辦數量：${pending}`;
}

function renderAnalysis(analysis) {
  els.summaryList.innerHTML = analysis.summary.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.concernList.innerHTML = analysis.concerns.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.promiseList.innerHTML = analysis.promises.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.todoList.innerHTML = analysis.todos.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  let nextStepBlock = document.getElementById("analysisNextStep");
  if (!nextStepBlock) {
    nextStepBlock = document.createElement("div");
    nextStepBlock.id = "analysisNextStep";
    nextStepBlock.innerHTML = `<h5>下一步</h5><div class="brief-row"><strong id="analysisNextStepText"></strong></div>`;
    els.analysisPanel.appendChild(nextStepBlock);
  }

  const nextStepText = document.getElementById("analysisNextStepText");
  if (nextStepText) {
    nextStepText.textContent = analysis.nextStep || "安排下一次追蹤";
  }
}

function renderTimeline(customer) {
  const visits = customer.visits || [];
  const items = [];

  if (!visits.length) {
    items.push(`
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <h5>尚無拜訪紀錄</h5>
          <small>先新增第一筆拜訪，時間軸就會開始累積。</small>
        </div>
      </div>
    `);
  } else {
    visits.slice(0, 6).forEach((visit, index) => {
      const title = index === 0 ? "最近一次" : `第 ${index + 1} 次`;
      items.push(`
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <h5>${escapeHtml(title)}拜訪：${escapeHtml(visit.date)}</h5>
            <small>${escapeHtml(visit.location || "未填地點")}</small>
            <div class="info-row">
              ${visit.analysis?.summary?.[0] ? `<span class="tag">${escapeHtml(visit.analysis.summary[0])}</span>` : ""}
              ${visit.analysis?.todos?.length ? `<span class="tag">${visit.analysis.todos.length} 項待辦</span>` : ""}
            </div>
          </div>
        </div>
      `);
    });
  }

  els.timelineList.innerHTML = items.join("");
}

function renderVisitHistory(customer) {
  const visits = customer.visits || [];
  if (!visits.length) {
    els.visitHistory.innerHTML = '<div class="muted">目前沒有拜訪紀錄。</div>';
    return;
  }

  els.visitHistory.innerHTML = visits
    .map((visit) => {
      const summary = visit.analysis?.summary?.[0] || "尚未產生摘要";
      const todoCount = visit.analysis?.todos?.length || 0;
      return `
        <div class="history-item">
          <h5>${escapeHtml(visit.date)} / ${escapeHtml(visit.location || "未填地點")}</h5>
          <small>${escapeHtml(summary)}</small>
          <div class="meta-row">
            ${todoCount ? `<span class="tag">${todoCount} 項待辦</span>` : '<span class="tag">沒有待辦</span>'}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderTasks(customer) {
  const tasks = ensureCustomerTasks(customer);
  const openTasks = tasks.filter((task) => task.status !== "done");
  const doneTasks = tasks.filter((task) => task.status === "done").slice(0, 3);

  if (!tasks.length) {
    els.taskList.innerHTML = '<div class="muted">目前還沒有任務。</div>';
    return;
  }

  const taskHtml = [];
  openTasks.forEach((task) => {
    taskHtml.push(`
      <div class="task-item">
        <div class="task-top">
          <div>
            <strong>${escapeHtml(task.text)}</strong>
            <small>${escapeHtml(task.sourceVisitDate || "來源未填")}${task.dueAt ? ` / 截止 ${escapeHtml(task.dueAt)}` : ""}</small>
          </div>
          <span class="tag">待辦</span>
        </div>
        <div class="task-actions">
          <button class="ghost" data-task-action="done" data-task-id="${task.id}">完成</button>
          <button class="ghost" data-task-action="followup" data-task-id="${task.id}">三天後追蹤</button>
        </div>
      </div>
    `);
  });

  if (doneTasks.length) {
    taskHtml.push(`
      <div class="task-item done">
        <div class="task-top">
          <div>
            <strong>已完成</strong>
            <small>${doneTasks.length} 項</small>
          </div>
        </div>
        <div class="meta-row">
          ${doneTasks.map((task) => `<span class="tag">${escapeHtml(task.text)}</span>`).join("")}
        </div>
      </div>
    `);
  }

  els.taskList.innerHTML = taskHtml.join("");
  els.taskList.querySelectorAll("[data-task-action]").forEach((button) => {
    button.addEventListener("click", () => handleTaskAction(button.dataset.taskId, button.dataset.taskAction));
  });
}

function handleTaskAction(taskId, action) {
  const customer = selectedCustomer();
  if (!customer) return;

  const task = ensureCustomerTasks(customer).find((item) => item.id === taskId);
  if (!task) return;

  if (action === "done") {
    task.status = "done";
    task.doneAt = todayString();
  }

  if (action === "followup") {
    task.status = "open";
    task.followUp = addDays(todayString(), 3);
    task.dueAt = task.followUp;
  }

  saveAndRender();
}

function renderBriefCard() {
  const customer = selectedCustomer();
  if (!customer) {
    els.briefCard.innerHTML = '<div class="muted">先選一位客戶，我們就能把重點整理成一張簡報卡。</div>';
    return;
  }

  const latestVisit = customer.visits?.[0];
  const lastSummary = latestVisit?.analysis?.summary?.[0] || "尚未產生 AI 摘要";
  const nextStep = latestVisit?.analysis?.nextStep || buildSuggestions(customer)[0] || "先安排下一次拜訪";
  const tags = (customer.tags || []).slice(0, 3).join("、") || "未設定";

  els.briefCard.innerHTML = `
    <div class="brief-row"><span>客戶</span><strong>${escapeHtml(customer.name)}</strong></div>
    <div class="brief-row"><span>階段</span><strong>${escapeHtml(stageLabel(customer.stage || defaultCustomerStage))}</strong></div>
    <div class="brief-row"><span>主要標籤</span><strong>${escapeHtml(tags)}</strong></div>
    <div class="brief-row"><span>最新摘要</span><strong>${escapeHtml(lastSummary)}</strong></div>
    <div class="brief-row"><span>下一步</span><strong>${escapeHtml(nextStep)}</strong></div>
    <div class="brief-row"><span>最近拜訪</span><strong>${escapeHtml(latestVisit ? `${latestVisit.date} / ${latestVisit.location || "未填地點"}` : "尚未拜訪")}</strong></div>
  `;
}

function renderCalculator() {
  const annual = Number(els.calcAnnual.value || 0);
  const years = Math.max(1, Number(els.calcYears.value || 1));
  const rate = Math.max(0, Number(els.calcRate.value || 0)) / 100;
  const lumpSum = Number(els.calcLumpSum.value || 0);
  const mode = els.calcMode.value;
  const reinvestRatio = Math.min(100, Math.max(0, Number(els.calcReinvestRatio.value || 0))) / 100;

  const result = calculateProjection({ annual, years, rate, lumpSum, mode, reinvestRatio });
  els.calcTotalInput.textContent = formatMoney(result.totalInput);
  els.calcFinalValue.textContent = formatMoney(result.finalValue);
  els.calcTotalGain.textContent = formatMoney(result.finalValue - result.totalInput);
  els.calcAnnualCashflow.textContent = formatMoney(result.annualCashflow);
  els.calcModeNote.textContent = result.note;

  const planA = calculateProjection({ annual, years, rate, lumpSum, mode: "cash", reinvestRatio: 0 });
  const planB = calculateProjection({ annual, years, rate, lumpSum, mode: "reinvest", reinvestRatio: 1 });
  const planC = calculateProjection({ annual, years, rate, lumpSum, mode: "mixed", reinvestRatio });
  els.planAValue.textContent = formatMoney(planA.finalValue);
  els.planBValue.textContent = formatMoney(planB.finalValue);
  els.planCValue.textContent = formatMoney(planC.finalValue);
}

function renderSidebars() {
  const todos = [];
  const reminders = [];
  const today = todayString();

  state.customers.forEach((customer) => {
    const latestVisit = customer.visits?.[0];
    if (!latestVisit) {
      reminders.push({ text: `${customer.name} 還沒建立拜訪紀錄`, priority: 0, date: "" });
    } else {
      reminders.push({ text: `${customer.name} 上次拜訪 ${latestVisit.date}`, priority: 1, date: latestVisit.date });
      ensureCustomerTasks(customer)
        .filter((task) => task.status !== "done")
        .slice(0, 2)
        .forEach((task) => {
          todos.push({
            text: `${customer.name}：${task.text}`,
            dueAt: task.dueAt || "",
            overdue: Boolean(task.dueAt && task.dueAt < today),
          });
        });
    }
  });

  todos.sort((left, right) => {
    if (left.overdue !== right.overdue) return left.overdue ? -1 : 1;
    if (left.dueAt && right.dueAt) return left.dueAt.localeCompare(right.dueAt);
    if (left.dueAt) return -1;
    if (right.dueAt) return 1;
    return 0;
  });
  reminders.sort((left, right) => right.priority - left.priority || String(right.date).localeCompare(String(left.date)));

  els.todayTodo.innerHTML = todos.length
    ? todos
        .slice(0, 6)
        .map((item) => `<li>${escapeHtml(item.text)}${item.dueAt ? ` <span class="tag">${escapeHtml(item.dueAt)}</span>` : ""}</li>`)
        .join("")
    : `<li>目前沒有待辦。</li>`;

  els.reminderList.innerHTML = reminders.length
    ? reminders.slice(0, 6).map((item) => `<li>${escapeHtml(item.text)}</li>`).join("")
    : `<li>目前沒有提醒。</li>`;
}

function renderStats() {
  const visitCount = state.customers.reduce((total, customer) => total + (customer.visits?.length || 0), 0);
  const todoCount = state.customers.reduce(
    (total, customer) => total + ensureCustomerTasks(customer).filter((task) => task.status !== "done").length,
    0,
  );
  const stageCounts = customerStages.map((stage) => {
    const count = state.customers.filter((customer) => (customer.stage || defaultCustomerStage) === stage.value).length;
    return `${stage.label} ${count}`;
  });

  els.statCustomers.textContent = String(state.customers.length);
  els.statVisits.textContent = String(visitCount);
  els.statTodos.textContent = String(todoCount);
  if (els.statPipeline) {
    els.statPipeline.textContent = stageCounts.join(" / ");
  }
}

function renderDetailPanel() {
  const customer = selectedCustomer();
  if (!customer) {
    els.emptyState.classList.remove("hidden");
    els.customerPanel.classList.add("hidden");
    return;
  }

  els.emptyState.classList.add("hidden");
  els.customerPanel.classList.remove("hidden");

  const latestVisit = customer.visits?.[0] || null;
  state.analysis = latestVisit?.analysis || null;

  els.customerName.textContent = customer.name;
  els.customerMeta.textContent = `${customer.phone || "沒有電話"} / ${customer.source || "未填來源"} / ${customer.visits?.length || 0} 次拜訪 / ${stageLabel(customer.stage || defaultCustomerStage)}`;
  els.detailPhone.textContent = customer.phone || "沒有";
  els.detailLine.textContent = customer.line || "沒有";
  els.detailSource.textContent = customer.source || "沒有";
  els.detailTags.innerHTML = (customer.tags || []).length
    ? customer.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join(" ")
    : "沒有";
  els.detailNotes.textContent = customer.notes || "沒有";

  els.suggestionList.innerHTML = buildSuggestions(customer).map((text) => `<li>${escapeHtml(text)}</li>`).join("");
  renderProgress(customer);
  renderTasks(customer);
  renderVisitHistory(customer);
  renderTimeline(customer);

  if (state.analysis) {
    els.analysisEmpty.classList.add("hidden");
    els.analysisPanel.classList.remove("hidden");
    renderAnalysis(state.analysis);
  } else {
    els.analysisEmpty.classList.remove("hidden");
    els.analysisPanel.classList.add("hidden");
  }
}

function render() {
  renderCustomerList();
  renderDetailPanel();
  renderSidebars();
  renderStats();
  renderCalculator();
  renderBriefCard();
}

function openCustomerDialog(customer = null) {
  state.editingId = customer?.id || null;
  els.customerDialogTitle.textContent = customer ? "編輯客戶" : "新增客戶";
  els.customerNameInput.value = customer?.name || "";
  els.customerPhoneInput.value = customer?.phone || "";
  els.customerLineInput.value = customer?.line || "";
  els.customerSourceInput.value = customer?.source || "";
  els.customerStageInput.value = customer?.stage || defaultCustomerStage;
  els.customerTagsInput.value = (customer?.tags || []).join(", ");
  els.customerNotesInput.value = customer?.notes || "";
  els.customerDialog.showModal();
}

function closeCustomerDialog() {
  els.customerDialog.close();
}

function handleCustomerSubmit(event) {
  event.preventDefault();
  const name = els.customerNameInput.value.trim();
  if (!name) return;

  const previous = state.customers.find((item) => item.id === state.editingId);
  const customer = normalizeCustomer({
    id: state.editingId || crypto.randomUUID(),
    name,
    phone: els.customerPhoneInput.value.trim(),
    line: els.customerLineInput.value.trim(),
    source: els.customerSourceInput.value.trim(),
    stage: els.customerStageInput.value || defaultCustomerStage,
    tags: els.customerTagsInput.value
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    notes: els.customerNotesInput.value.trim(),
    visits: previous?.visits || [],
    tasks: previous?.tasks || [],
  });

  const index = state.customers.findIndex((item) => item.id === customer.id);
  if (index >= 0) {
    state.customers[index] = customer;
  } else {
    state.customers.unshift(customer);
    state.selectedId = customer.id;
  }

  state.editingId = null;
  closeCustomerDialog();
  saveAndRender();
}

function handleVisitSubmit(event) {
  event.preventDefault();
  const customer = selectedCustomer();
  if (!customer) return;

  const transcript = els.visitTranscript.value.trim();
  const memo = els.visitMemo.value.trim();
  const analysis = summarizeTranscript(transcript, memo);

  const visit = {
    id: crypto.randomUUID(),
    date: els.visitDate.value || todayString(),
    location: els.visitLocation.value.trim(),
    transcript,
    memo,
    analysis,
  };

  customer.visits = [visit, ...(customer.visits || [])];
  state.analysis = analysis;
  persistState();
  render();
  els.visitForm.reset();
  els.visitDate.value = todayString();
}

function clearVisitForm() {
  els.visitForm.reset();
  els.visitDate.value = todayString();
}

function deleteCurrentCustomer() {
  const customer = selectedCustomer();
  if (!customer) return;
  if (!confirm(`確定要刪除 ${customer.name} 嗎？`)) return;

  state.customers = state.customers.filter((item) => item.id !== customer.id);
  state.selectedId = state.customers[0]?.id || null;
  state.analysis = null;
  saveAndRender();
}

function exportData() {
  const payload = JSON.stringify(
    {
      customers: state.customers,
      exportedAt: new Date().toISOString(),
    },
    null,
    2,
  );

  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `insurance-crm-${todayString()}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

function importData(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!Array.isArray(parsed.customers)) {
        throw new Error("檔案格式不正確");
      }
      state.customers = parsed.customers.map(normalizeCustomer);
      state.selectedId = state.customers[0]?.id || null;
      state.customerFilter = "all";
      state.analysis = null;
      saveAndRender();
    } catch (error) {
      alert(`匯入失敗：${error.message}`);
    }
  };
  reader.readAsText(file);
}

function copyTextToClipboard(text, successMessage) {
  return navigator.clipboard
    .writeText(text)
    .then(() => alert(successMessage))
    .catch(() => {
      const fallback = document.createElement("textarea");
      fallback.value = text;
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand("copy");
      fallback.remove();
      alert(successMessage);
    });
}

function copyAnalysis() {
  if (!state.analysis) return;

  const text = [
    "摘要",
    ...state.analysis.summary.map((item) => `- ${item}`),
    "",
    "疑慮",
    ...state.analysis.concerns.map((item) => `- ${item}`),
    "",
    "承諾",
    ...state.analysis.promises.map((item) => `- ${item}`),
    "",
    "待辦",
    ...state.analysis.todos.map((item) => `- ${item}`),
    "",
    "下一步",
    `- ${state.analysis.nextStep || "安排下一次追蹤"}`,
  ].join("\n");

  copyTextToClipboard(text, "摘要已複製");
}

function copyBrief() {
  const customer = selectedCustomer();
  if (!customer) return;

  const latestVisit = customer.visits?.[0];
  const text = [
    `客戶：${customer.name}`,
    `階段：${stageLabel(customer.stage || defaultCustomerStage)}`,
    `標籤：${(customer.tags || []).join("、") || "未設定"}`,
    `電話：${customer.phone || "沒有"}`,
    `Line：${customer.line || "沒有"}`,
    `最近摘要：${latestVisit?.analysis?.summary?.[0] || "尚未產生摘要"}`,
    `下一步：${latestVisit?.analysis?.nextStep || buildSuggestions(customer)[0] || "安排下一次追蹤"}`,
    `最近拜訪：${latestVisit ? `${latestVisit.date} / ${latestVisit.location || "未填地點"}` : "尚未拜訪"}`,
  ].join("\n");

  copyTextToClipboard(text, "客戶簡報卡已複製");
}

function renderAnalysis(analysis) {
  els.summaryList.innerHTML = analysis.summary.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.concernList.innerHTML = analysis.concerns.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.promiseList.innerHTML = analysis.promises.map((item) => `<li>${escapeHtml(item)}</li>`).join("");
  els.todoList.innerHTML = analysis.todos.map((item) => `<li>${escapeHtml(item)}</li>`).join("");

  let nextStepBlock = document.getElementById("analysisNextStep");
  if (!nextStepBlock) {
    nextStepBlock = document.createElement("div");
    nextStepBlock.id = "analysisNextStep";
    nextStepBlock.innerHTML = `<h5>下一步</h5><div class="brief-row"><strong id="analysisNextStepText"></strong></div>`;
    els.analysisPanel.appendChild(nextStepBlock);
  }

  const nextStepText = document.getElementById("analysisNextStepText");
  if (nextStepText) {
    nextStepText.textContent = analysis.nextStep || "安排下一次追蹤";
  }
}

function buildAiPrompt(customer, visit) {
  return `You are a concise assistant for an insurance salesperson.
Return only valid JSON with this shape:
{
  "summary": ["..."],
  "concerns": ["..."],
  "promises": ["..."],
  "todos": ["..."],
  "nextStep": "..."
}

Keep it short and practical.

Customer:
Name: ${customer.name}
Stage: ${stageLabel(customer.stage || defaultCustomerStage)}
Tags: ${(customer.tags || []).join(", ")}
Notes: ${customer.notes || "none"}

Visit:
Date: ${visit.date}
Location: ${visit.location || "not provided"}
Transcript:
${visit.transcript || "none"}

Memo:
${visit.memo || "none"}`.trim();
}

function parseAiResponse(content) {
  const trimmed = String(content || "").trim();
  if (!trimmed) return null;
  const match = trimmed.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch {
    return null;
  }
}

function normalizeAnalysis(parsed, fallback) {
  if (!parsed || typeof parsed !== "object") return fallback;
  return {
    summary: Array.isArray(parsed.summary) && parsed.summary.length ? parsed.summary : fallback.summary,
    concerns: Array.isArray(parsed.concerns) && parsed.concerns.length ? parsed.concerns : fallback.concerns,
    promises: Array.isArray(parsed.promises) && parsed.promises.length ? parsed.promises : fallback.promises,
    todos: Array.isArray(parsed.todos) && parsed.todos.length ? parsed.todos : fallback.todos,
    nextStep: typeof parsed.nextStep === "string" && parsed.nextStep.trim() ? parsed.nextStep.trim() : fallback.nextStep,
  };
}

async function generateAiSummary() {
  const customer = selectedCustomer();
  if (!customer) return;
  const visit = customer.visits?.[0];
  if (!visit) {
    alert("請先新增一筆拜訪紀錄，再產生 AI 摘要。");
    return;
  }

  const fallback = summarizeTranscript(visit.transcript || "", visit.memo || "");
  if (state.aiSettings.mode !== "remote" || !state.aiSettings.endpoint || !state.aiSettings.apiKey) {
    visit.analysis = fallback;
    state.analysis = fallback;
    saveAndRender();
    return;
  }

  try {
    const response = await fetch(state.aiSettings.endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${state.aiSettings.apiKey}`,
      },
      body: JSON.stringify({
        model: state.aiSettings.model || "gpt-4.1-mini",
        messages: [
          { role: "system", content: "You are a concise assistant that only returns valid JSON." },
          { role: "user", content: buildAiPrompt(customer, visit) },
        ],
        temperature: 0.2,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI request failed: ${response.status}`);
    }

    const result = await response.json();
    const content = result?.choices?.[0]?.message?.content || result?.output?.[0]?.content?.[0]?.text || "";
    const analysis = normalizeAnalysis(parseAiResponse(content), fallback);
    visit.analysis = analysis;
    state.analysis = analysis;
    saveAndRender();
  } catch (error) {
    visit.analysis = fallback;
    state.analysis = fallback;
    saveAndRender();
    alert(`AI 失敗，已改用本地摘要：${error.message}`);
  }
}

function loadSeed() {
  state.customers = seedCustomers.map(normalizeCustomer);
  state.selectedId = state.customers[0]?.id || null;
  state.customerFilter = "all";
  state.analysis = null;
  saveAndRender();
}

function bindEvents() {
  els.addCustomerBtn.addEventListener("click", () => openCustomerDialog());
  els.editCustomerBtn.addEventListener("click", () => openCustomerDialog(selectedCustomer()));
  els.deleteCustomerBtn.addEventListener("click", deleteCurrentCustomer);
  els.seedBtn.addEventListener("click", loadSeed);
  els.exportBtn.addEventListener("click", exportData);
  els.importInput.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) importData(file);
    event.target.value = "";
  });
  els.addVisitBtn.addEventListener("click", () => els.visitDate.focus());
  els.visitForm.addEventListener("submit", handleVisitSubmit);
  els.clearVisitBtn.addEventListener("click", clearVisitForm);
  els.copySummaryBtn.addEventListener("click", copyAnalysis);
  els.copyBriefBtn.addEventListener("click", copyBrief);
  els.refreshTasksBtn.addEventListener("click", render);
  els.saveAiSettingsBtn.addEventListener("click", () => {
    saveAiSettings();
    alert("AI 設定已儲存。");
  });
  els.generateAiBtn.addEventListener("click", generateAiSummary);
  els.customerForm.addEventListener("submit", handleCustomerSubmit);
  els.customerSearch.addEventListener("input", renderCustomerList);
  els.calculatorForm.addEventListener("input", renderCalculator);
  els.calculatorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    renderCalculator();
  });
  els.calcResetBtn.addEventListener("click", () => {
    els.calcAnnual.value = 300000;
    els.calcYears.value = 10;
    els.calcRate.value = 5;
    els.calcLumpSum.value = 0;
    els.calcMode.value = "cash";
    els.calcReinvestRatio.value = 50;
    renderCalculator();
  });

  document.querySelectorAll("[data-customer-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.customerFilter = button.dataset.customerFilter || "all";
      renderCustomerList();
    });
  });
}

function init() {
  loadState();
  loadAiSettings();
  bindEvents();

  if (!state.customers.length) {
    loadSeed();
  } else {
    state.selectedId = state.selectedId || state.customers[0]?.id || null;
  }

  els.visitDate.value = todayString();
  render();
}

init();
