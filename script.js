const translations = {
  zh: {
    navResearch: "研究方向",
    navPublications: "论文",
    heroKicker: "具身智能科研主页",
    heroNameCn: "杨雪元",
    heroNameEn: "Xueyuan Yang",
    heroRole: "Embodied AI / 机器学习研究",
    heroSummary:
      "本站作为个人研究主页，集中展示代表性论文、摘要与相关链接，便于快速了解研究主题与方法。",
    btnPublications: "查看论文",
    btnResume: "查看简历",
    panelTitle: "研究概览",
    panel1Label: "方向",
    panel1Value: "具身智能、运动重建、社会智能",
    panel2Label: "方法",
    panel2Value: "多模态学习、仿真评测、鲁棒感知",
    panel3Label: "研究主题",
    panel3Value: "人机共存安全、社会规范推理、具身仿真评测",
    researchTag: "Research Overview",
    researchTitle: "研究方向",
    researchBody:
      "我关注智能体在真实世界中的可信部署问题，重点研究“物理安全 + 社会规范”联合建模与评测，以及面向噪声场景的鲁棒运动感知。",
    pubTag: "Selected Publications",
    pubTitle: "论文与摘要",
    pubIntro: "下列工作按代表性排序，包含更完整摘要与链接，便于快速评估研究方向和技术深度。",
    abstractLabel: "摘要",
    readMore: "展开更多",
    readLess: "收起",
    teaserPlaceholder: "Teaser 图占位：在 script.js 为该论文填写 teaser.src（如 assets/teasers/aaai.jpg）",
    footerPrefix: "©",
    footerSuffix: "Xueyuan Yang. 基于 GitHub Pages 部署。",
  },
  en: {
    navResearch: "Research",
    navPublications: "Publications",
    heroKicker: "Embodied AI Research Portfolio",
    heroNameCn: "Xueyuan Yang",
    heroNameEn: "Embodied AI Portfolio",
    heroRole: "Embodied AI / Machine Learning Research",
    heroSummary:
      "This page presents representative publications, extended abstracts, and links for a concise view of my research themes and methods.",
    btnPublications: "View Publications",
    btnResume: "View Resume",
    panelTitle: "Research Snapshot",
    panel1Label: "Focus",
    panel1Value: "Embodied AI, motion reconstruction, social intelligence",
    panel2Label: "Method",
    panel2Value: "Multimodal learning, simulation benchmarks, robust perception",
    panel3Label: "Themes",
    panel3Value: "safe human-AI coexistence, social-norm reasoning, embodied simulation benchmarks",
    researchTag: "Research Overview",
    researchTitle: "Research Interests",
    researchBody:
      "I study trustworthy deployment of intelligent agents in real-world settings, with an emphasis on joint modeling of physical safety and social norms, plus robust motion perception under noisy conditions.",
    pubTag: "Selected Publications",
    pubTitle: "Publications & Abstracts",
    pubIntro:
      "Selected works are listed below with extended abstracts and source links for fast technical screening.",
    abstractLabel: "Abstract",
    readMore: "Read more",
    readLess: "Show less",
    teaserPlaceholder: "Teaser placeholder: set teaser.src in script.js (e.g., assets/teasers/aaai.jpg)",
    footerPrefix: "©",
    footerSuffix: "Xueyuan Yang. Hosted on GitHub Pages.",
  },
};

const researchTags = {
  zh: ["具身智能", "3D 人体运动重建", "社会智能评测", "多模态感知", "仿真平台"],
  en: [
    "Embodied AI",
    "3D Human Motion Reconstruction",
    "Social Intelligence Benchmark",
    "Multimodal Perception",
    "Simulation Platform",
  ],
};

const publications = [
  {
    venue: "AAAI 2024",
    year: "2024",
    status: {
      zh: "会议论文",
      en: "Conference Paper",
    },
    title:
      "Spatial-Related Sensors Matters: 3D Human Motion Reconstruction Assisted with Textual Semantics",
    authors: "Xueyuan Yang, Chao Yao, Xiaojuan Ban",
    teaser: {
      src: "assets/teasers/aaai2024.png",
    },
    abstract: {
      zh: "可穿戴设备驱动的人体运动重建具有成本低、可部署性强的优势，但仅依赖稀疏 IMU 时，不同姿态可能映射到相同传感器读数，导致欠约束歧义。该工作以动作文本作为监督信号，研究稀疏传感器的空间重要性建模：先引入不确定性估计为各 IMU 生成加权特征，再设计 Hierarchical Temporal Transformer，并结合对比学习实现时间维度与特征维度上的语义对齐。实验结果在多项指标上均优于已有方法。结果表明，文本监督不仅能更好地区分 sitting 与 standing 等易混动作，也能生成更自然、更精确的运动序列。",
      en: "Wearable-based motion reconstruction is practical and cost-effective, but sparse IMU inputs are highly ambiguous because different poses can produce similar sensor readings. This work studies sensor spatial importance under textual action supervision. It introduces uncertainty-aware weighting for each IMU, proposes a Hierarchical Temporal Transformer, and uses contrastive learning to align sensor dynamics with textual semantics in both temporal and feature spaces. Across benchmarks, the method improves multiple metrics over prior approaches and better disambiguates confusing actions such as sitting versus standing while producing more natural motions.",
    },
    links: [
      {
        label: { zh: "AAAI 页面", en: "AAAI Page" },
        url: "https://ojs.aaai.org/index.php/AAAI/article/view/28888",
      },
      {
        label: { zh: "PDF", en: "PDF" },
        url: "https://ojs.aaai.org/index.php/AAAI/article/download/28888/29688",
      },
      {
        label: { zh: "DOI", en: "DOI" },
        url: "https://doi.org/10.1609/aaai.v38i9.28888",
      },
    ],
  },
  {
    venue: "arXiv 2512.19992",
    year: "2025",
    status: {
      zh: "预印本",
      en: "Preprint",
    },
    title: "S^3IT: A Benchmark for Spatially Situated Social Intelligence Test",
    authors: "Zhe Sun, Xueyuan Yang, Yujie Lu, Zhenliang Zhang",
    teaser: {
      src: "assets/teasers/s3it-2512.19992.png",
    },
    abstract: {
      zh: "将具身智能体部署到人类环境中，需要同时满足物理约束与社会规范，但现有评测通常割裂为文本社会推理或不含社会因素的物理任务，难以衡量二者的联合权衡能力。S^3IT 为此构建了空间化社会智能基准，以 3D 座位安排任务为核心：智能体需面对由 LLM 驱动、身份与关系复杂的 NPC 群体，通过主动对话获取偏好、通过自主探索感知环境，并在多目标约束网络下完成决策。框架支持程序化扩展与难度可控，可生成大规模多样场景。对 SOTA LLM 的评测显示其相较人类基线仍有明显差距，尤其在空间智能方面不足，但在具有明确文本线索的冲突调解任务上可接近人类水平。",
      en: "Deploying embodied agents in human environments requires reasoning jointly over physical constraints and social norms. Existing evaluations are usually split between text-only social reasoning and socially-agnostic physical tasks, so they miss this joint trade-off. S^3IT addresses the gap with a spatially situated benchmark centered on a challenging 3D seat-ordering task, where agents interact with LLM-driven NPCs with diverse identities, preferences, and social relationships. Agents must collect preference signals via dialogue, perceive the scene through active exploration, and solve multi-objective optimization under complex constraints. Evaluations of state-of-the-art LLMs show a clear gap to human performance, especially in spatial intelligence, while also revealing near-human behavior on conflicts with explicit textual cues.",
    },
    links: [
      {
        label: { zh: "arXiv", en: "arXiv" },
        url: "https://arxiv.org/abs/2512.19992",
      },
      {
        label: { zh: "PDF", en: "PDF" },
        url: "https://arxiv.org/pdf/2512.19992",
      },
    ],
  },
  {
    venue: "TongSIM",
    year: "2025",
    status: {
      zh: "平台与论文",
      en: "Platform + Paper",
    },
    title: "TongSIM: A General Platform for Simulating Intelligent Machines",
    authors: "BIGAI TongSIM Team (including Xueyuan Yang)",
    teaser: {
      src: "assets/teasers/tongsim-2512.20206.png",
    },
    abstract: {
      zh: "随着多模态大模型发展，研究重心正从单模态文本转向多模态与具身智能，但现有仿真平台多为单任务定制，难以统一支持从低层导航到高层复合任务。TongSIM 提供高保真、通用化训练与评测环境，覆盖 100+ 多房间室内场景及开放式高交互城市场景，能够支持更广泛的研究需求。平台的评测框架可系统衡量感知、认知、决策、人机协作以及空间/社会推理等能力。结合可定制场景、任务自适应保真度、多类型智能体和动态环境仿真，TongSIM 以统一基础设施形态提升具身智能训练与评测效率。",
      en: "As multimodal large language models advance, research is moving from single-modality text processing toward multimodal and embodied intelligence. Yet many simulators remain task-specific, making it difficult to support both low-level navigation and high-level composite activities in one environment. TongSIM is designed as a high-fidelity general-purpose platform for embodied agent training and evaluation, with over 100 diverse indoor multi-room scenes and an open-ended outdoor town environment. Its benchmark suite supports capability-level assessment across perception, cognition, decision-making, human-robot cooperation, and spatial/social reasoning. With customizable scenes, task-adaptive fidelity, diverse agent types, and dynamic environmental simulation, TongSIM serves as a scalable unified infrastructure for embodied AI research.",
    },
    links: [
      {
        label: { zh: "项目主页", en: "Project Page" },
        url: "https://tongsim-platform.github.io/tongsim/",
      },
      {
        label: { zh: "Paper", en: "Paper" },
        url: "https://arxiv.org/abs/2512.20206",
      },
      {
        label: { zh: "Code", en: "Code" },
        url: "https://github.com/bigai-ai/tongsim",
      },
    ],
  },
  {
    venue: "VR Poster P1179",
    year: {
      zh: "待出版",
      en: "To Appear",
    },
    status: {
      zh: "Poster 已录用",
      en: "Poster Accepted",
    },
    title:
      "Towards Trustworthy Human-AI Coexistence: A Physical-Social Benchmark for Safe Embodied AI in Symmetrical Reality",
    authors: "Xueyuan Yang, Kunlun Wu, Zhe Sun, Yujie Lu, Zhenliang Zhang",
    teaser: {
      src: "assets/teasers/vr-p1179.jpg",
    },
    abstract: {
      zh: "Symmetrical Reality 旨在人与 AI 无缝共存，但“虚拟原生”智能体在进入物理世界时常缺乏物理认知与社会理解，形成双重认知缺口。该工作提出 Physical-Social Benchmark 作为准入式验证机制，通过融合不可违背的物理规律与以人为中心的社会规范的课程化评测流程，对智能体进行系统筛选。初步实验表明，该框架可显著减少危险行为并促进协作行为涌现。用户研究（N=12）进一步显示，社会规范更合规的智能体获得了显著更高的好感度评分（p=0.012），为可信人机共存提供了实证基础。",
      en: "Symmetrical Reality envisions seamless human-AI coexistence, but virtual-native agents often lack both physical cognition and social understanding when entering the physical world. We characterize this as dual cognitive gaps and propose a Physical-Social Benchmark as an access-verification mechanism. The benchmark evaluates agents through a curriculum that combines immutable physical laws with human-centered social norms. Preliminary experiments show that the framework reduces dangerous behaviors and encourages emergent collaboration. A user study (N=12) further indicates that socially compliant agents receive significantly higher favorability ratings (p=0.012), supporting trustworthy human-AI coexistence in symmetrical reality.",
    },
    links: [
      {
        label: { zh: "Poster PDF", en: "Poster PDF" },
        url: "VR_P1179.pdf",
      },
    ],
  },
];

const langButtons = Array.from(document.querySelectorAll(".lang-btn"));
const publicationList = document.getElementById("publication-list");
const chipList = document.getElementById("chip-list");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

function observeReveal(el) {
  if (el) {
    revealObserver.observe(el);
  }
}

function createTeaserNode(paper, lang) {
  const wrapper = document.createElement("div");
  wrapper.className = "paper-teaser";

  if (paper.teaser && paper.teaser.src) {
    const image = document.createElement("img");
    image.src = paper.teaser.src;
    image.alt = paper.title;
    image.loading = "lazy";
    wrapper.append(image);
    return wrapper;
  }

  const placeholder = document.createElement("p");
  placeholder.className = "teaser-placeholder";
  placeholder.textContent = translations[lang].teaserPlaceholder;
  wrapper.append(placeholder);
  return wrapper;
}

function createPaperCard(paper, lang, delaySeconds) {
  const card = document.createElement("article");
  card.className = "paper reveal";
  card.style.setProperty("--delay", `${delaySeconds}s`);

  const top = document.createElement("div");
  top.className = "paper-top";

  const teaserNode = createTeaserNode(paper, lang);

  const head = document.createElement("div");
  head.className = "paper-head";

  const meta = document.createElement("div");
  meta.className = "paper-meta";

  const venue = document.createElement("span");
  venue.className = "venue";
  venue.textContent = paper.venue;

  const status = document.createElement("span");
  status.className = "status";
  status.textContent = paper.status[lang];

  const year = document.createElement("span");
  year.className = "paper-year";
  year.textContent = typeof paper.year === "string" ? paper.year : paper.year[lang];

  meta.append(venue, status);
  head.append(meta, year);

  const title = document.createElement("h3");
  title.className = "paper-title";
  title.textContent = paper.title;

  const authors = document.createElement("p");
  authors.className = "paper-authors";
  authors.textContent = paper.authors;

  const abstractBlock = document.createElement("div");
  abstractBlock.className = "paper-block";

  const abstractLabel = document.createElement("p");
  abstractLabel.className = "block-label";
  abstractLabel.textContent = translations[lang].abstractLabel;

  const abstractText = document.createElement("p");
  abstractText.className = "block-text";
  abstractText.textContent = paper.abstract[lang];

  const abstractContent = paper.abstract[lang] || "";
  const shouldClamp = abstractContent.length > 360;

  if (shouldClamp) {
    abstractBlock.classList.add("is-collapsible");
    abstractText.classList.add("is-clamped");
  }

  abstractBlock.append(abstractLabel, abstractText);

  if (shouldClamp) {
    const toggleButton = document.createElement("button");
    toggleButton.type = "button";
    toggleButton.className = "read-more-btn";
    toggleButton.textContent = translations[lang].readMore;
    toggleButton.addEventListener("click", () => {
      const expanded = abstractBlock.classList.toggle("is-expanded");
      toggleButton.textContent = expanded ? translations[lang].readLess : translations[lang].readMore;
    });
    abstractBlock.append(toggleButton);
  }

  const links = document.createElement("div");
  links.className = "paper-links";

  paper.links.forEach((item) => {
    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.label[lang];
    links.append(link);
  });

  const main = document.createElement("div");
  main.className = "paper-main";
  main.append(head, title, authors);

  const bottom = document.createElement("div");
  bottom.className = "paper-bottom";
  bottom.append(abstractBlock, links);

  top.append(teaserNode, main);
  card.append(top, bottom);
  return card;
}

function renderPublications(lang) {
  publicationList.innerHTML = "";
  publications.forEach((paper, index) => {
    const delay = 0.07 + index * 0.05;
    const card = createPaperCard(paper, lang, delay);
    publicationList.append(card);
    observeReveal(card);
  });
}

function renderChips(lang) {
  chipList.innerHTML = "";
  researchTags[lang].forEach((text) => {
    const chip = document.createElement("span");
    chip.className = "chip";
    chip.textContent = text;
    chipList.append(chip);
  });
}

function renderStaticText(lang) {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) {
      node.textContent = dict[key];
    }
  });
}

function setActiveLanguageButton(lang) {
  langButtons.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.lang === lang);
  });
}

function setLanguage(lang) {
  const safeLang = lang === "en" ? "en" : "zh";
  document.documentElement.lang = safeLang === "zh" ? "zh-CN" : "en";

  try {
    localStorage.setItem("portfolio_lang", safeLang);
  } catch (error) {
    // no-op when storage is blocked
  }

  renderStaticText(safeLang);
  renderChips(safeLang);
  renderPublications(safeLang);
  setActiveLanguageButton(safeLang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.lang);
  });
});

document.querySelectorAll(".reveal").forEach((el) => {
  observeReveal(el);
});

const savedLanguage = (() => {
  try {
    return localStorage.getItem("portfolio_lang");
  } catch (error) {
    return null;
  }
})();

setLanguage(savedLanguage || "zh");
document.getElementById("year").textContent = new Date().getFullYear();
