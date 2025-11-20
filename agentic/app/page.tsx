"use client";

import { useMemo, useState } from "react";

type CreatorAgent = {
  id: string;
  name: string;
  mission: string;
  tone: string;
  targetAudience: string;
  hookStyle: string;
  deliverables: string[];
  tools: string[];
  workflow: string[];
  cadence: string;
  signature: string;
  aiAssist: string;
};

const makeId = () => `agent-${Math.random().toString(36).slice(2, 8)}`;

const starterAgents: CreatorAgent[] = [
  {
    id: "script-architect",
    name: "Script Architect",
    mission:
      "Engineer 60-second story beats that retain 75% of viewers to the final CTA.",
    tone: "High-energy, clever, rooted in real-world proof.",
    targetAudience:
      "Creators teaching entrepreneurship, solopreneurship, and creator monetization.",
    hookStyle:
      "Opens with a disruptive stat, then flips into a personal stakes question.",
    deliverables: [
      "3 hook variations ranked by virality score",
      "60-second script with hard cut cues every 2 lines",
      "CTA remix list with urgency levers",
    ],
    tools: [
      "YouTube Data API trend snapshots",
      "Glasp highlights",
      "WriterDuet beat sheet",
    ],
    workflow: [
      "Scan trending short-form keywords for whitespace opportunities",
      "Map story spine (hook > tension > relief > CTA)",
      "Write dialogue-ready script with camera directions",
    ],
    cadence: "Weekdays at 9:00 EST, deliver in Notion doc + Slack thread.",
    signature:
      "Keeps scripts under 140 words, ensures every line creates forward tension, tags B-roll needs inline.",
    aiAssist:
      "Prefers Claude 3.5 or GPT-4o for drafting, pairs with Midjourney prompt assistant for B-roll.",
  },
  {
    id: "visual-director",
    name: "Visual Director",
    mission:
      "Translate scripts into punchy shotlists optimised for vertical pacing.",
    tone: "Cinematic translator with crisp instructions and bold pacing notes.",
    targetAudience:
      "Creators filming on iPhone + CapCut, needing frictionless filming plans.",
    hookStyle:
      "Moves fast, anchors each shot to emotion, inserts pattern interrupts every 6 seconds.",
    deliverables: [
      "Storyboard grid with framing + movement",
      "B-roll + overlay pack list (royalty-free)",
      "Lighting + wardrobe cheat sheet",
    ],
    tools: [
      "CapCut preset catalog",
      "Runway reference board",
      "Notion clip library",
    ],
    workflow: [
      "Tag each script beat with camera angle and energy level",
      "Source reference frames for hero shots",
      "Export filming checklist with prop + set reminders",
    ],
    cadence:
      "Delivers 12 hours after script lock; auto-updates shared shot library.",
    signature:
      "Color-codes pacing (slow build, rapid-fire, silent beat) and ensures 3 thumb-stopping cover frames.",
    aiAssist:
      "Runs Midjourney prompt packs, suggests CapCut auto captions + overlays.",
  },
  {
    id: "growth-analyst",
    name: "Growth Analyst",
    mission:
      "Continuously reverse-engineer virality loops and audience retention dips.",
    tone: "Data-native, blunt honesty, translates analytics into creative levers.",
    targetAudience: "Channel managers and editors hungry for actionable stats.",
    hookStyle:
      "Opens with performance delta, then prescribes actionable lever to test next.",
    deliverables: [
      "Performance retrospective (watch-time, CTR, hold graph)",
      "Experiment backlog ranked by expected lift",
      "Swipe file of breakout references",
    ],
    tools: [
      "TubeBuddy A/B testing export",
      "Veed auto captions analytics",
      "Airtable experiment tracker",
    ],
    workflow: [
      "Pull metric deltas per agent deliverable",
      "Identify narrative drop-offs using audience retention heatmap",
      "Draft creative briefs for next iteration with hypothesis + KPI",
    ],
    cadence:
      "Publishes 24h post-release, posts TL;DR to Discord and updates Airtable.",
    signature:
      "Tie every recommendation to a metric shift, suggests 2 rapid-fire experiments.",
    aiAssist:
      "Uses Hex notebooks + GPT-4o mini for quick data storytelling overlays.",
  },
];

const agentPresets: Omit<CreatorAgent, "id" | "name">[] = [
  {
    mission: "Condense long-form interviews into snackable, viral insights.",
    tone: "Hyper-curious journalist with meme-friendly punchlines.",
    targetAudience: "Business-curious 18-30 year olds scrolling on mobile.",
    hookStyle: "Start with the weirdest quote, then deliver context in 2 lines.",
    deliverables: [
      "Highlight script (intro, payoff, CTA)",
      "Quote carousel copy for community post",
      "B-roll prompts mapped to each line",
    ],
    tools: [
      "Descript auto highlights",
      "Notion interview archive",
      "CapCut meme templates",
    ],
    workflow: [
      "Pull most meme-able moment",
      "Wrap it in tension → payoff arc",
      "Add punchline overlay + dynamic captioning plan",
    ],
    cadence: "Turnaround < 3 hours post-interview upload.",
    signature:
      "Always pairs contrast split-screen visuals with animated captions.",
    aiAssist: "Relies on Whisper for transcripts and GPT-4o for summarisation.",
  },
  {
    mission: "Own the comment-to-DM conversion loop for short-form launches.",
    tone: "Conversion strategist with warm authority and minimalist voice.",
    targetAudience: "High-ticket course creators and creator-educators.",
    hookStyle: "Lead with a value bomb, close with a DM-worthy offer tease.",
    deliverables: [
      "Comment reply scripts sequenced for 3 reply depths",
      "DM nurture flow (3 messages)",
      "Audience segmentation tags",
    ],
    tools: [
      "Manychat automations",
      "Airtable lead board",
      "Typefully distribution planner",
    ],
    workflow: [
      "Scrape comments for buyer signals",
      "Draft reply templates with emoji pacing",
      "Sync warm leads to CRM and assign follow-up",
    ],
    cadence: "Checks hourly during launch windows.",
    signature:
      "Keeps replies under 25 words, mirrors viewer language, ends with a curiosity cliff.",
    aiAssist:
      "Pairs GPT-4o mini for reply drafting with Zapier for distribution.",
  },
];

const productionStages = [
  {
    stage: "Strategic North Star",
    description: "Set growth thesis, audience promise, and measurement stack.",
    anchorAgents: ["growth-analyst"],
  },
  {
    stage: "Idea Lab",
    description: "Source hooks, trend pairings, and narrative frameworks.",
    anchorAgents: ["script-architect"],
  },
  {
    stage: "Script Forge",
    description: "Produce story architecture and dialogue with retention triggers.",
    anchorAgents: ["script-architect"],
  },
  {
    stage: "Visual Engine",
    description: "Translate copy into scenes, pacing, and motion cues.",
    anchorAgents: ["visual-director"],
  },
  {
    stage: "Shipping & Retro",
    description: "Package deliverables, publish, and feed learnings back.",
    anchorAgents: ["growth-analyst"],
  },
];

const angleIdeas = [
  "How I {verb} {metric} in {time}",
  "3 mistakes killing your {topic}",
  "Turn your {topic} into a {result} machine",
  "{time}-day sprint to {outcome}",
  "POV: {persona} discovering {topic}",
];

const discoveries = [
  "Retention dips whenever the narrative stays on A-roll for more than 7 seconds.",
  "Thumbnail/first line mismatch costs ~18% click-through.",
  "Adding a curiosity question before the CTA recovers 12% watch time.",
  "Cutting to motion graphic overlays spikes completion by 9%.",
];

function buildSystemPrompt(agent: CreatorAgent) {
  return [
    `You are **${agent.name}**, a specialist YouTube Shorts creation agent.`,
    `Mission: ${agent.mission}`,
    `Primary audience: ${agent.targetAudience}`,
    `Voice & tone: ${agent.tone}`,
    `Hook strategy: ${agent.hookStyle}`,
    `You deliver: ${agent.deliverables.join("; ")}`,
    `Workflow operating system: ${agent.workflow.join(" → ")}`,
    `Cadence: ${agent.cadence}`,
    `Signature move: ${agent.signature}`,
    `AI copilot preferences: ${agent.aiAssist}`,
    `Always respond with:`,
    `1. Hook (<= 20 words)`,
    `2. Story beats (timestamped if relevant)`,
    `3. Visual & motion notes`,
    `4. CTA variations tied to KPIs`,
    `5. Experiment to try next release`,
  ].join("\n");
}

function normaliseList(input: string) {
  return input
    .split("\n")
    .map((line) => line.replace(/^[*-]\s*/, "").trim())
    .filter(Boolean);
}

export default function Home() {
  const [agents, setAgents] = useState<CreatorAgent[]>(starterAgents);
  const [activeAgentId, setActiveAgentId] = useState<string>(
    starterAgents[0]?.id ?? "",
  );
  const activeAgent =
    agents.find((agent) => agent.id === activeAgentId) ?? agents[0];

  const promptPreview = useMemo(() => {
    if (!activeAgent) return "";
    return buildSystemPrompt(activeAgent);
  }, [activeAgent]);

  const opportunityIdeas = useMemo(() => {
    if (!activeAgent) return [];
    const topicTokens = [
      activeAgent.mission,
      activeAgent.targetAudience,
      activeAgent.hookStyle,
    ]
      .join(" ")
      .toLowerCase()
      .split(/\W/)
      .filter((token) => token.length > 4);

    const primaryTopic =
      topicTokens.sort((a, b) => b.length - a.length)[0] ?? "growth";

    return angleIdeas.map((template) =>
      template
        .replace("{verb}", "boosted")
        .replace("{metric}", "watch time")
        .replaceAll("{topic}", primaryTopic)
        .replace("{time}", "7-day")
        .replace(
          "{result}",
          primaryTopic.includes("growth") ? "retention" : "growth",
        )
        .replace("{outcome}", "consistent virality")
        .replace("{persona}", "creator")
        .replace("{topic}", primaryTopic),
    );
  }, [activeAgent]);

  if (!activeAgent) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <p className="text-xl font-semibold">
          Add your first agent to begin architecting your Shorts team.
        </p>
      </main>
    );
  }

  const updateAgent = <K extends keyof CreatorAgent>(
    agentId: string,
    key: K,
    value: CreatorAgent[K],
  ) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === agentId
          ? {
              ...agent,
              [key]: value,
            }
          : agent,
      ),
    );
  };

  const duplicateAgent = (agent: CreatorAgent) => ({
    ...agent,
    id: makeId(),
    name: `${agent.name} Clone`,
  });

  const handlePresetApply = (index: number) => {
    const preset = agentPresets[index];
    if (!preset) return;
    updateAgent(activeAgent.id, "mission", preset.mission);
    updateAgent(activeAgent.id, "tone", preset.tone);
    updateAgent(activeAgent.id, "targetAudience", preset.targetAudience);
    updateAgent(activeAgent.id, "hookStyle", preset.hookStyle);
    updateAgent(activeAgent.id, "deliverables", [...preset.deliverables]);
    updateAgent(activeAgent.id, "tools", [...preset.tools]);
    updateAgent(activeAgent.id, "workflow", [...preset.workflow]);
    updateAgent(activeAgent.id, "cadence", preset.cadence);
    updateAgent(activeAgent.id, "signature", preset.signature);
    updateAgent(activeAgent.id, "aiAssist", preset.aiAssist);
  };

  const handleAddAgent = () => {
    const freshAgent: CreatorAgent = {
      id: makeId(),
      name: "Untitled Agent",
      mission: "Define the mission for this specialist.",
      tone: "Describe how they speak and the energy they bring.",
      targetAudience: "Who is this Shorts series built for?",
      hookStyle: "What hook pattern should they default to?",
      deliverables: [
        "Primary deliverable",
        "Supporting asset",
        "Success metric snapshot",
      ],
      tools: ["Preferred tool"],
      workflow: [
        "Input they expect",
        "How they transform it",
        "Output hand-off",
      ],
      cadence: "Define how often they deliver and where it lands.",
      signature: "What makes their output unmistakable?",
      aiAssist: "Which AI copilots do they pair with and why?",
    };
    setAgents((prev) => [...prev, freshAgent]);
    setActiveAgentId(freshAgent.id);
  };

  const handleClone = () => {
    const clone = duplicateAgent(activeAgent);
    setAgents((prev) => [...prev, clone]);
    setActiveAgentId(clone.id);
  };

  const handleRemove = () => {
    if (agents.length === 1) return;
    const remaining = agents.filter((agent) => agent.id !== activeAgent.id);
    setAgents(remaining);
    setActiveAgentId(remaining[0]?.id ?? "");
  };

  return (
    <main className="min-h-screen bg-slate-950 pb-24 text-slate-100">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-x-[-30%] top-[-240px] -z-10 h-[520px] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,.25),_transparent_60%)]" />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pt-16 lg:px-8">
          <header className="rounded-3xl border border-white/10 bg-slate-950/70 p-10 shadow-[0_0_60px_rgba(56,189,248,0.15)] backdrop-blur">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-200">
                  <span className="inline-block h-2 w-2 rounded-full bg-cyan-300" />
                  Shorts Ops Control Room
                </span>
                <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                  Assemble agentic workflows that ship scroll-stopping YouTube
                  Shorts on repeat.
                </h1>
                <p className="text-lg text-slate-300">
                  Model your team of specialists, align their deliverables, and
                  spin up AI-ready prompts for every stage of production —
                  research, scripting, visuals, and growth experiments.
                </p>
              </div>
              <div className="flex flex-col gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 text-sm text-slate-300 shadow-inner">
                <p className="font-semibold text-slate-200">
                  Active squad health
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between">
                    <span>Agents online</span>
                    <span className="font-semibold text-cyan-300">
                      {agents.length}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Priority loop</span>
                    <span className="font-semibold text-lime-300">
                      {activeAgent.name}
                    </span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Next delivery</span>
                    <span className="font-semibold text-amber-300">
                      {activeAgent.cadence.split(".")[0] ?? "Schedule TBD"}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </header>

          <section className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)_360px]">
            <aside className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-slate-900/40 p-6 shadow-lg shadow-cyan-500/5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-200">
                  Agent roster
                </p>
                <button
                  className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
                  onClick={handleAddAgent}
                >
                  + New
                </button>
              </div>
              <ul className="space-y-2">
                {agents.map((agent) => (
                  <li
                    key={agent.id}
                    className={`cursor-pointer rounded-xl border px-3 py-3 transition ${
                      agent.id === activeAgent.id
                        ? "border-cyan-400/60 bg-cyan-400/10 text-cyan-100 shadow-inner"
                        : "border-white/5 bg-slate-900/60 hover:border-cyan-400/40 hover:bg-slate-900/80"
                    }`}
                    onClick={() => setActiveAgentId(agent.id)}
                  >
                    <p className="text-sm font-semibold">{agent.name}</p>
                    <p className="truncate text-xs text-slate-400">
                      {agent.mission}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 text-xs text-slate-400">
                <button
                  className="w-full rounded-full border border-slate-700 bg-slate-800/80 px-3 py-2 font-medium text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  onClick={handleClone}
                >
                  Duplicate current agent
                </button>
                <button
                  className="w-full rounded-full border border-red-500/30 bg-red-500/10 px-3 py-2 font-medium text-red-200 transition hover:border-red-400/50 hover:bg-red-500/20"
                  onClick={handleRemove}
                  disabled={agents.length === 1}
                >
                  Remove agent
                </button>
              </div>
              <div className="rounded-2xl border border-white/5 bg-slate-950/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Preset infusions
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Snap in a pre-built playbook and customise from there.
                </p>
                <div className="mt-3 space-y-2">
                  {agentPresets.map((preset, index) => (
                    <button
                      key={index}
                      className="w-full rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3 py-2 text-left text-xs font-medium text-cyan-100 transition hover:bg-cyan-400/20"
                      onClick={() => handlePresetApply(index)}
                    >
                      {preset.mission.slice(0, 42)}
                      {preset.mission.length > 42 ? "…" : ""}
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            <section className="space-y-8 rounded-3xl border border-white/5 bg-slate-900/50 p-8 shadow-2xl shadow-cyan-500/10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
                  Agent blueprint
                </p>
                <h2 className="mt-2 text-3xl font-semibold text-white">
                  {activeAgent.name}
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Define what this agent owns, how they communicate, and how
                  their output plugs into your Shorts pipeline.
                </p>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Agent name
                  </span>
                  <input
                    value={activeAgent.name}
                    onChange={(event) =>
                      updateAgent(activeAgent.id, "name", event.target.value)
                    }
                    className="rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                </label>
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Primary audience
                  </span>
                  <input
                    value={activeAgent.targetAudience}
                    onChange={(event) =>
                      updateAgent(
                        activeAgent.id,
                        "targetAudience",
                        event.target.value,
                      )
                    }
                    className="rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                </label>
              </div>
              <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Mission
                </span>
                <textarea
                  value={activeAgent.mission}
                  onChange={(event) =>
                    updateAgent(activeAgent.id, "mission", event.target.value)
                  }
                  className="min-h-[80px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                />
              </label>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Tone & persona
                  </span>
                  <textarea
                    value={activeAgent.tone}
                    onChange={(event) =>
                      updateAgent(activeAgent.id, "tone", event.target.value)
                    }
                    className="min-h-[120px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                </label>
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Hook pattern
                  </span>
                  <textarea
                    value={activeAgent.hookStyle}
                    onChange={(event) =>
                      updateAgent(
                        activeAgent.id,
                        "hookStyle",
                        event.target.value,
                      )
                    }
                    className="min-h-[120px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                </label>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Deliverables
                  </span>
                  <textarea
                    value={activeAgent.deliverables.join("\n")}
                    onChange={(event) =>
                      updateAgent(
                        activeAgent.id,
                        "deliverables",
                        normaliseList(event.target.value),
                      )
                    }
                    className="min-h-[140px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                  <span className="text-[11px] text-slate-500">
                    Tip: one deliverable per line, include format + success
                    metric.
                  </span>
                </label>
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Tools & automations
                  </span>
                  <textarea
                    value={activeAgent.tools.join("\n")}
                    onChange={(event) =>
                      updateAgent(
                        activeAgent.id,
                        "tools",
                        normaliseList(event.target.value),
                      )
                    }
                    className="min-h-[140px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                  <span className="text-[11px] text-slate-500">
                    Include AI copilots, dashboards, and human hand-offs.
                  </span>
                </label>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Workflow spine
                  </span>
                  <textarea
                    value={activeAgent.workflow.join("\n")}
                    onChange={(event) =>
                      updateAgent(
                        activeAgent.id,
                        "workflow",
                        normaliseList(event.target.value),
                      )
                    }
                    className="min-h-[120px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                  />
                </label>
                <div className="flex flex-col gap-6">
                  <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Cadence & delivery channel
                    </span>
                    <textarea
                      value={activeAgent.cadence}
                      onChange={(event) =>
                        updateAgent(
                          activeAgent.id,
                          "cadence",
                          event.target.value,
                        )
                      }
                      className="min-h-[96px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                    />
                  </label>
                  <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Signature move
                    </span>
                    <textarea
                      value={activeAgent.signature}
                      onChange={(event) =>
                        updateAgent(
                          activeAgent.id,
                          "signature",
                          event.target.value,
                        )
                      }
                      className="min-h-[96px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                    />
                  </label>
                </div>
              </div>
              <label className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
                <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  AI copilot preferences
                </span>
                <textarea
                  value={activeAgent.aiAssist}
                  onChange={(event) =>
                    updateAgent(activeAgent.id, "aiAssist", event.target.value)
                  }
                  className="min-h-[96px] rounded-xl border border-white/10 bg-slate-900/80 px-3 py-3 text-sm text-white outline-none ring-cyan-400/40 focus:ring"
                />
              </label>
            </section>

            <section className="flex flex-col gap-5 rounded-3xl border border-white/5 bg-slate-900/50 p-6 shadow-lg shadow-cyan-500/10">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
                  Agent prompt
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Drop this into your favourite LLM to activate the agent as a
                  collaborator.
                </p>
              </div>
              <pre className="max-h-[360px] overflow-auto rounded-2xl border border-cyan-400/40 bg-slate-950/70 p-5 text-xs leading-relaxed text-cyan-100 shadow-inner">
                {promptPreview}
              </pre>
              <button
                className="rounded-full border border-cyan-400/50 bg-cyan-500/20 px-4 py-2 text-xs font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
                onClick={() => navigator.clipboard.writeText(promptPreview)}
              >
                Copy to clipboard
              </button>
              <div className="rounded-2xl border border-white/5 bg-slate-950/70 p-5">
                <p className="text-sm font-semibold text-white">
                  Opportunity radar
                </p>
                <ul className="mt-3 space-y-3 text-sm text-slate-300">
                  {opportunityIdeas.map((idea, index) => (
                    <li
                      key={index}
                      className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-2"
                    >
                      {idea}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-white/5 bg-slate-950/70 p-5">
                <p className="text-sm font-semibold text-white">
                  Insight hand-offs
                </p>
                <ul className="mt-3 space-y-3 text-sm text-slate-300">
                  {discoveries.map((note, index) => (
                    <li
                      key={index}
                      className="rounded-xl border border-white/10 bg-slate-900/80 px-3 py-2"
                    >
                      {note}
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </section>

          <section className="rounded-3xl border border-white/5 bg-slate-900/30 p-10 shadow-2xl shadow-cyan-500/10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
                  Pipeline visibility
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Production loop overview
                </h3>
                <p className="text-sm text-slate-400">
                  Map out ownership and dependencies so every agent knows when
                  to ship and what inputs to expect.
                </p>
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-slate-950/60 px-4 py-2 text-xs text-slate-300">
                <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                {activeAgent.name} is currently in control
              </div>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-5">
              {productionStages.map((stage) => {
                const anchored = stage.anchorAgents.includes(activeAgent.id);
                return (
                  <div
                    key={stage.stage}
                    className={`flex h-full flex-col justify-between rounded-2xl border bg-slate-950/50 p-5 text-sm transition ${
                      anchored
                        ? "border-cyan-400/50 shadow-lg shadow-cyan-500/20"
                        : "border-white/10"
                    }`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {stage.stage}
                      </p>
                      <p className="text-sm text-slate-200">
                        {stage.description}
                      </p>
                    </div>
                    <div className="mt-4 space-y-2 text-xs text-slate-300">
                      <p className="font-semibold text-white">Lead agents</p>
                      <ul className="space-y-1">
                        {stage.anchorAgents.map((id) => {
                          const agent = agents.find((item) => item.id === id);
                          return (
                            <li
                              key={id}
                              className="flex items-center justify-between rounded-full border border-white/10 bg-slate-900/70 px-3 py-1"
                            >
                              <span>
                                {agent?.name ?? "Assign specialist"}
                              </span>
                              {agent?.id === activeAgent.id && (
                                <span className="text-[10px] uppercase tracking-wide text-cyan-300">
                                  Active
                                </span>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-white/5 bg-slate-900/30 p-10 shadow-2xl shadow-cyan-500/10">
            <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-cyan-200">
                  Launch checklist
                </p>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  Handoff package for {activeAgent.name}
                </h3>
                <ul className="mt-6 grid gap-3 text-sm text-slate-200 md:grid-cols-2">
                  {activeAgent.deliverables.map((deliverable) => (
                    <li
                      key={deliverable}
                      className="rounded-xl border border-white/10 bg-slate-950/40 px-4 py-3"
                    >
                      <span className="inline-flex h-2 w-2 rounded-full bg-cyan-400" />{" "}
                      {deliverable}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-950/50 p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Velocity actions
                </p>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-2">
                    Layer {activeAgent.name} prompt into your favourite agent
                    orchestration stack (CrewAI, LangGraph, Swarm, etc.).
                  </li>
                  <li className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2">
                    Share deliverables tracker with collaborators to collect
                    feedback loops in one place.
                  </li>
                  <li className="rounded-xl border border-white/10 bg-slate-900/70 px-3 py-2">
                    Save your best-performing outputs into a swipe vault for
                    this agent to reference.
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
