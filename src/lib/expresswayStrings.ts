/**
 * Bilingual interface copy for the Sky G8 Dual-Subject Expressway.
 *
 * Covers:
 *   - Physics Unit 3: Electricity (Active / Default) — Cambridge 0625
 *   - Chemistry Unit 2: Acids & Bases (Review) — Cambridge 0620
 *
 * Zero-CJK rule: All CJK literals live in src/lib/ and are rendered via <T value={...} />.
 */

import type { Bilingual } from '@/content/types'

export type ExpresswayTrackId = 'physics' | 'chemistry'

export interface ExpresswayCardData {
  id: string
  icon: string
  badge: Bilingual
  title: Bilingual
  desc: Bilingual
  cta: Bilingual
  path: string
}

export interface ExpresswayTrackConfig {
  id: ExpresswayTrackId
  icon: string
  tabLabel: Bilingual
  tabStatus: Bilingual
  headerBadge: Bilingual
  title: Bilingual
  subtitle: Bilingual
  cards: ExpresswayCardData[]
}

export interface ExpresswayExternalLink {
  id: string
  icon: string
  badge: Bilingual
  title: Bilingual
  desc: Bilingual
  cta: Bilingual
  url: string
}

const PHYSICS_TRACK: ExpresswayTrackConfig = {
  id: 'physics',
  icon: '⚡',
  tabLabel: {
    en: 'Unit 3: Electricity',
    zh: 'Unit 3: 电学',
  },
  tabStatus: {
    en: 'Active',
    zh: '当前在学',
  },
  headerBadge: {
    en: 'Sky G8 Current Unit · Physics Unit 3: Electricity',
    zh: 'Sky G8 当前在学 · 物理 Unit 3: 电学',
  },
  title: {
    en: 'Sky G8 Physics Expressway · Electricity',
    zh: 'Sky G8 物理电学直通车',
  },
  subtitle: {
    en: 'Direct pathways for Cambridge 0625 Electricity (Lessons 1–22): electrostatics & electric fields, current & power, Ohm’s law & resistance, series/parallel circuits, and electrical safety.',
    zh: '专为 Sky G8 物理电学单元（L1–L22）定制的母舰直通车：精准直达静电与电场、电流与电功率、欧姆定律与导线电阻、串并联电路及家庭用电安全。',
  },
  cards: [
    {
      id: 'phys-electric-charge',
      icon: '⚡',
      badge: {
        en: '0625.4.2.1 · L1–L4',
        zh: '0625.4.2.1 · L1–L4 静电与电场',
      },
      title: {
        en: 'Electric Charge, Friction & Fields',
        zh: '静电荷、摩擦起电与电场线',
      },
      desc: {
        en: 'Triboelectric series, electron transfer, balloon induction, conductors vs insulators, and electric field patterns — includes the L1–L6 G8 guide.',
        zh: '摩擦起电序列、电子转移、气球感应贴墙、导体与绝缘体微观模型及电场线图谱，内置本周 L1–L6 原版精讲指南。',
      },
      cta: {
        en: 'Open Lesson & L1–L6 Guide ➔',
        zh: '进入课时与 L1–L6 精讲 ➔',
      },
      path: '/lesson/0625/4-2-1-electric-charge',
    },
    {
      id: 'phys-current-power',
      icon: '🔋',
      badge: {
        en: '0625.4.2 · L5–L10 & L15–16',
        zh: '0625.4.2 · L5–L10 与 L15–16',
      },
      title: {
        en: 'Current (I = Q/t), EMF & Power',
        zh: '电流、电动势、电势差与电功率',
      },
      desc: {
        en: 'Master rate of flow of charge I = Q/t (including minute-to-second traps), e.m.f. vs potential difference, and electrical power P = IV.',
        zh: '掌握电荷流量公式 I = Q/t（含分钟转秒陷阱）、电动势 EMF 与电势差 p.d. 辨析，以及电功率与电能计算。',
      },
      cta: {
        en: 'Explore Current & Power ➔',
        zh: '进入电流与功率 ➔',
      },
      path: '/lesson/0625/4-2-current-power',
    },
    {
      id: 'phys-resistance',
      icon: '📉',
      badge: {
        en: '0625.4.2.4 · L11–L14',
        zh: '0625.4.2.4 · L11–L14 电阻',
      },
      title: {
        en: 'Ohm’s Law (R = V/I) & Wire Resistance',
        zh: '欧姆定律与导线电阻因素',
      },
      desc: {
        en: 'Investigate I–V characteristics of resistors, filament lamps, and diodes, plus how wire length and cross-sectional area control resistance.',
        zh: '探究定值电阻、小灯泡灯丝与二极管的伏安特性曲线，以及导线长度、横截面积对电阻的影响规律。',
      },
      cta: {
        en: 'Launch Resistance Lab ➔',
        zh: '进入电阻与欧姆定律 ➔',
      },
      path: '/lesson/0625/4-2-4-resistance',
    },
    {
      id: 'phys-series-parallel',
      icon: '🔌',
      badge: {
        en: '0625.4.3.2 · L17–L21',
        zh: '0625.4.3.2 · L17–L21 电路',
      },
      title: {
        en: 'Series, Parallel & Potential Dividers',
        zh: '串并联电路、节点规则与分压器',
      },
      desc: {
        en: 'Apply current junction rules, voltage loops, combined resistance formulas, and thermistor/LDR potential divider circuits.',
        zh: '熟练运用串联分压、并联分流、节点电流守恒、等效电阻公式以及热敏/光敏分压电路分析。',
      },
      cta: {
        en: 'Build & Analyse Circuits ➔',
        zh: '进入串并联电路 ➔',
      },
      path: '/lesson/0625/4-3-2-series-parallel',
    },
    {
      id: 'phys-safety',
      icon: '🛡️',
      badge: {
        en: '0625.4.4 · L22 Safety',
        zh: '0625.4.4 · L22 用电安全',
      },
      title: {
        en: 'Electrical Safety, Fuses & Earthing',
        zh: '家庭用电安全、保险丝与接地',
      },
      desc: {
        en: 'Understand mains hazards, fuse rating selection, trip switches (circuit breakers), double insulation, and how earth wires prevent electric shock.',
        zh: '掌握市电隐患、保险丝规格选型、断路器（空气开关）、双重绝缘与金属外壳接地防触电机制。',
      },
      cta: {
        en: 'Review Safety Rules ➔',
        zh: '进入安全用电 ➔',
      },
      path: '/lesson/0625/4-4-safety',
    },
  ],
}

const CHEMISTRY_TRACK: ExpresswayTrackConfig = {
  id: 'chemistry',
  icon: '🧪',
  tabLabel: {
    en: 'Unit 2: Acids & Bases',
    zh: 'Unit 2: 酸与碱',
  },
  tabStatus: {
    en: 'Review',
    zh: '已学复习',
  },
  headerBadge: {
    en: 'Sky G8 Revision · Chemistry Unit 2: Acids & Bases',
    zh: 'Sky G8 已学复习 · 化学 Unit 2: 酸与碱',
  },
  title: {
    en: 'Sky G8 Chemistry Expressway · Acids & Bases',
    zh: 'Sky G8 化学酸碱直通车',
  },
  subtitle: {
    en: 'Direct high-frequency pathways for Cambridge 0620 Acids, Bases & Salts with interactive simulations, reaction decision trees, and volumetric analysis bench.',
    zh: '专为 Sky G8 化学酸碱单元定制的母舰直通车：直达强弱电离模拟、三种制盐路径决策树与 Paper 5/6 滴定实操台。',
  },
  cards: [
    {
      id: 'acids-bases-ph',
      icon: '🧪',
      badge: {
        en: '0620.7.1 · Core Simulation',
        zh: '0620.7.1 · 强弱电离对比',
      },
      title: {
        en: 'Acids, Bases & pH Simulation',
        zh: '酸碱与 pH 仿真',
      },
      desc: {
        en: 'Titrate strong and weak acids side by side. Compare degree of dissociation, [H⁺] concentration, and indicator color transitions.',
        zh: '并排对比强酸与弱酸。同浓度下直观感受完全电离与部分电离差异、pH 曲线突跃与指示剂变色。',
      },
      cta: {
        en: 'Launch Simulation ➔',
        zh: '进入酸碱仿真 ➔',
      },
      path: '/lesson/0620/7-1-acids-bases',
    },
    {
      id: 'salts-preparation',
      icon: '⚗️',
      badge: {
        en: '0620.7.3 · Synthesis Tree',
        zh: '0620.7.3 · 三种制盐路径',
      },
      title: {
        en: 'Soluble Salts & Precipitation',
        zh: '可溶盐与沉淀制备法',
      },
      desc: {
        en: 'Three-way salt synthesis decision tree: excess insoluble base, titration with indicator, and ionic precipitation with filtration.',
        zh: '三种制盐路线决策树：过量难溶碱/碳酸盐法、酸碱滴定法与复分解沉淀法，含结晶与纯化全流程。',
      },
      cta: {
        en: 'Explore Routes ➔',
        zh: '进入制备法 ➔',
      },
      path: '/lesson/0620/7-3-salts',
    },
    {
      id: 'titration-practical',
      icon: '🔬',
      badge: {
        en: 'Paper 5/6 · Practical Lab',
        zh: 'Paper 5/6 · 虚拟实验台',
      },
      title: {
        en: 'Acid–Base Titration Workbench',
        zh: '酸碱滴定虚拟实验室',
      },
      desc: {
        en: 'Burette eye-level meniscus reading, white tile color transitions (methyl orange peach, thymolphthalein blue), and concordant titres (±0.10 cm³).',
        zh: '滴定管凹液面平视读数、白瓷板指示剂终点敏锐变色、有效重合体积 (Concordant Titres ≤0.10 cm³) 与容量分析。',
      },
      cta: {
        en: 'Launch Practical Lab ➔',
        zh: '直达滴定实验台 ➔',
      },
      path: '/practical?tab=titration',
    },
  ],
}

export const SKY_G8_EXPRESSWAY = {
  defaultTrack: 'physics' as ExpresswayTrackId,
  sectionAriaLabel: {
    en: 'Sky G8 Dual-Subject Expressway',
    zh: 'Sky G8 双学科直通车',
  } as Bilingual,
  switcherLabel: {
    en: 'Switch Subject Track',
    zh: '切换学科直通车',
  } as Bilingual,
  physics: PHYSICS_TRACK,
  chemistry: CHEMISTRY_TRACK,
  companionHeading: {
    en: 'Sky G8 External Interactive Practice & Exam Rush',
    zh: 'Sky G8 外部联动 · 互动沙盒与冲刺刷题',
  } as Bilingual,
  externalLinks: [
    {
      id: 'sky-electricity-sandbox',
      icon: '⚡',
      badge: {
        en: 'sky.igcse.xyz · Interactive Sandbox',
        zh: 'sky.igcse.xyz · 互动沙盒',
      },
      title: {
        en: 'Electricity Interactive Sandbox',
        zh: '电学互动沙盒实验室',
      },
      desc: {
        en: 'Hands-on triboelectric rubbing, electroscope, and circuit experiments built for Sky G8 Unit 3.',
        zh: '专为 Sky G8 Unit 3 打造的静电摩擦、验电器与电路实操互动沙盒。',
      },
      cta: {
        en: 'Open Sandbox ↗',
        zh: '前往互动沙盒 ↗',
      },
      url: 'https://sky.igcse.xyz/electricity/',
    },
    {
      id: 'sky-phys-exam-rush',
      icon: '🔥',
      badge: {
        en: 'sky.igcse.xyz · Exam Rush',
        zh: 'sky.igcse.xyz · 考前冲刺',
      },
      title: {
        en: 'Physics Unit 3 Exam Rush',
        zh: '物理 U3 电学冲刺刷题',
      },
      desc: {
        en: 'Rapid-fire G8 Electricity terminology, I = Q/t unit-conversion drills, and exam-style checkpoint sprints.',
        zh: '高频 G8 电学术语、I = Q/t 单位换算特训与限时冲刺刷题通关。',
      },
      cta: {
        en: 'Start Exam Rush ↗',
        zh: '进入冲刺刷题 ↗',
      },
      url: 'https://sky.igcse.xyz/g8_phys_exam_rush.html',
    },
  ] as ExpresswayExternalLink[],
  // Backwards-compatible aliases pointing to default (physics) track
  headerBadge: PHYSICS_TRACK.headerBadge,
  title: PHYSICS_TRACK.title,
  subtitle: PHYSICS_TRACK.subtitle,
  cards: PHYSICS_TRACK.cards,
}
