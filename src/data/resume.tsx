import { Icons } from "@/components/icons";
import {
  BriefcaseBusinessIcon,
  FolderGit2Icon,
  GitPullRequestIcon,
  HomeIcon,
  RocketIcon,
} from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Java } from "@/components/ui/svgs/java";
import { Typescript } from "@/components/ui/svgs/typescript";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Docker } from "@/components/ui/svgs/docker";
import {
  AntigravityIcon,
  CodexIcon,
  OrcaIcon,
  PiIcon,
  T3CodeIcon,
} from "@/components/ui/svgs/agent-icons";

export const DATA = {
  name: "Snow7_",
  initials: "S7",
  url: "https://snow7-g.github.io",
  location: "中国 · 天津",
  locationLink: "https://github.com/Snow7-G",
  description:
    "AI Agent 系统与工具链开发者，聚焦本地记忆架构、Skill 路由仿真与大模型工程落地。\n研究各种开源项目，对 Claude Agent SDK、Pi Agent 的设计与架构颇有研究。\n最擅长 Agent 的 Memory 设计与 RSI 软资产的进化。\n干净的上下文 = 能力提升。",
  summary:
    "就读于天津工业大学（Tiangong University）。认为在模型能力逐步提升之后，**Agentic 化是大势所趋**——Harness 不仅要做薄，更要像 Pi、dsh 一样走向**模块化、Plugin 化**，不应拘泥于传统 LangChain 系框架。\n\n同时担任 **LangChain4j 项目 `agentic` 板块核心贡献者**，持续在 GitHub 构建 AI Agent 核心基础设施、开发者效率工具与大模型评测复现项目，代表作包括无损会话记忆与 RSI 知识图谱代理外壳 [Qi](https://github.com/Snow7-G/Qi)、本地只读积分统计插件 [wb-credits](https://github.com/Snow7-G/wb-credits)（11★）以及 Skill 冲突仿真工具 [SkillSeam](https://github.com/Snow7-G/SkillSeam)。",
  avatarUrl: "/me.png",
  skills: [
    { name: "TypeScript", icon: Typescript },
    { name: "Python", icon: Python },
    { name: "Java", icon: Java },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "React", icon: ReactLight },
    { name: "Node.js", icon: Nodejs },
    { name: "Docker", icon: Docker },
  ],
  agents: [
    {
      name: "Antigravity",
      url: "https://antigravity.google",
      tagline: "Google Agentic 开发平台",
      icon: AntigravityIcon,
    },
    {
      name: "Codex",
      url: "https://github.com/openai/codex",
      tagline: "OpenAI 终端编程 Agent CLI",
      icon: CodexIcon,
    },
    {
      name: "Pi",
      url: "https://github.com/earendil-works/pi",
      tagline: "极简模块化 Coding Agent 核心",
      icon: PiIcon,
    },
    {
      name: "T3Code",
      url: "https://t3.codes",
      tagline: "开源多 Agent 统一控制面",
      icon: T3CodeIcon,
    },
    {
      name: "Orca",
      url: "https://onorca.dev",
      tagline: "Worktree 隔离的多 Agent 编排环境",
      icon: OrcaIcon,
    },
  ],
  navbar: [
    { href: "#hero", icon: HomeIcon, label: "首页" },
    { href: "#work", icon: BriefcaseBusinessIcon, label: "实习经历" },
    { href: "#contributions", icon: GitPullRequestIcon, label: "开源贡献" },
    { href: "#projects", icon: FolderGit2Icon, label: "开源项目" },
    { href: "#production", icon: RocketIcon, label: "落地项目" },
  ],
  contact: {
    email: "3539832429@qq.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Snow7-G",
        icon: Icons.github,
        navbar: true,
      },
      email: {
        name: "发送邮件",
        url: "mailto:3539832429@qq.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "第四范式",
      englishName: "4Paradigm",
      initials: "4P",
      href: "https://www.4paradigm.com/",
      badges: ["OpenClaw", "agents.md", "数字员工集群", "7×24 保活"],
      location: "北京",
      title: "智能体搭建实习生",
      logoUrl: "",
      start: "2026.08",
      end: "2026.10",
      description:
        "面向企业级 AI Agent 平台，以 OpenClaw 生态的「数字员工 / 数字分身」形态为行业客户交付智能体集群。",
      highlights: [
        "【核心职责】参与数字员工（AI Agent）集群的规模化落地，基于 agents.md 定义智能体的角色边界、工具声明与行为规范，跟进需求对齐 → 行为调试 → 上线巡检的全生命周期交付。",
        "【技术攻关】聚焦多轮任务输出一致性与长时运行稳定性：持续调优智能体行为表现，配置心跳保活机制并处理异常掉线与会话恢复，同时将排障经验沉淀为团队可复用的 agents.md 编写与调试规范。",
        "【量化产出】累计完成 30+ 个业务智能体的配置、调优与在线保活，实际交付覆盖 10+ 个真人 IP，保障数字员工集群 7×24 稳定可用。",
      ],
    },
    {
      company: "jolaris.ai",
      englishName: "Jolaris",
      initials: "JL",
      href: "https://jolaris.ai",
      badges: ["B端通用 Agent", "AI Memory", "软资产 RSI", "多模型组合", "后端开发"],
      location: "上海",
      title: "AI 实习生",
      logoUrl: "",
      start: "2026.10",
      end: "至今",
      description:
        "面向 B 端场景的通用 AI Agent 研究与工程开发，聚焦 AI Memory、Harness 软资产 RSI、多模型协同与后端服务落地。",
      highlights: [
        "【核心职责】参与 B 端通用 Agent 的研究与开发，主要负责 AI Memory 的设计与研发、Harness 软资产的 RSI（自演化）机制建设、多模型组合能力提升及部分后端开发工作。",
        "【技术攻关】围绕 Memory 的「记得住、做得准」两大核心问题，调研 Mem0、Gravity、Pi、Claude Code 等标杆开源方案，自主设计一套 Memory 系统——打通压缩摘要与跨 Session 长期记忆的读路径与写路径，确保只向模型注入最简洁、最干净的上下文。",
        "【量化产出】① 探索多模型组合增益，研发出多个 100B 以下模型组合方案，在 AutomationBench、Terminal-Bench 等主流 Benchmark 上表现超越 Opus 5.5；② 独立交付完整后端模块（10 个接口），闭环走完需求评审 → 接口协议 → 开发 → 模块测试 → 联调 → 验收测试全流程；③ 完成 Agent Memory 系统开发，实现超长对话不失忆与跨 Session 经验沉淀。",
      ],
    },
  ],

  contributions: [
    {
      repo: "langchain4j/langchain4j",
      projectName: "LangChain4j",
      stars: "13.5k",
      role: "agentic 板块核心贡献者",
      period: "2026.08 - 2026.10",
      repoUrl: "https://github.com/langchain4j/langchain4j",
      prsUrl:
        "https://github.com/langchain4j/langchain4j/pulls?q=is%3Apr+author%3ASnow7-G",
      docsUrl: "https://docs.langchain4j.dev",
      image: "/projects/langchain4j-agentic.svg",
      summary:
        "JVM 生态主流大模型框架（13.5k+ ★）`agentic` 板块核心贡献者：主导 Supervisor Agent Cards 渲染修复、MCP 参数推导与 Micrometer 指标体系建设。",
      technologies: ["Java", "LangChain4j", "Agentic", "MCP", "Micrometer"],
      prs: [
        {
          number: "#6392",
          module: "agentic",
          title: "fix(agentic): render non-class argument types in supervisor agent cards",
          summary: "修复 Supervisor Agent Cards 中非类泛型/复合参数类型的渲染异常，完善多智能体编排元数据展示。",
          url: "https://github.com/langchain4j/langchain4j/pull/6392",
          date: "2026.09",
        },
        {
          number: "#6240",
          module: "agentic / MCP",
          title: "Fix MCP agent argument type derivation",
          summary: "修复 MCP Agent 工具调用中的参数类型推导问题，提升跨协议工具挂载的稳定性。",
          url: "https://github.com/langchain4j/langchain4j/pull/6240",
          date: "2026.09",
        },
        {
          number: "#6586",
          module: "micrometer-metrics",
          title: "feat(micrometer-metrics): add EmbeddingModel metrics listener",
          summary: "为 EmbeddingModel 新增 Micrometer 指标监听器，补齐向量化链路的可观测能力。",
          url: "https://github.com/langchain4j/langchain4j/pull/6586",
          date: "2026.10",
        },
        {
          number: "#6472",
          module: "micrometer-metrics",
          title: "feat(micrometer-metrics): record chat operation duration",
          summary: "实现 Chat 操作耗时指标采集，支持生产环境 LLM 调用延迟分析与监控告警。",
          url: "https://github.com/langchain4j/langchain4j/pull/6472",
          date: "2026.10",
        },
      ],
    },
  ],

  education: [
    {
      school: "天津工业大学",
      englishName: "Tiangong University",
      href: "https://www.tiangong.edu.cn/",
      degree: "本科 · 大三在读",
      logoUrl: "",
      start: "大三",
      end: "在读",
    },
  ],

  projects: [
    {
      title: "Qi",
      href: "https://github.com/Snow7-G/Qi",
      dates: "2026.12 · Flagship",
      active: true,
      featured: true,
      mediaFit: "cover" as const,
      description:
        "本地优先的编程 Agent 桌面外壳，零侵入扩展底层核心。将单会话无损记忆与跨会话软资产自演化（RSI）彻底解耦，以 **Dreaming** 离线整理的形式持续重写轻读知识图谱，通过增量记忆账本与全本地检索，在零外部服务、零在线模型开销下解决长对话失忆与跨会话经验复用。",
      technologies: [
        "TypeScript",
        "Electron",
        "SQLite WAL",
        "ONNX E5",
        "Ollama",
        "RSI Knowledge Graph",
      ],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Snow7-G/Qi",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/qi-poster.png",
      video: "",
    },
    {
      title: "SkillSeam",
      href: "https://snow7-g.github.io/SkillSeam/?lang=zh-CN",
      dates: "2026.09 - 2026.10 · ★ 3",
      active: true,
      featured: true,
      mediaFit: "contain" as const,
      description:
        "面向 Claude Code、Codex 等 `SKILL.md` 运行时的 **Skill 触发仿真与冲突检测工具**。在用户真正踩坑前模拟 Agent 如何挑选 Skill、定位哪两个技能在“抢任务”，内置 Web 交互式图谱与 133 项自动化测试。",
      technologies: [
        "Python",
        "Agent Skills",
        "SKILL.md",
        "Simulation",
        "GitHub Pages",
      ],
      links: [
        {
          type: "在线演示",
          href: "https://snow7-g.github.io/SkillSeam/?lang=zh-CN",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "GitHub",
          href: "https://github.com/Snow7-G/SkillSeam",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/skillseam.svg",
      video: "",
    },
    {
      title: "wb-credits",
      href: "https://github.com/Snow7-G/wb-credits",
      dates: "2026.09 - 2026.11 · ★ 11",
      active: true,
      featured: false,
      mediaFit: "contain" as const,
      description:
        "WorkBuddy 桌面端插件：按**单次会话**聚合统计积分消耗、缓存命中率与 Token 拆分，全程本地只读不联网，提供深浅色自适应 SVG 报告卡片。",
      technologies: ["Python", "WorkBuddy", "CLI", "Local-First"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Snow7-G/wb-credits",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/wb-credits.svg",
      video: "",
    },
    {
      title: "4Qi-skill",
      href: "https://github.com/Snow7-G/4Qi-skill",
      dates: "2026.11 · v0.3",
      active: true,
      featured: false,
      mediaFit: "contain" as const,
      description:
        "面向计算机学生与开发者的开源项目速读 Skill（`oss-quick-brief`）：3 分钟讲透任意 GitHub 项目的定位、核心架构与上手路径，兼容多款 Agent 运行时。",
      technologies: ["Agent Skill", "Antigravity", "Codex", "OSS"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Snow7-G/4Qi-skill",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/4qi-skill.svg",
      video: "",
    },
    {
      title: "pressure-paper-outcomes",
      href: "https://github.com/Snow7-G/pressure-paper-outcomes",
      dates: "2026.10 · Research",
      active: true,
      featured: false,
      mediaFit: "contain" as const,
      description:
        "预印本论文 *Task Instructions and Grounded Refusal* 的实验复现仓库，开放两领域 1,440 轮难例输出、确定性判定脚本与 Bootstrap 统计审计工具。",
      technologies: ["Python", "NumPy", "LLM Eval", "Reproducibility"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/Snow7-G/pressure-paper-outcomes",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/pressure-paper.svg",
      video: "",
    },
  ],

  productionProject: {
    status: "真实落地 · 实体机器人导诊",
    title: "眼科连续导诊服务",
    period: "2026 · 医疗场景落地",
    role: "导诊 Agent 后端研发",
    repoUrl: "https://github.com/dognhakj/gcmw",
    image: "/projects/ophthalmology-triage.jpg",
    summary:
      "面向眼科医院实体机器人打造的连续导诊智能体系统，打通「问询 → 安排 → 宣教 → 引路 → 人工接手」五段闭环。",
    metrics: [
      { label: "导诊链路", value: "5 段连续闭环" },
      { label: "安全机制", value: "证据强约束 + 门禁" },
      { label: "测试覆盖", value: "38 套测试套件" },
    ],
    highlights: [
      "【核心职责】负责后端导诊 Agent 运行时与编排研发（Manager + MedicalQA + Verifier），搭建模型网关、白名单工具网关与 SSE 流式/鉴权服务，接入知识库、科室医生与短时记忆查询。",
      "【技术攻关】设计医疗防幻觉与安全隔离机制：眼科问题强制只查已审核知识库并校验溯源引用，无证据直接拒答不编造；儿童科普走独立通道并统一经过隐私/红线门禁，配合双时钟超时与状态机对账保障稳定不断流。",
      "【量化产出】交付可切换模型网关的导诊智能体服务端，配套 38 套自动化测试覆盖安全门禁、SSE 流与状态恢复，跑通多模态问询到实机引路与人工接手全链路。",
    ],
    technologies: [
      "Python",
      "Multi-Agent",
      "ToolGateway",
      "RAG 溯源",
      "SSE",
      "实体机器人",
    ],
  },

  hackathons: [] as readonly {
    title: string;
    dates: string;
    location: string;
    description: string;
    image?: string;
    links?: readonly {
      title: string;
      icon: React.ReactNode;
      href: string;
    }[];
  }[],
} as const;
