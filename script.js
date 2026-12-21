const translations = {
  "zh": {
    "pageTitle": "杨雪元 Xueyuan Yang | 个人研究主页",
    "pageDescription": "杨雪元（Xueyuan Yang）的研究主页，围绕人体运动捕捉与三维重建、具身机器人、人机交互，展示运动重建、具身智能与交互式图像分割等合作研究。",
    "skipLink": "跳至论文",
    "skipIntro": "跳过",
    "navPublications": "论文",
    "portraitAlt": "杨雪元在湖边的照片",
    "abstractLabel": "摘要",
    "allAuthors": "完整作者名单",
    "figureAlt": "论文研究示意图：",
    "navAbout": "关于我",
    "contact": "联系我",
    "pubTitle": "论文与研究",
    "backTop": "返回顶部",
    "enlarge": "放大查看",
    "closeLabel": "收起摘要",
    "hideAuthors": "收起名单"
  },
  "en": {
    "pageTitle": "Xueyuan Yang | Research Portfolio",
    "pageDescription": "Xueyuan Yang’s research portfolio, covering human motion capture and 3D reconstruction, embodied robotics, and human–computer interaction, with work on motion reconstruction, embodied AI, and interactive image segmentation.",
    "skipLink": "Skip to publications",
    "skipIntro": "Skip",
    "navPublications": "Publications",
    "portraitAlt": "Xueyuan Yang by the lake",
    "abstractLabel": "Abstract",
    "allAuthors": "Full author list",
    "figureAlt": "Research illustration for ",
    "navAbout": "About",
    "contact": "Contact",
    "pubTitle": "Publications",
    "backTop": "Back to top",
    "enlarge": "Enlarge figure",
    "closeLabel": "Hide abstract",
    "hideAuthors": "Collapse authors"
  }
};

const publications = [
  {
    "id": "kinematics-2612-08160",
    "venue": "arXiv 2612.08160",
    "year": "2026",
    "status": {
      "zh": "预印本",
      "en": "Preprint"
    },
    "title": "Kinematics-Enhanced Global Human Motion Capture with a Moving Monocular Camera and Sparse Inertial Sensors",
    "authors": "Xueyuan Yang, Jieya Xue, Chao Yao, Xiaojuan Ban",
    "teaser": {
      "src": "assets/teasers/kinematics-2612.08160.webp"
    },
    "summary": {
      "zh": "融合移动单目视频与六枚可穿戴 IMU，联合估计人体三维姿态和世界坐标系下的运动轨迹。",
      "en": "Moving monocular video and six wearable IMUs for joint 3D human pose estimation and global trajectory recovery."
    },
    "abstract": {
      "zh": "该方法从移动单目相机和六枚可穿戴 IMU 的观测中恢复三维人体姿态与全局轨迹。运动学增强图网络利用人体骨架结构和传感器布局融合二维关键点与 IMU 朝向，并辅以稠密图像特征。轨迹分支利用相机角速度区分相机与人体运动，并施加足地接触约束。实验在 TotalCapture、3DPW 和 EMDB 上评估了姿态和轨迹精度。",
      "en": "This work estimates 3D human poses and world-frame trajectories from a moving monocular camera and six body-worn IMUs. A kinematics-enhanced graph network uses skeletal structure and sensor placement to fuse 2D keypoints with IMU orientations, complemented by dense image features. The trajectory branch uses camera angular velocity to separate camera and subject motion and applies foot–ground contact constraints. Pose and trajectory accuracy are evaluated on TotalCapture, 3DPW, and EMDB."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://arxiv.org/abs/2612.08160"
      }
    ]
  },
  {
    "id": "embodied-monitor",
    "venue": "arXiv 2611.37053",
    "year": "2026",
    "status": {
      "zh": "预印本",
      "en": "Preprint"
    },
    "title": "EmbodiedMonitor: Can Embodied Agents Reliably Assess Their Own Performance?",
    "authors": "Xueyuan Yang, Yuxi Wang, Ruizhe Chen, Zhenliang Zhang, Yujia Peng",
    "teaser": {
      "src": "assets/teasers/embodiedmonitor-2611.37053.webp"
    },
    "summary": {
      "zh": "评测具身智能体在任务执行前、中、后的自我评估能力，衡量判断准确性与置信度校准。",
      "en": "A benchmark for the accuracy and confidence calibration of embodied agents’ self-assessments before, during, and after task execution."
    },
    "abstract": {
      "zh": "EmbodiedMonitor 基于 TongSIM 构建，涵盖 39 个高保真室内场景、152 类物体和 41,321 个任务实例。基准引入动作失败与环境状态扰动，并沿同一条执行轨迹，将智能体对当前进度、动作引起的变化、最终结果及事后表现的判断与环境真值对齐。对 8 个多模态模型的闭环评测发现，高估进度、过度自信、误报进展和漏判进度倒退仍较普遍。",
      "en": "Built on TongSIM, EmbodiedMonitor covers 39 high-fidelity indoor scenes, 152 object categories, and 41,321 task instances. It introduces action failures and changes to the environment, then checks agents’ judgments of progress, action effects, expected outcomes, and completed tasks against simulator ground truth from the same run. In closed-loop tests of eight multimodal models, agents often overestimated progress, expressed too much confidence, reported progress that had not occurred, and missed setbacks."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://arxiv.org/abs/2611.37053"
      }
    ]
  },
  {
    "venue": "AAAI 2024",
    "year": "2024",
    "status": {
      "zh": "会议论文",
      "en": "Conference Paper"
    },
    "title": "Spatial-Related Sensors Matters: 3D Human Motion Reconstruction Assisted with Textual Semantics",
    "authors": "Xueyuan Yang, Chao Yao, Xiaojuan Ban",
    "teaser": {
      "src": "assets/teasers/aaai2024.webp"
    },
    "abstract": {
      "zh": "可穿戴设备驱动的人体运动重建具有成本低、可部署性强的优势，但仅依赖稀疏 IMU 时，不同姿态可能映射到相同传感器读数，导致欠约束歧义。该工作以动作文本作为监督信号，研究稀疏传感器的空间重要性建模：先引入不确定性估计为各 IMU 生成加权特征，再设计 Hierarchical Temporal Transformer，并结合对比学习实现时间维度与特征维度上的语义对齐。实验结果在多项指标上均优于已有方法。结果表明，文本监督不仅能更好地区分 sitting 与 standing 等易混动作，也能生成更自然、更精确的运动序列。",
      "en": "Wearable-based motion reconstruction is practical and cost-effective, but sparse IMU inputs are highly ambiguous because different poses can produce similar sensor readings. This work studies sensor spatial importance under textual action supervision. It introduces uncertainty-aware weighting for each IMU, proposes a Hierarchical Temporal Transformer, and uses contrastive learning to align sensor dynamics with textual semantics in both temporal and feature spaces. Across benchmarks, the method improves multiple metrics over prior approaches and better disambiguates confusing actions such as sitting versus standing while producing more natural motions."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://ojs.aaai.org/index.php/AAAI/article/view/28888"
      },
      {
        "label": {
          "zh": "会议展示",
          "en": "Presentation"
        },
        "url": "https://underline.io/lecture/92018-spatial-related-sensors-matters-3d-human-motion-reconstruction-assisted-with-textual-semantics"
      },
      {
        "label": {
          "zh": "演示",
          "en": "Demo"
        },
        "url": "/assets/video/AAAI24Yang.mp4"
      }
    ],
    "id": "aaai-2024",
    "summary": {
      "zh": "结合动作文本语义与稀疏 IMU，研究更准确、自然的人体三维运动重建。",
      "en": "Textual action semantics and sparse IMU signals for more accurate, natural 3D human motion reconstruction."
    }
  },
  {
    "venue": "arXiv 2512.19992",
    "year": "2025",
    "status": {
      "zh": "预印本",
      "en": "Preprint"
    },
    "title": "S³IT: A Benchmark for Spatially Situated Social Intelligence Test",
    "authors": "Zhe Sun, Xueyuan Yang, Yujie Lu, Zhenliang Zhang",
    "teaser": {
      "src": "assets/teasers/s3it-2512.19992.webp"
    },
    "abstract": {
      "zh": "将具身智能体部署到人类环境中，需要同时满足物理约束与社会规范，但现有评测通常割裂为文本社会推理或不含社会因素的物理任务，难以衡量二者的联合权衡能力。S^3IT 为此构建了空间化社会智能基准，以 3D 座位安排任务为核心：智能体需面对由 LLM 驱动、身份与关系复杂的 NPC 群体，通过主动对话获取偏好、通过自主探索感知环境，并在多目标约束网络下完成决策。框架支持程序化扩展与难度可控，可生成大规模多样场景。对 SOTA LLM 的评测显示其相较人类基线仍有明显差距，尤其在空间智能方面不足，但在具有明确文本线索的冲突调解任务上可接近人类水平。",
      "en": "Deploying embodied agents in human environments requires reasoning jointly over physical constraints and social norms. Existing evaluations are usually split between text-only social reasoning and socially-agnostic physical tasks, so they miss this joint trade-off. S^3IT addresses the gap with a spatially situated benchmark centered on a challenging 3D seat-ordering task, where agents interact with LLM-driven NPCs with diverse identities, preferences, and social relationships. Agents must collect preference signals via dialogue, perceive the scene through active exploration, and solve multi-objective optimization under complex constraints. Evaluations of state-of-the-art LLMs show a clear gap to human performance, especially in spatial intelligence, while also revealing near-human behavior on conflicts with explicit textual cues."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://arxiv.org/abs/2512.19992"
      },
      {
        "label": {
          "zh": "演示",
          "en": "Demo"
        },
        "url": "https://huggingface.co/spaces/anonymous-author-paper-2025/S3IT"
      }
    ],
    "id": "s3it",
    "summary": {
      "zh": "以三维座位安排为任务，评测智能体如何结合空间约束、对话与社会关系作出决策。",
      "en": "A 3D seat-ordering benchmark for reasoning about spatial constraints, dialogue, and social relationships."
    }
  },
  {
    "venue": "arXiv 2512.20206",
    "year": "2025",
    "status": {
      "zh": "预印本 · 仿真平台",
      "en": "Preprint · Simulation platform"
    },
    "title": "TongSIM: A General Platform for Simulating Intelligent Machines",
    "authors": "Zhe Sun, Kunlun Wu, Chuanjian Fu, Zeming Song, Langyong Shi, Zihe Xue, Bohan Jing, Ying Yang, Xiaomeng Gao, Aijia Li, Tianyu Guo, Huiying Li, Xueyuan Yang, Rongkai Liu, Xinyi He, Yuxi Wang, Yue Li, Mingyuan Liu, Yujie Lu, Hongzhao Xie, Shiyun Zhao, Bo Dai, Wei Wang, Tao Yuan, Song-Chun Zhu, Yujia Peng, Zhenliang Zhang",
    "teaser": {
      "src": "assets/teasers/tongsim-2512.20206.webp"
    },
    "abstract": {
      "zh": "随着多模态大模型发展，研究重心正从单模态文本转向多模态与具身智能，但现有仿真平台多为单任务定制，难以统一支持从低层导航到高层复合任务。TongSIM 提供高保真、通用化训练与评测环境，覆盖 100+ 多房间室内场景及开放式高交互城市场景，能够支持更广泛的研究需求。平台的评测框架可系统衡量感知、认知、决策、人机协作以及空间/社会推理等能力。结合可定制场景、任务自适应保真度、多类型智能体和动态环境仿真，TongSIM 以统一基础设施形态提升具身智能训练与评测效率。",
      "en": "As multimodal large language models advance, research is moving from single-modality text processing toward multimodal and embodied intelligence. Yet many simulators remain task-specific, making it difficult to support both low-level navigation and high-level composite activities in one environment. TongSIM is designed as a high-fidelity general-purpose platform for embodied agent training and evaluation, with over 100 diverse indoor multi-room scenes and an open-ended outdoor town environment. Its benchmark suite supports capability-level assessment across perception, cognition, decision-making, human-robot cooperation, and spatial/social reasoning. With customizable scenes, task-adaptive fidelity, diverse agent types, and dynamic environmental simulation, TongSIM serves as a scalable unified infrastructure for embodied AI research."
    },
    "links": [
      {
        "label": {
          "zh": "项目主页",
          "en": "Project Page"
        },
        "url": "https://tongsim-platform.github.io/tongsim/"
      },
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://arxiv.org/abs/2512.20206"
      },
      {
        "label": {
          "zh": "代码",
          "en": "Code"
        },
        "url": "https://github.com/bigai-ai/tongsim"
      }
    ],
    "id": "tongsim",
    "summary": {
      "zh": "面向具身智能训练与评测的通用仿真平台，支持多样场景、任务及智能体交互。",
      "en": "A general simulation platform for embodied AI training and evaluation across diverse scenes, tasks, and agent interactions."
    },
    "authorsPreview": "Zhe Sun, Kunlun Wu, Chuanjian Fu, …, Xueyuan Yang, …, Zhenliang Zhang"
  },
  {
    "venue": "IEEE VR 2026 (VRW)",
    "year": "2026",
    "status": {
      "zh": "已发表 · 海报论文",
      "en": "Published · Poster"
    },
    "title": "Towards Trustworthy Human-AI Coexistence: A Physical-Social Benchmark for Safe Embodied AI in Symmetrical Reality",
    "authors": "Xueyuan Yang, Kunlun Wu, Zhe Sun, Yujie Lu, Zhenliang Zhang",
    "teaser": {
      "src": "assets/teasers/vr-p1179.webp"
    },
    "abstract": {
      "zh": "对称现实旨在实现人与 AI 在物理和虚拟环境中的共存，但虚拟原生智能体可能同时缺乏物理认知与社会理解。这项工作提出物理—社会基准，将物理规律和以人为中心的社会规范结合，用于评测具身智能体的安全性与协作行为，并通过初步实验和用户研究探索可信人机共存的条件。",
      "en": "Symmetrical reality envisions human–AI coexistence across physical and virtual environments, but virtual-native agents may lack both physical cognition and social understanding. This work introduces a physical-social benchmark that combines physical laws with human-centered social norms to evaluate embodied agents’ safety and cooperation. Preliminary experiments and a user study explore conditions for trustworthy human–AI coexistence."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://ieeexplore.ieee.org/document/11489790"
      },
      {
        "label": {
          "zh": "DOI",
          "en": "DOI"
        },
        "url": "https://doi.org/10.1109/VRW70859.2026.00248"
      }
    ],
    "id": "vr-2026",
    "summary": {
      "zh": "结合物理约束与社会规范，探索对称现实中安全、可信的人与 AI 共存。",
      "en": "A physical-social benchmark for safe, trustworthy human–AI coexistence in symmetrical reality."
    }
  },
  {
    "id": "symmetry-2022",
    "venue": "Symmetry 14(11), 2396",
    "year": "2022",
    "status": {
      "zh": "期刊论文",
      "en": "Journal article"
    },
    "title": "Interactive Image Segmentation Based on Feature-Aware Attention",
    "authors": "Jinsheng Sun, Xiaojuan Ban, Bing Han, Xueyuan Yang, Chao Yao",
    "teaser": {
      "src": "assets/teasers/symmetry2022.webp"
    },
    "summary": {
      "zh": "将用户点击与图像语义相结合，通过特征感知注意力细化交互式图像分割结果。",
      "en": "Feature-aware attention combines user clicks with image semantics to refine interactive segmentation masks."
    },
    "abstract": {
      "zh": "该工作研究用户点击引导的交互式图像分割。模型先生成粗分割，再以特征感知注意力结合点击信息和多尺度语义，最后细化分割掩码。该注意力模块可接入已有分割网络，并在 SBD、GrabCut、DAVIS、Berkeley 和 MS COCO 数据集上进行验证。",
      "en": "This work studies click-guided interactive image segmentation. A coarse segmentation network is followed by feature-aware attention that combines user clicks with multi-scale image semantics, and a refinement module produces the final mask. The attention module can be integrated into existing segmentation networks and is evaluated on SBD, GrabCut, DAVIS, Berkeley, and MS COCO."
    },
    "links": [
      {
        "label": {
          "zh": "论文",
          "en": "Paper"
        },
        "url": "https://www.mdpi.com/2073-8994/14/11/2396"
      },
      {
        "label": {
          "zh": "DOI",
          "en": "DOI"
        },
        "url": "https://doi.org/10.3390/sym14112396"
      }
    ]
  }
];

function authorNames(names) {
  const fragment = document.createDocumentFragment();
  names.split(/(Xueyuan Yang)/g).forEach((name) => {
    if (name === "Xueyuan Yang") {
      const ownName = document.createElement("strong");
      ownName.textContent = name;
      fragment.append(ownName);
    } else {
      fragment.append(document.createTextNode(name));
    }
  });
  return fragment;
}

const list = document.getElementById("publication-list");
const template = document.getElementById("paper-template");
const viewer = document.getElementById("viewer");
document.getElementById("publication-count").textContent = publications.length;
const languages = document.querySelector(".lang-switch");

const symbols = {
  Paper: "M6 3h8l5 5v13H6z M14 3v6h5 M9 13h7m-7 4h5",
  Presentation: "M3 4h18v13H3z M12 17v4m-4 0h8 M10 8l5 2.5L10 13z",
  Demo: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M10 8l6 4-6 4z",
  "Project Page": "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M2 12h20 M12 2c6 5 6 15 0 20-6-5-6-15 0-20z",
  Code: "M8 6l-6 6 6 6 M16 6l6 6-6 6",
  DOI: "M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2 M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2",
  Abstract: "M4 5h16 M4 10h16 M4 15h10 M4 20h6",
};

function icon(name) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", symbols[name] || symbols.Paper);
  svg.append(path);
  return svg;
}

function openViewer(source, title) {
  const image = viewer.querySelector("img");
  image.src = source.src;
  image.alt = source.alt;
  document.getElementById("figure-title").textContent = title;
  viewer.showModal();
}

document.querySelector(".portrait").addEventListener("click", (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || !viewer.showModal) return;
  event.preventDefault();
  openViewer(event.currentTarget.querySelector("img"), "Xueyuan Yang · 杨雪元");
});

viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

// Only defer off-screen figures while the welcome screen covers the page.
const welcome = document.getElementById("welcome");
const profileReady = welcome.open ? Promise.race([
  Promise.allSettled([
    document.fonts?.ready,
    ...Array.from(document.querySelectorAll("#about img"), image => image.decode?.())
  ]),
  new Promise(resolve => welcome.addEventListener("close", resolve, { once: true }))
]) : null;

function createPaper(paper, lang, expanded) {
  const dict = translations[lang];
  const card = template.content.firstElementChild.cloneNode(true);
  card.id = paper.id;
  const title = card.querySelector("h3");
  title.id = paper.id + "-title";
  card.setAttribute("aria-labelledby", title.id);
  const link = title.querySelector("a");
  link.href = paper.links.find((item) => item.label.en === "Paper")?.url || paper.links[0].url;
  link.textContent = paper.title;

  const figure = card.querySelector(".paper-teaser");
  const image = figure.querySelector("img");
  if (profileReady && welcome.open) {
    profileReady.then(() => { image.src = paper.teaser.src; });
  } else {
    image.src = paper.teaser.src;
  }
  image.alt = dict.figureAlt + paper.title;
  figure.setAttribute("aria-label", dict.enlarge + " · " + paper.title);
  figure.addEventListener("click", () => openViewer(image, paper.title));
  card.querySelector(".figure-credit").hidden = paper.id !== "symmetry-2022";

  const venue = paper.venue.includes(paper.year) ? paper.venue : paper.venue + " · " + paper.year;
  card.querySelector(".venue").textContent = venue;
  const authors = card.querySelector(".paper-authors");
  if (paper.authorsPreview) {
    const toggle = document.createElement("button");
    toggle.className = "authors-hint";
    toggle.type = "button";
    toggle.lang = lang;
    toggle.id = paper.id + "-authors";
    function showAuthors(all) {
      authors.replaceChildren(authorNames(all ? paper.authors : paper.authorsPreview), " ", toggle);
      toggle.textContent = all ? dict.hideAuthors : dict.allAuthors;
      toggle.setAttribute("aria-expanded", String(all));
    }
    showAuthors(expanded.has(toggle.id));
    toggle.addEventListener("click", () => {
      showAuthors(toggle.getAttribute("aria-expanded") !== "true");
      toggle.focus({preventScroll: true});
    });
  } else {
    authors.append(authorNames(paper.authors));
  }

  card.querySelector(".paper-overview").textContent = paper.summary[lang];
  const links = card.querySelector(".paper-links");
  for (const item of paper.links) {
    const action = document.createElement("a");
    action.href = item.url;
    action.target = "_blank";
    action.rel = "noopener noreferrer";
    action.append(icon(item.label.en), item.label[lang]);
    links.append(action);
  }

  const abstract = card.querySelector(".block-text");
  abstract.id = paper.id + "-abstract";
  abstract.textContent = paper.abstract[lang];
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.id = paper.id + "-toggle";
  toggle.setAttribute("aria-controls", abstract.id);
  function showAbstract(show) {
    abstract.hidden = !show;
    toggle.setAttribute("aria-expanded", String(show));
    toggle.replaceChildren(icon("Abstract"), show ? dict.closeLabel : dict.abstractLabel);
  }
  showAbstract(expanded.has(toggle.id));
  toggle.addEventListener("click", () => showAbstract(abstract.hidden));
  links.append(toggle);
  return card;
}

function setLanguage(lang) {
  const dict = translations[lang];
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title = dict.pageTitle;
  document.querySelector('meta[name="description"]').content = dict.pageDescription;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = dict[node.dataset.i18n];
  });
  document.querySelector(".portrait img").alt = dict.portraitAlt;
  for (const button of languages.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
  }
  const expanded = new Set(Array.from(list.querySelectorAll('[aria-expanded="true"]'), (button) => button.id));
  list.replaceChildren(...publications.map((paper) => createPaper(paper, lang, expanded)));
}

languages.addEventListener("click", (event) => {
  const lang = event.target.dataset.lang;
  if (!lang) return;
  setLanguage(lang);
  updateNavigation();
  try { localStorage.setItem("portfolio_lang", lang); } catch { /* Private browsing */ }
});

let savedLanguage;
try { savedLanguage = localStorage.getItem("portfolio_lang"); } catch { /* Storage disabled */ }
setLanguage(savedLanguage === "en" ? "en" : "zh");
languages.hidden = false;
document.getElementById("year").textContent = new Date().getFullYear();

const publicationsSection = document.getElementById("publications");
const aboutLink = document.querySelector('.top-nav a[href="#about"]');
const papersLink = document.querySelector('.top-nav a[href="#publications"]');
function updateNavigation() {
  const readingPapers = publicationsSection.getBoundingClientRect().top < Math.min(window.innerHeight * 0.32, 320);
  const current = readingPapers ? papersLink : aboutLink;
  const other = readingPapers ? aboutLink : papersLink;
  if (!current.hasAttribute("aria-current")) {
    other.removeAttribute("aria-current");
    current.setAttribute("aria-current", "location");
  }
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
updateNavigation();
