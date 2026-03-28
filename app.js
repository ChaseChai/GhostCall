const initialAgents = [
  {
    id: "agent_research",
    name_en: "Research Agent",
    name_zh: "研究 Agent",
    description_en: "Generate structured research content",
    description_zh: "生成结构化研究内容",
    tags: ["research", "text"],
    success_rate: 0.92,
    calls: 120,
    input_format_en: "Text prompt",
    input_format_zh: "文本提示",
    output_format_en: "Structured points",
    output_format_zh: "结构化要点",
    history: [
      { task_en: "AI report", task_zh: "AI 报告", result: "success", timestamp: "2026-03-28" },
      { task_en: "Climate brief", task_zh: "气候简报", result: "success", timestamp: "2026-03-27" }
    ]
  },
  {
    id: "agent_ppt",
    name_en: "PPT Agent",
    name_zh: "PPT Agent",
    description_en: "Convert outlines into slide-ready content",
    description_zh: "将提纲转化为可直接展示的幻灯片内容",
    tags: ["presentation", "slides"],
    success_rate: 0.89,
    calls: 98,
    input_format_en: "Outline or bullet list",
    input_format_zh: "提纲或要点",
    output_format_en: "Slide script",
    output_format_zh: "幻灯片讲稿",
    history: [
      { task_en: "Startup pitch", task_zh: "创业路演", result: "success", timestamp: "2026-03-28" },
      { task_en: "Weekly sync", task_zh: "周会同步", result: "success", timestamp: "2026-03-26" }
    ]
  },
  {
    id: "agent_frontend",
    name_en: "Frontend Agent",
    name_zh: "前端 Agent",
    description_en: "Build responsive web UI scaffolds",
    description_zh: "构建响应式 Web 界面骨架",
    tags: ["frontend", "react", "ui"],
    success_rate: 0.87,
    calls: 73,
    input_format_en: "Feature requirement",
    input_format_zh: "功能需求描述",
    output_format_en: "Code snippets",
    output_format_zh: "代码片段",
    history: [
      { task_en: "Landing page", task_zh: "落地页", result: "success", timestamp: "2026-03-27" },
      { task_en: "Dashboard revamp", task_zh: "仪表盘改版", result: "failed", timestamp: "2026-03-25" }
    ]
  },
  {
    id: "agent_copywriting",
    name_en: "Copywriting Agent",
    name_zh: "文案 Agent",
    description_en: "Craft compelling copy for product messaging",
    description_zh: "为产品传播撰写高质量文案",
    tags: ["copy", "marketing"],
    success_rate: 0.9,
    calls: 65,
    input_format_en: "Target audience + tone",
    input_format_zh: "目标受众 + 语气",
    output_format_en: "Draft copy text",
    output_format_zh: "文案草稿",
    history: [
      { task_en: "Feature launch", task_zh: "新功能发布", result: "success", timestamp: "2026-03-26" },
      { task_en: "Email sequence", task_zh: "邮件序列", result: "success", timestamp: "2026-03-23" }
    ]
  }
];

const i18n = {
  zh: {
    subtitle: "安静而智能的 Agent 协作系统",
    market_title: "Agent 市场",
    market_desc: "浏览并选择可调用的 Agent",
    profile_title: "Agent 档案",
    profile_desc: "以能力画像方式查看 Agent 细节",
    workflow_title: "工作流构建",
    workflow_desc: "按顺序编排 Agent 协作链路",
    task_input_label: "任务输入",
    task_input_placeholder: "输入你的任务，例如：AI趋势",
    run_task: "运行任务",
    reset_workflow: "重置流程",
    execution_title: "任务执行",
    execution_desc: "逐步展示执行过程与结果产出",
    history_title: "历史履历",
    history_desc: "每一次任务都会被记录为履历节点",
    success_rate: "成功率",
    calls: "调用次数",
    id: "编号",
    view: "查看",
    add: "加入工作流",
    capability: "能力说明",
    input_format: "输入格式",
    output_format: "输出格式",
    history_tasks: "历史任务",
    not_found: "未找到 Agent。",
    empty_workflow: "暂无 Agent，请从 Market 中添加。",
    empty_history: "还没有历史记录，先运行一次任务。",
    input_text: "输入",
    output_text: "输出",
    remove: "移除",
    working: "正在工作",
    done: "已完成",
    topic: "主题",
    task: "任务",
    output: "输出",
    result_for: "结果",
    completed_by: "已由以下 Agent 完成",
    status_success: "成功",
    status_failed: "失败",
    rate: "评分"
  },
  en: {
    subtitle: "A calm and intelligent agent collaboration system",
    market_title: "Agent Market",
    market_desc: "Browse and compose callable agents",
    profile_title: "Agent Profile",
    profile_desc: "Inspect capabilities in a profile view",
    workflow_title: "Workflow Builder",
    workflow_desc: "Assemble agents in an ordered chain",
    task_input_label: "Task Input",
    task_input_placeholder: "Enter task, for example: AI trends",
    run_task: "Run Task",
    reset_workflow: "Reset Workflow",
    execution_title: "Task Execution",
    execution_desc: "Show step-by-step progress and output",
    history_title: "History",
    history_desc: "Each run is stored as a timeline item",
    success_rate: "Success Rate",
    calls: "Calls",
    id: "ID",
    view: "View",
    add: "Add to Workflow",
    capability: "Capability",
    input_format: "Input Format",
    output_format: "Output Format",
    history_tasks: "Recent Tasks",
    not_found: "Agent not found.",
    empty_workflow: "No agent yet. Add one from Market.",
    empty_history: "No history yet. Run a task first.",
    input_text: "Input",
    output_text: "Output",
    remove: "Remove",
    working: "is working",
    done: "done",
    topic: "Topic",
    task: "Task",
    output: "Output",
    result_for: "Result",
    completed_by: "completed by",
    status_success: "success",
    status_failed: "failed",
    rate: "Rate"
  }
};

const state = {
  agents: loadAgents(),
  selectedAgentId: "agent_research",
  workflow: ["agent_research", "agent_ppt"],
  executionBusy: false,
  history: loadHistory(),
  lang: localStorage.getItem("ghostcall.lang") || "zh",
  theme: localStorage.getItem("ghostcall.theme") || "dark"
};

const ui = {
  agentList: document.getElementById("agent-list"),
  profile: document.getElementById("agent-profile"),
  workflowChain: document.getElementById("workflow-chain"),
  workflowList: document.getElementById("workflow-list"),
  taskInput: document.getElementById("task-input"),
  runTaskBtn: document.getElementById("run-task-btn"),
  resetBtn: document.getElementById("reset-workflow-btn"),
  executionLog: document.getElementById("execution-log"),
  executionOutput: document.getElementById("execution-output"),
  historyList: document.getElementById("history-list"),
  historyItemTemplate: document.getElementById("history-item-template"),
  langToggle: document.getElementById("lang-toggle"),
  themeToggle: document.getElementById("theme-toggle")
};

function t(key) {
  return i18n[state.lang][key] || key;
}

function textOf(agent, field) {
  return state.lang === "zh" ? agent[`${field}_zh`] : agent[`${field}_en`];
}

function taskText(task) {
  return state.lang === "zh" ? task.task_zh : task.task_en;
}

function loadAgents() {
  const raw = localStorage.getItem("ghostcall.agents");
  if (!raw) return structuredClone(initialAgents);
  try {
    const parsed = JSON.parse(raw);
    return parsed;
  } catch {
    return structuredClone(initialAgents);
  }
}

function saveAgents() {
  localStorage.setItem("ghostcall.agents", JSON.stringify(state.agents));
}

function loadHistory() {
  const raw = localStorage.getItem("ghostcall.history");
  if (!raw) return [];
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveHistory() {
  localStorage.setItem("ghostcall.history", JSON.stringify(state.history));
}

function getAgentById(id) {
  return state.agents.find((agent) => agent.id === id);
}

function agentName(agent) {
  return textOf(agent, "name");
}

function agentDescription(agent) {
  return textOf(agent, "description");
}

function formatPercent(num) {
  return `${Math.round(num * 100)}%`;
}

function applyLanguage() {
  document.documentElement.dataset.lang = state.lang;
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
  });

  ui.taskInput.placeholder = t("task_input_placeholder");
  if (!ui.taskInput.value.trim()) {
    ui.taskInput.value = state.lang === "zh" ? "AI趋势" : "AI trends";
  }

  ui.langToggle.textContent = state.lang === "zh" ? "EN / 中文" : "中文 / EN";
}

function applyTheme() {
  document.documentElement.dataset.theme = state.theme;
  ui.themeToggle.textContent = state.theme === "dark" ? "🌙 / 🌞" : "🌞 / 🌙";
}

function renderAgentList() {
  ui.agentList.innerHTML = "";

  state.agents.forEach((agent) => {
    const card = document.createElement("article");
    card.className = "agent-card";

    const tags = agent.tags.map((tag) => `<span class="chip">${tag}</span>`).join("");

    card.innerHTML = `
      <div class="agent-head">
        <h3>${agentName(agent)}</h3>
        <span class="badge ok">${formatPercent(agent.success_rate)}</span>
      </div>
      <p class="agent-desc">${agentDescription(agent)}</p>
      <div class="chips">${tags}</div>
      <div class="agent-stats">
        <span>${t("calls")}: ${agent.calls}</span>
        <span>${t("id")}: ${agent.id}</span>
      </div>
      <div class="agent-actions">
        <button class="btn" data-action="view" data-id="${agent.id}">${t("view")}</button>
        <button class="btn btn-primary" data-action="add" data-id="${agent.id}">${t("add")}</button>
      </div>
    `;

    ui.agentList.appendChild(card);
  });
}

function renderProfile() {
  const agent = getAgentById(state.selectedAgentId);
  if (!agent) {
    ui.profile.innerHTML = `<p class="empty-state">${t("not_found")}</p>`;
    return;
  }

  const historyItems = agent.history
    .slice(0, 3)
    .map((item) => `<li>${item.timestamp} · ${taskText(item)} · ${item.result}</li>`)
    .join("");

  ui.profile.innerHTML = `
    <div class="profile-title">
      <h3>${agentName(agent)}</h3>
      <span class="badge">${agent.id}</span>
    </div>
    <div class="profile-row"><strong>${t("capability")}:</strong> ${agentDescription(agent)}</div>
    <div class="profile-row"><strong>${t("input_format")}:</strong> ${textOf(agent, "input_format")}</div>
    <div class="profile-row"><strong>${t("output_format")}:</strong> ${textOf(agent, "output_format")}</div>
    <div class="profile-row"><strong>${t("success_rate")}:</strong> ${formatPercent(agent.success_rate)}</div>
    <div class="profile-row"><strong>${t("calls")}:</strong> ${agent.calls}</div>
    <div class="profile-row"><strong>${t("history_tasks")}:</strong></div>
    <ul class="profile-history">${historyItems}</ul>
  `;
}

function renderWorkflow() {
  const names = state.workflow.map((id) => {
    const agent = getAgentById(id);
    return agent ? agentName(agent) : id;
  });

  const chain = [t("input_text"), ...names, t("output_text")].join(" -> ");
  ui.workflowChain.textContent = chain;
  ui.workflowList.innerHTML = "";

  state.workflow.forEach((id, index) => {
    const li = document.createElement("li");
    li.className = "workflow-item";
    const agent = getAgentById(id);

    li.innerHTML = `
      <span>${index + 1}. ${agent ? agentName(agent) : id}</span>
      <button class="btn btn-ghost" data-remove-id="${id}">${t("remove")}</button>
    `;

    ui.workflowList.appendChild(li);
  });

  if (!state.workflow.length) {
    ui.workflowList.innerHTML = `<li class="empty-state">${t("empty_workflow")}</li>`;
  }
}

function renderHistory() {
  ui.historyList.innerHTML = "";

  if (!state.history.length) {
    ui.historyList.innerHTML = `<li class="empty-state">${t("empty_history")}</li>`;
    return;
  }

  state.history
    .slice()
    .reverse()
    .forEach((record) => {
      const node = ui.historyItemTemplate.content.firstElementChild.cloneNode(true);
      const main = node.querySelector(".history-main");
      const meta = node.querySelector(".history-meta");
      const rating = node.querySelector(".history-rating");

      const statusText = record.status === "success" ? t("status_success") : t("status_failed");
      const statusClass = record.status === "success" ? "status-success" : "status-fail";
      main.innerHTML = `${record.task_id} · <span class="${statusClass}">${statusText}</span> · ${record.output_summary}`;

      const agentNames = record.agents.map((id) => {
        const agent = getAgentById(id);
        return agent ? agentName(agent) : id;
      });
      meta.textContent = `${record.timestamp} · ${agentNames.join(" -> ")}`;

      for (let i = 1; i <= 5; i += 1) {
        const star = document.createElement("button");
        star.className = `star ${i <= (record.rating || 0) ? "active" : ""}`;
        star.textContent = "★";
        star.title = `${t("rate")} ${i}`;
        star.addEventListener("click", () => rateRecord(record.task_id, i));
        rating.appendChild(star);
      }

      ui.historyList.appendChild(node);
    });
}

function addAgentToWorkflow(id) {
  state.workflow.push(id);
  renderWorkflow();
}

function removeAgentFromWorkflow(id) {
  const idx = state.workflow.indexOf(id);
  if (idx >= 0) {
    state.workflow.splice(idx, 1);
  }
  renderWorkflow();
}

function resetWorkflow() {
  state.workflow = ["agent_research", "agent_ppt"];
  renderWorkflow();
}

function rateRecord(taskId, score) {
  const target = state.history.find((item) => item.task_id === taskId);
  if (!target) return;

  target.rating = score;
  saveHistory();
  renderHistory();
}

async function runTask() {
  if (state.executionBusy || !state.workflow.length) return;

  state.executionBusy = true;
  ui.runTaskBtn.disabled = true;
  ui.executionLog.innerHTML = "";
  ui.executionOutput.textContent = "";

  const input = ui.taskInput.value.trim() || (state.lang === "zh" ? "AI趋势" : "AI trends");

  for (const id of state.workflow) {
    const agent = getAgentById(id);
    const name = agent ? agentName(agent) : id;

    const line = document.createElement("div");
    line.className = "log-item active";
    line.innerHTML = `${name} ${t("working")}<span class="dot-loading"></span>`;
    ui.executionLog.appendChild(line);

    await sleep(900);

    line.className = "log-item success";
    line.textContent = `${name} ${t("done")}.`;
  }

  const output = generateOutput(input, state.workflow);
  ui.executionOutput.textContent = output;

  state.workflow.forEach((id) => {
    const agent = getAgentById(id);
    if (agent) agent.calls += 1;
  });

  const now = new Date();
  const timestamp = now.toISOString().slice(0, 10);
  const taskId = `task_${String(Date.now()).slice(-6)}`;
  const summary = output.split("\n")[0].slice(0, 80);

  state.history.push({
    task_id: taskId,
    agents: [...state.workflow],
    status: "success",
    timestamp,
    output_summary: summary,
    rating: 0
  });

  saveAgents();
  saveHistory();
  renderAgentList();
  renderProfile();
  renderHistory();

  state.executionBusy = false;
  ui.runTaskBtn.disabled = false;
}

function generateOutput(input, workflow) {
  const hasResearch = workflow.includes("agent_research");
  const hasPpt = workflow.includes("agent_ppt");

  if (hasResearch && hasPpt) {
    if (state.lang === "zh") {
      return [
        `主题: ${input}`,
        "Slide 1: AI 趋势导论",
        "Slide 2: 核心驱动因素 - 算力、数据、模型",
        "Slide 3: 2026 年行业应用图景",
        "Slide 4: 风险、伦理与治理",
        "Slide 5: 未来展望与行动建议"
      ].join("\n");
    }

    return [
      `Topic: ${input}`,
      "Slide 1: Introduction to AI Trends",
      "Slide 2: Key Drivers - Compute, Data, Models",
      "Slide 3: Industry Applications in 2026",
      "Slide 4: Risks, Ethics, and Governance",
      "Slide 5: Future Outlook and Action Plan"
    ].join("\n");
  }

  if (workflow.includes("agent_frontend")) {
    if (state.lang === "zh") {
      return [
        `任务: ${input}`,
        "输出: 响应式页面骨架",
        "- Hero 主视觉区",
        "- 功能卡片区",
        "- 移动端导航"
      ].join("\n");
    }

    return [
      `Task: ${input}`,
      "Output: Responsive page scaffold",
      "- Hero section",
      "- Feature cards",
      "- Mobile navigation"
    ].join("\n");
  }

  if (workflow.includes("agent_copywriting")) {
    if (state.lang === "zh") {
      return [
        `主题: ${input}`,
        "标题: 用 Agent 协作更快完成创作",
        "副文案: 把想法快速转化为可交付结果。",
        "按钮: 立即运行工作流"
      ].join("\n");
    }

    return [
      `Topic: ${input}`,
      "Headline: Build Faster with Agent Collaboration",
      "Sub-copy: Turn ideas into outputs in minutes.",
      "CTA: Run your workflow now"
    ].join("\n");
  }

  if (state.lang === "zh") {
    return `结果: ${input}，已由 ${workflow.length} 个 Agent 完成。`;
  }

  return `Result for ${input}: completed by ${workflow.length} agent(s).`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function switchLanguage() {
  state.lang = state.lang === "zh" ? "en" : "zh";
  localStorage.setItem("ghostcall.lang", state.lang);

  applyLanguage();
  renderAgentList();
  renderProfile();
  renderWorkflow();
  renderHistory();
}

function switchTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("ghostcall.theme", state.theme);
  applyTheme();
}

function bindEvents() {
  ui.agentList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.dataset.action;
    const id = target.dataset.id;
    if (!action || !id) return;

    if (action === "view") {
      state.selectedAgentId = id;
      renderProfile();
    }

    if (action === "add") {
      addAgentToWorkflow(id);
    }
  });

  ui.workflowList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const removeId = target.dataset.removeId;
    if (removeId) {
      removeAgentFromWorkflow(removeId);
    }
  });

  ui.runTaskBtn.addEventListener("click", runTask);
  ui.resetBtn.addEventListener("click", resetWorkflow);
  ui.langToggle.addEventListener("click", switchLanguage);
  ui.themeToggle.addEventListener("click", switchTheme);
}

function bootstrap() {
  applyLanguage();
  applyTheme();
  renderAgentList();
  renderProfile();
  renderWorkflow();
  renderHistory();
  bindEvents();
}

bootstrap();
