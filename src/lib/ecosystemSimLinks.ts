/**
 * Contextual deep-link matrix from Main Hub lessons (0610 / 0620 / 0625)
 * to verified PhET HTML5 simulations and companion sub-site labs.
 *
 * Zero-CJK rule: All bilingual copy lives in this data module and is rendered via <T value={...} />.
 */

import type { Bilingual } from '@/content/types'

export const VALID_PHET_SIM_IDS = [
  'states-of-matter',
  'diffusion',
  'gas-properties',
  'build-an-atom',
  'isotopes-and-atomic-mass',
  'rutherford-scattering',
  'build-a-molecule',
  'molecule-shapes',
  'balancing-chemical-equations',
  'reactants-products-and-leftovers',
  'molarity',
  'concentration',
  'ph-scale',
  'acid-base-solutions',
  'density',
  'energy-forms-and-changes',
  'wave-on-a-string',
  'balloons-and-static-electricity',
  'coulombs-law',
  'alpha-decay',
  'beta-decay',
  'membrane-transport',
] as const

export type ValidPhetSimId = (typeof VALID_PHET_SIM_IDS)[number]

export type EcosystemSimProvider = 'phet' | 'zperiod' | 'sky'

export interface EcosystemSimLink {
  id: string
  provider: EcosystemSimProvider
  icon: string
  badge: Bilingual
  title: Bilingual
  desc: Bilingual
  cta: Bilingual
  url: string
}

const PHET_BASE = 'https://phet.igcse.xyz/?sim='

function phetLink(
  simId: ValidPhetSimId,
  icon: string,
  title: Bilingual,
  desc: Bilingual
): EcosystemSimLink {
  return {
    id: `phet-${simId}`,
    provider: 'phet',
    icon,
    badge: {
      en: 'PhET HTML5 Lab · phet.igcse.xyz',
      zh: 'PhET 互动仿真 · phet.igcse.xyz',
    },
    title,
    desc,
    cta: {
      en: 'Launch Simulation ↗',
      zh: '打开仿真实验 ↗',
    },
    url: `${PHET_BASE}${simId}`,
  }
}

export const ECOSYSTEM_SIM_UI = {
  heading: {
    en: 'Interactive Ecosystem Simulations',
    zh: '生态子站互动仿真直达',
  } satisfies Bilingual,
  subtitle: {
    en: 'Launch verified PhET HTML5 labs and companion interactive benches matched directly to this lesson.',
    zh: '直达与本课时考点精准匹配的 PhET HTML5 经典仿真与生态子站专属实验台。',
  } satisfies Bilingual,
} as const

export const LESSON_ECOSYSTEM_SIM_LINKS: Record<string, EcosystemSimLink[]> = {
  '0620/1-1-states-of-matter': [
    phetLink(
      'states-of-matter',
      '🧊',
      { en: 'States of Matter', zh: '物质三态与相变' },
      {
        en: 'Heat, cool, and compress atoms and molecules across solid, liquid, and gas phases.',
        zh: '加热、冷却与加压观察粒子在固态、液态、气态间的排布与运动变化。',
      }
    ),
    phetLink(
      'diffusion',
      '💨',
      { en: 'Diffusion', zh: '气体粒子扩散' },
      {
        en: 'Compare diffusion rates by varying particle mass, temperature, and concentration.',
        zh: '调节粒子相对分子质量、温度与浓度，直观比较扩散速率差异。',
      }
    ),
    phetLink(
      'gas-properties',
      '🎈',
      { en: 'Gas Properties', zh: '气体压强与分子动理论' },
      {
        en: 'Pump gas particles into a chamber and observe wall collisions, pressure, and temperature.',
        zh: '向密闭容器泵入气体粒子，探究碰撞频率、压强、体积与温度关系。',
      }
    ),
  ],

  '0620/2-2-atomic-structure': [
    phetLink(
      'build-an-atom',
      '⚛️',
      { en: 'Build an Atom', zh: '搭建原子结构' },
      {
        en: 'Add protons, neutrons, and electrons to check element identity, net charge, and mass number.',
        zh: '自由拼装质子、中子与电子，实时核对元素符号、净电荷与质量数。',
      }
    ),
    phetLink(
      'isotopes-and-atomic-mass',
      '⚖️',
      { en: 'Isotopes & Atomic Mass', zh: '同位素与相对原子质量' },
      {
        en: 'Mix natural isotope abundances and watch the weighted average atomic mass update live.',
        zh: '调配天然同位素丰度，实时验证加权平均相对原子质量 Aᵣ 的计算。',
      }
    ),
    phetLink(
      'rutherford-scattering',
      '🎯',
      { en: 'Rutherford Scattering', zh: '卢瑟福 α 粒子散射实验' },
      {
        en: 'Fire alpha particles at gold nuclei and compare the nuclear model against plum pudding.',
        zh: '发射 α 粒子轰击金原子核，对比核式结构模型与葡萄干布丁模型。',
      }
    ),
  ],

  '0620/2-4-bonding': [
    phetLink(
      'build-a-molecule',
      '🧬',
      { en: 'Build a Molecule', zh: '搭建共价分子' },
      {
        en: 'Assemble atoms into covalent molecules and inspect 3D space-filling and ball-and-stick views.',
        zh: '用单个原子拼装常见共价分子，切换查看 3D 球棍与比例模型。',
      }
    ),
    phetLink(
      'molecule-shapes',
      '📐',
      { en: 'Molecule Shapes', zh: '分子空间构型' },
      {
        en: 'Explore how bonding pairs and lone pairs determine 3D molecular geometry and bond angles.',
        zh: '探究成键电子对与孤对电子如何决定分子三维几何构型与键角。',
      }
    ),
    {
      id: 'zperiod-shape',
      provider: 'zperiod',
      icon: '🧪',
      badge: {
        en: '3D Periodic Lab · zperiod.igcse.xyz',
        zh: '3D 周期表工坊 · zperiod.igcse.xyz',
      },
      title: {
        en: '3D Molecular Shape Studio',
        zh: '3D 分子构型工坊',
      },
      desc: {
        en: 'Inspect interactive 3D VSEPR molecular structures and orbital geometry on zperiod.igcse.xyz.',
        zh: '在 zperiod.igcse.xyz 交互式旋转观察 3D VSEPR 分子空间构型与键角。',
      },
      cta: {
        en: 'Open 3D Shape Lab ↗',
        zh: '打开 3D 分子工坊 ↗',
      },
      url: 'https://zperiod.igcse.xyz/shape/',
    },
  ],

  '0620/3-1-formulae-equations': [
    phetLink(
      'balancing-chemical-equations',
      '⚖️',
      { en: 'Balancing Chemical Equations', zh: '化学方程式配平' },
      {
        en: 'Balance synthesis, decomposition, and combustion equations with live atom-count scales.',
        zh: '借助实时原子天平，练习化合、分解与燃烧反应方程式配平。',
      }
    ),
    phetLink(
      'reactants-products-and-leftovers',
      '🥪',
      { en: 'Reactants, Products & Leftovers', zh: '限量反应物与过量剩余' },
      {
        en: 'Visualise limiting reactants and excess leftovers across chemical reactions.',
        zh: '直观理解化学计量中的限量反应物（Limiting Reactant）与过量剩余。',
      }
    ),
    phetLink(
      'molarity',
      '🧫',
      { en: 'Molarity', zh: '物质的量浓度 (mol/dm³)' },
      {
        en: 'Adjust moles of solute and solution volume to observe concentration changes and saturation.',
        zh: '调节溶质摩尔数与溶液体积，观察摩尔浓度变化与饱和析出临界点。',
      }
    ),
    phetLink(
      'concentration',
      '💧',
      { en: 'Concentration', zh: '溶液稀释与蒸发浓缩' },
      {
        en: 'Add solute, dilute with water, or evaporate solvent while tracking molar concentration.',
        zh: '通过加溶质、加水稀释或蒸发溶剂，实时测定溶液浓度演变。',
      }
    ),
  ],

  '0620/7-1-acids-bases': [
    phetLink(
      'ph-scale',
      '🌈',
      { en: 'pH Scale', zh: 'pH 标度与稀释效应' },
      {
        en: 'Test everyday liquids, dilute with water, and compare H₃O⁺ vs OH⁻ concentrations.',
        zh: '测定常见液体 pH 值并加水稀释，对比 H₃O⁺ 与 OH⁻ 离子浓度变化。',
      }
    ),
    phetLink(
      'acid-base-solutions',
      '⚗️',
      { en: 'Acid–Base Solutions', zh: '强弱酸碱电离度对比' },
      {
        en: 'Compare strong vs weak acids and bases via pH meter, indicator paper, and conductivity.',
        zh: '用 pH 计、试纸与导电灯泡直观对比强弱酸碱的完全与部分电离。',
      }
    ),
  ],

  '0620/9-4-reactivity-series': [
    {
      id: 'sky-reactivity',
      provider: 'sky',
      icon: '🔥',
      badge: {
        en: 'Sky G8 Interactive Lab · sky.igcse.xyz',
        zh: 'Sky G8 互动实验台 · sky.igcse.xyz',
      },
      title: {
        en: 'Metal Reactivity & Displacement Sandbox',
        zh: '金属活动性顺序与置换仿真沙盒',
      },
      desc: {
        en: 'Test metals against water, dilute acid, and salt solutions to rank the reactivity series.',
        zh: '交互式测试金属与水、稀酸及盐溶液的置换反应，归纳金属活动性顺序。',
      },
      cta: {
        en: 'Open Reactivity Lab ↗',
        zh: '进入金属活动性实验 ↗',
      },
      url: 'https://sky.igcse.xyz/reactivity/',
    },
  ],

  '0620/12-5-tests': [
    {
      id: 'zperiod-flame',
      provider: 'zperiod',
      icon: '🔥',
      badge: {
        en: '3D Periodic Lab · zperiod.igcse.xyz',
        zh: '3D 周期表工坊 · zperiod.igcse.xyz',
      },
      title: {
        en: 'Interactive Flame Test & Emission Bench',
        zh: '金属离子焰色反应仿真实验台',
      },
      desc: {
        en: 'Identify Li⁺, Na⁺, K⁺, Ca²⁺, Ba²⁺, and Cu²⁺ cations by their characteristic flame colours.',
        zh: '在线实操 Li⁺、Na⁺、K⁺、Ca²⁺、Ba²⁺、Cu²⁺ 等金属阳离子特征焰色检验。',
      },
      cta: {
        en: 'Open Flame Test Lab ↗',
        zh: '进入焰色反应实验 ↗',
      },
      url: 'https://zperiod.igcse.xyz/flame/',
    },
  ],

  '0625/1-3-mass-density': [
    phetLink(
      'density',
      '🧱',
      { en: 'Density', zh: '密度与沉浮实验' },
      {
        en: 'Drop mystery blocks into water to measure mass, displaced volume, and density ρ = m/V.',
        zh: '将未知材质物块投入水槽，实测质量、排水体积与密度公式 ρ = m/V。',
      }
    ),
  ],

  '0625/1-7-energy': [
    phetLink(
      'energy-forms-and-changes',
      '⚙️',
      { en: 'Energy Forms & Changes', zh: '能量转化与守恒系统' },
      {
        en: 'Trace thermal, mechanical, electrical, and light energy flows across heating and generator systems.',
        zh: '追踪热能、机械能、电能与光能在加热与发电系统中的转化与守恒。',
      }
    ),
  ],

  '0625/3-1-waves': [
    phetLink(
      'wave-on-a-string',
      '🌊',
      { en: 'Wave on a String', zh: '绳波传播、振幅与频率' },
      {
        en: 'Control amplitude, frequency, damping, and tension to measure wavelength and wave speed.',
        zh: '调节振幅、频率、阻尼与张力，观察横波传播并测量波长与波速。',
      }
    ),
  ],

  '0625/4-2-1-electric-charge': [
    phetLink(
      'balloons-and-static-electricity',
      '🎈',
      { en: 'Balloons & Static Electricity', zh: '气球摩擦起电与感应贴墙' },
      {
        en: 'Rub balloons on a wool jumper and watch electron transfer and wall charge induction live.',
        zh: '在毛衣上摩擦气球，动态观察电子转移与中性墙面感应起电贴墙过程。',
      }
    ),
    phetLink(
      'coulombs-law',
      '⚡',
      { en: 'Coulomb’s Law', zh: '库仑定律与静电力' },
      {
        en: 'Vary charge magnitude and separation distance to explore inverse-square electrostatic forces.',
        zh: '调节电荷量大小与间距，定量探究静电力同斥异吸与平方反比规律。',
      }
    ),
    {
      id: 'sky-electricity',
      provider: 'sky',
      icon: '🔌',
      badge: {
        en: 'Sky G8 Interactive Lab · sky.igcse.xyz',
        zh: 'Sky G8 互动沙盒 · sky.igcse.xyz',
      },
      title: {
        en: 'Sky G8 Electricity Sandbox',
        zh: 'Sky G8 电学综合互动沙盒',
      },
      desc: {
        en: 'Interactive G8 Unit 3 playground for triboelectric series, electroscope, and I = Q/t drills.',
        zh: '配套 G8 Unit 3 电学沙盒：实操起电序列、金箔验电器与 I = Q/t 计算训练。',
      },
      cta: {
        en: 'Open Electricity Sandbox ↗',
        zh: '进入电学互动沙盒 ↗',
      },
      url: 'https://sky.igcse.xyz/electricity/',
    },
  ],

  '0625/5-2-radioactivity': [
    phetLink(
      'alpha-decay',
      '☢️',
      { en: 'Alpha Decay', zh: 'α 衰变与半衰期' },
      {
        en: 'Observe polonium-211 alpha emission and statistical half-life decay curves.',
        zh: '观察钋-211 释放 α 粒子的随机衰变过程与半衰期统计曲线。',
      }
    ),
    phetLink(
      'beta-decay',
      '⚛️',
      { en: 'Beta Decay', zh: 'β 衰变与核子转化' },
      {
        en: 'Watch a neutron transform into a proton plus a beta particle in hydrogen-3 and carbon-14.',
        zh: '观察氢-3 与碳-14 中子转化为质子并释放 β 粒子的核衰变过程。',
      }
    ),
  ],

  '0610/3-1-transport': [
    phetLink(
      'diffusion',
      '🧬',
      { en: 'Diffusion', zh: '分子扩散速率探究' },
      {
        en: 'Investigate how temperature, particle mass, and concentration gradient drive net diffusion.',
        zh: '探究温度、粒子质量与浓度梯度如何决定净扩散方向与速率。',
      }
    ),
    phetLink(
      'membrane-transport',
      '🧫',
      { en: 'Membrane Transport', zh: '细胞膜跨膜运输机制' },
      {
        en: 'Compare simple diffusion, facilitated channels, and active transport across a cell membrane.',
        zh: '对比简单扩散、通道蛋白协助扩散与细胞膜主动运输的跨膜机制。',
      }
    ),
  ],
}

export function getLessonSimLinks(subject: string, slug: string): EcosystemSimLink[] {
  return LESSON_ECOSYSTEM_SIM_LINKS[`${subject}/${slug}`] ?? []
}
