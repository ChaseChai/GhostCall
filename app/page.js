"use client";

import { useMemo, useState, useEffect } from "react";

const AGENTS_INITIAL = [
  {
    id: "openclaw_agent",
    name: { en: "OpenClaw Agent", zh: "OpenClaw Agent" },
    description: {
      en: "Entry agent that orchestrates other agents.",
      zh: "入口编排 Agent，负责协调其他 Agent。"
    },
    tags: ["entry", "orchestration"],
    success_rate: 0.96,
    call_count: 132
  },
  {
    id: "research_agent",
    name: { en: "Research Agent", zh: "研究 Agent" },
    description: {
      en: "Builds structured research notes.",
      zh: "生成结构化研究要点。"
    },
    tags: ["research", "analysis"],
    success_rate: 0.91,
    call_count: 118
  },
  {
    id: "ppt_agent",
    name: { en: "PPT Agent", zh: "PPT Agent" },
    description: {
      en: "Converts notes into presentation text.",
      zh: "将研究结果转成演示文稿文本。"
    },
    tags: ["slides", "output"],
    success_rate: 0.89,
    call_count: 104
  },
  {
    id: "frontend_agent",
    name: { en: "Frontend Agent", zh: "前端 Agent" },
    description: {
      en: "Creates concise UI implementation ideas.",
      zh: "生成简洁的界面实现方案。"
    },
    tags: ["frontend", "ui"],
    success_rate: 0.87,
    call_count: 77
  }
];

const TEXT = {
  en: {
    subtitle: "Agents do not chat. They coordinate.",
    market: "Agent Market",
    marketDesc: "Discover callable agents",
    flow: "Agent Communication Flow",
    flowDesc: "Structured protocol timeline",
    workspace: "Workflow + Result",
    workspaceDesc: "Execution state and final output",
    taskInput: "Task Input",
    run: "Run Task",
    running: "Running",
    workflow: "Current Workflow",
    output: "Final Output",
    history: "History",
    emptyFlow: "No message yet. Run the task.",
    emptyOutput: "No output yet.",
    emptyHistory: "No history yet.",
    successRate: "Success",
    calls: "Calls",
    protocol: "Protocol",
    processing: "processing",
    complete: "Execution completed",
    success: "success",
    fail: "fail",
    inputPlaceholder: "Create a presentation about AI trends"
  },
  zh: {
    subtitle: "Agents 不聊天，只协同。",
    market: "Agent 市场",
    marketDesc: "浏览可调用 Agent",
    flow: "Agent 协作消息流",
    flowDesc: "结构化协议时间线",
    workspace: "工作流与结果",
    workspaceDesc: "执行状态与最终输出",
    taskInput: "任务输入",
    run: "执行任务",
    running: "执行中",
    workflow: "当前工作流",
    output: "最终结果",
    history: "历史记录",
    emptyFlow: "暂无消息，先执行任务。",
    emptyOutput: "暂无结果。",
    emptyHistory: "暂无历史。",
    successRate: "成功率",
    calls: "调用次数",
    protocol: "协议",
    processing: "处理中",
    complete: "执行完成",
    success: "成功",
    fail: "失败",
    inputPlaceholder: "Create a presentation about AI trends"
  }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function nowDate() {
  return new Date().toISOString().slice(0, 19).replace("T", " ");
}

function protocolMessage({ from, to, type, task, result, status }) {
  return { from, to, type, task, result, status };
}

export default function HomePage() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("dark");
  const [agents, setAgents] = useState(AGENTS_INITIAL);
  const [task, setTask] = useState("Create a presentation about AI trends");
  const [messages, setMessages] = useState([]);
  const [statusText, setStatusText] = useState("");
  const [finalOutput, setFinalOutput] = useState("");
  const [history, setHistory] = useState([]);
  const [running, setRunning] = useState(false);

  const t = useMemo(() => TEXT[lang], [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.lang = lang;
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  }, [theme, lang]);

  const getAgentName = (id) => {
    const target = agents.find((a) => a.id === id);
    return target ? target.name[lang] : id;
  };

  const appendMessage = (msg) => {
    setMessages((prev) => [...prev, msg]);
  };

  const increaseCallCount = (ids) => {
    setAgents((prev) =>
      prev.map((agent) => (ids.includes(agent.id) ? { ...agent, call_count: agent.call_count + 1 } : agent))
    );
  };

  const runTask = async () => {
    if (running) return;
    setRunning(true);
    setMessages([]);
    setFinalOutput("");

    const taskText = task.trim() || t.inputPlaceholder;

    const step1 = protocolMessage({
      from: "openclaw_agent",
      to: "research_agent",
      type: "TASK_REQUEST",
      task: taskText,
      result: "",
      status: "pending"
    });
    appendMessage(step1);
    setStatusText(`${getAgentName("research_agent")} ${t.processing}`);
    await sleep(1200);

    const researchResult =
      lang === "zh"
        ? "研究要点: AI趋势、产业应用、风险治理、未来方向"
        : "Research points: AI trends, industry use cases, governance, future direction";

    const step2 = protocolMessage({
      from: "research_agent",
      to: "openclaw_agent",
      type: "TASK_RESPONSE",
      task: taskText,
      result: researchResult,
      status: "success"
    });
    appendMessage(step2);

    const step3 = protocolMessage({
      from: "openclaw_agent",
      to: "ppt_agent",
      type: "FORWARD",
      task: taskText,
      result: researchResult,
      status: "pending"
    });
    appendMessage(step3);
    setStatusText(`${getAgentName("ppt_agent")} ${t.processing}`);
    await sleep(1400);

    const pptOutput =
      lang === "zh"
        ? [
            "Slide 1: AI趋势总览",
            "Slide 2: 关键技术驱动",
            "Slide 3: 典型行业落地",
            "Slide 4: 风险与治理",
            "Slide 5: 行动建议"
          ].join("\n")
        : [
            "Slide 1: AI Trends Overview",
            "Slide 2: Key Technical Drivers",
            "Slide 3: Industry Applications",
            "Slide 4: Risks and Governance",
            "Slide 5: Recommended Actions"
          ].join("\n");

    const step4 = protocolMessage({
      from: "ppt_agent",
      to: "openclaw_agent",
      type: "TASK_RESPONSE",
      task: taskText,
      result: pptOutput,
      status: "success"
    });
    appendMessage(step4);

    setFinalOutput(pptOutput);
    setStatusText(t.complete);
    increaseCallCount(["openclaw_agent", "research_agent", "ppt_agent"]);

    setHistory((prev) => [
      {
        id: `task_${Date.now()}`,
        task: taskText,
        agents: ["openclaw_agent", "research_agent", "ppt_agent"],
        status: "success",
        timestamp: nowDate()
      },
      ...prev
    ]);

    setRunning(false);
  };

  return (
    <main className="min-h-screen grid-bg">
      <div className="mx-auto w-[94vw] max-w-[1400px] py-5">
        <header className="mb-4 flex flex-col gap-3 border-b pb-3 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: "var(--line)" }}>
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rotate-45 border-2" style={{ borderColor: "var(--blue)" }} />
            <div>
              <h1 className="m-0 text-3xl font-semibold tracking-wide">GhostCall</h1>
              <p className="m-0 subtle">{t.subtitle}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              className="btn rounded-full px-3 py-1.5 text-sm"
              onClick={() => setLang((prev) => (prev === "en" ? "zh" : "en"))}
            >
              EN / 中文
            </button>
            <button
              className="btn rounded-full px-3 py-1.5 text-sm"
              onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? "Dark / Light" : "Light / Dark"}
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          <aside className="panel rounded-xl p-4 lg:col-span-3">
            <div className="mb-3">
              <h2 className="m-0 text-base font-semibold">{t.market}</h2>
              <p className="m-0 text-sm subtle">{t.marketDesc}</p>
            </div>
            <div className="grid gap-2">
              {agents.map((agent) => (
                <article key={agent.id} className="rounded-lg border p-3" style={{ borderColor: "var(--line)" }}>
                  <div className="mb-1 flex items-center justify-between gap-2">
                    <h3 className="m-0 text-sm font-semibold">{agent.name[lang]}</h3>
                    <span className="badge rounded-full px-2 py-0.5 text-[11px]">{Math.round(agent.success_rate * 100)}%</span>
                  </div>
                  <p className="m-0 text-xs subtle">{agent.description[lang]}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {agent.tags.map((tag) => (
                      <span key={tag} className="badge rounded-full px-2 py-0.5 text-[10px]">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-[11px] subtle">
                    <span>{t.successRate}: {Math.round(agent.success_rate * 100)}%</span>
                    <span>{t.calls}: {agent.call_count}</span>
                  </div>
                </article>
              ))}
            </div>
          </aside>

          <section className="panel rounded-xl p-4 lg:col-span-5">
            <div className="mb-3">
              <h2 className="m-0 text-base font-semibold">{t.flow}</h2>
              <p className="m-0 text-sm subtle">{t.flowDesc}</p>
            </div>
            <div className="timeline min-h-[520px] space-y-2 pl-4">
              {messages.length === 0 && <p className="text-sm subtle">{t.emptyFlow}</p>}
              {messages.map((msg, idx) => (
                <article key={`${msg.type}_${idx}`} className="relative rounded-lg border p-3" style={{ borderColor: "var(--line)" }}>
                  <span className="timeline-dot absolute -left-[21px] top-5 h-2.5 w-2.5 rounded-full" />
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="accent-blue font-semibold">{msg.from}{" -> "}{msg.to}</span>
                    <span className="badge rounded-full px-2 py-0.5">{msg.type}</span>
                  </div>
                  <pre className="m-0 overflow-x-auto text-xs leading-5" style={{ color: "var(--muted)" }}>
{JSON.stringify(msg, null, 2)}
                  </pre>
                </article>
              ))}
            </div>
          </section>

          <aside className="panel rounded-xl p-4 lg:col-span-4">
            <div className="mb-3">
              <h2 className="m-0 text-base font-semibold">{t.workspace}</h2>
              <p className="m-0 text-sm subtle">{t.workspaceDesc}</p>
            </div>

            <label className="mb-2 block text-sm subtle">{t.taskInput}</label>
            <textarea
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder={t.inputPlaceholder}
              className="mb-2 min-h-24 w-full rounded-lg border p-2 text-sm outline-none"
              style={{ borderColor: "var(--line)", background: "var(--panel)", color: "var(--text)" }}
            />

            <button
              onClick={runTask}
              disabled={running}
              className="btn mb-3 rounded-lg px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-60"
            >
              {running ? t.running : t.run}
            </button>

            <div className="mb-3 rounded-lg border p-3 text-sm" style={{ borderColor: "var(--line)" }}>
              <div className="mb-2 font-semibold">{t.workflow}</div>
              <div className="subtle">Input{" -> "}openclaw_agent{" -> "}research_agent{" -> "}ppt_agent{" -> "}Output</div>
            </div>

            <div className="mb-3 rounded-lg border p-3" style={{ borderColor: "var(--line)" }}>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-semibold text-sm">{t.protocol}</span>
                <span className="text-xs subtle">{running ? <span className="dot-loader">{statusText}</span> : statusText}</span>
              </div>
              <pre className="m-0 min-h-[120px] whitespace-pre-wrap text-xs" style={{ color: "var(--muted)" }}>
{finalOutput || t.emptyOutput}
              </pre>
            </div>

            <div>
              <h3 className="mb-2 mt-0 text-sm font-semibold">{t.history}</h3>
              <div className="max-h-[220px] space-y-2 overflow-auto pr-1">
                {history.length === 0 && <p className="text-sm subtle">{t.emptyHistory}</p>}
                {history.map((item) => (
                  <article key={item.id} className="rounded-lg border p-2 text-xs" style={{ borderColor: "var(--line)" }}>
                    <div className="mb-1 font-semibold">{item.task}</div>
                    <div className="subtle">{item.agents.join(" -> ")}</div>
                    <div className="mt-1 flex items-center justify-between">
                      <span className={item.status === "success" ? "status-success" : "status-fail"}>
                        {item.status === "success" ? t.success : t.fail}
                      </span>
                      <span className="subtle">{item.timestamp}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
