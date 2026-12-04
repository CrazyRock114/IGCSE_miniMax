import type { G8ElectricityGuideExtra } from '@/content/types'

export const g8ElectricityGuideData: G8ElectricityGuideExtra = {
  id: 'g8-electricity-l1-l6-guide',
  type: 'g8-electricity-guide',
  title: {
    en: 'Sky G8 Physics Unit 3 · Lessons 1–6 Intensive Guide',
    zh: 'Sky G8 物理 Unit 3 电学 · L1–L6 官方原图精讲指南',
  },
  hint: {
    en: 'Aligned with G8 Unit 3 Lessons 1–6 PPT (57 slides) & Workbook p.8–48: electrostatics, triboelectric series, induction, conductors, electric fields, and I = Q/t.',
    zh: '严格对齐 G8 Unit 3 L1–L6 课堂 PPT（57 页）与学生练习册 p.8–48：摩擦起电、起电序列、验电器、导体绝缘体微观模型、电场线与电流公式 I = Q/t。',
  },

  sections: [
    {
      id: 'l1-static-friction',
      title: {
        en: 'L1 · Electric Charge & Triboelectric Series',
        zh: 'L1 · 静电荷、摩擦起电与起电序列',
      },
      badge: {
        en: 'Lesson 1 · Slides 1–15 · Workbook Task 1.1–1.4',
        zh: '第 1 课 · 讲义 S1–S15 · 练习册 Task 1.1–1.4',
      },
      subtitle: {
        en: 'Why neutral atoms become charged when insulators are rubbed together, and how to predict positive vs negative polarity.',
        zh: '中性原子为何在绝缘体摩擦后带电，以及如何用起电序列判断谁得电子、谁失电子。',
      },
      description: {
        en: 'Atoms start electrically neutral because they contain equal numbers of positive protons and negative electrons. When two insulators are rubbed together, loosely bound outer electrons transfer from one surface to the other — protons never move because they are locked in the nucleus.',
        zh: '物体最初呈电中性，因为原子内正电荷质子与负电荷电子数量相等。当两种绝缘体相互摩擦时，外层束缚较松的电子会从一个表面转移到另一个表面——质子被锁在原子核内，绝不会移动。',
      },
      image: '/images/g8-electricity/01-charging-by-friction.png',
      secondaryImage: '/images/g8-electricity/02-triboelectric-series.png',
      imageCaption: {
        en: 'Left: Neutral rag and neutral PVC pipe before electron transfer by friction. Right: Triboelectric Series — materials higher up lose electrons (+) while materials lower down gain electrons (−).',
        zh: '左图：摩擦起电前呈电中性的抹布与 PVC 管。右图：摩擦起电序列（Triboelectric Series）——越靠上的材料越容易失电子带正电 (+)，越靠下越容易得电子带负电 (−)。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Rule of Electron Transfer Only',
            zh: '唯一载体：只有电子会转移',
          },
          body: {
            en: 'Gaining electrons → net negative (−) charge.\nLosing electrons → net positive (+) charge.\nLike charges repel; opposite charges attract.',
            zh: '得到电子 → 带净负电 (−)。\n失去电子 → 带净正电 (+)。\n同种电荷相互排斥，异种电荷相互吸引。',
          },
        },
        {
          title: {
            en: 'Reading the Triboelectric Series',
            zh: '起电序列速查法',
          },
          body: {
            en: 'Example (Slide 11): Rubbing a glass rod with cotton — glass sits higher so it loses electrons (+); cotton sits lower so it gains electrons (−).',
            zh: '课堂例题（S11）：玻璃棒与棉布摩擦——玻璃在序列上方，失去电子带正电 (+)；棉布在下方，得到电子带负电 (−)。',
          },
        },
      ],
      keyTakeaway: {
        en: 'Never write "positive charges moved" or "protons transferred". Always state which material lost or gained electrons.',
        zh: '答题禁区：严禁写“正电荷转移”或“质子移动”。必须明确写出“电子从 A 转移到 B，因此 A 失电子带正电、B 得电子带负电”。',
      },
      quiz: {
        question: {
          en: 'According to the Triboelectric Series, wool sits higher than rubber. When a rubber balloon is rubbed on a wool jumper, what happens?',
          zh: '在起电序列中，羊毛位于橡胶上方。将橡胶气球在羊毛毛衣上摩擦后，会发生什么？',
        },
        options: [
          {
            en: 'Protons transfer from the balloon to the jumper.',
            zh: '质子从气球转移到毛衣上。',
          },
          {
            en: 'Electrons transfer from the wool jumper to the rubber balloon, making the balloon negative.',
            zh: '电子从羊毛毛衣转移到橡胶气球，使气球带负电。',
          },
          {
            en: 'Electrons transfer from the rubber balloon to the wool jumper, making the balloon positive.',
            zh: '电子从橡胶气球转移到羊毛毛衣，使气球带正电。',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Wool is higher on the Triboelectric Series so it loses electrons (+); rubber is lower so it gains electrons and becomes negatively charged (−).',
          zh: '羊毛在起电序列上方，容易失去电子带正电；橡胶在下方，得到电子从而带负电。',
        },
      },
    },
    {
      id: 'l2-induction-electroscope',
      title: {
        en: 'L2 · Balloon Induction & Gold-Leaf Electroscope',
        zh: 'L2 · 气球感应贴墙与金箔验电器',
      },
      badge: {
        en: 'Lesson 2 · Slides 14 & 18–23 · Workbook Task 2.1',
        zh: '第 2 课 · 讲义 S14、S18–S23 · 练习册 Task 2.1',
      },
      subtitle: {
        en: 'How a charged object attracts a neutral insulator by induction, and how a gold-leaf electroscope detects static charge.',
        zh: '带电体如何通过静电感应吸引中性物体，以及金箔验电器检验电荷的完整微观过程。',
      },
      description: {
        en: 'Even a neutral object can be attracted by a charged balloon because electrons on the neutral surface are repelled away, inducing an opposite charge on the near face. A gold-leaf electroscope uses the same electrostatic repulsion to make a thin gold leaf diverge.',
        zh: '即使墙面呈电中性，带负电的气球靠近时也会把墙面表层电子推开，使近表面感应出正电从而相吸。金箔验电器则利用同种电荷排斥使轻薄金箔张开，用于检验物体是否带电。',
      },
      image: '/images/g8-electricity/03-balloon-induction-wall.png',
      secondaryImage: '/images/g8-electricity/04-gold-leaf-electroscope.png',
      imageCaption: {
        en: 'Left: Charged balloon repels electrons inside the neutral wall, inducing a positive surface charge. Right: Gold-leaf electroscope — metal disc, insulating collar, metal stem & plate, hinged gold leaf.',
        zh: '左图：带负电气球排斥墙面表层电子，在近表面感应出正电荷。右图：金箔验电器结构图（金属盘、绝缘套、金属杆、金属片、金箔与玻璃窗）。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Gold-Leaf Electroscope Mechanism',
            zh: '验电器张开原理（Task 2.1）',
          },
          body: {
            en: '1. Initially charges on the electroscope are evenly distributed.\n2. Bringing a negatively charged rod near the metal disc repels electrons down the stem into the metal plate and gold leaf.\n3. Both plate and leaf become negative — like charges repel, so the gold leaf rises.',
            zh: '1. 初始状态下，验电器上正负电荷均匀分布。\n2. 带负电棒靠近金属盘时，电子被排斥并沿金属杆向下涌向金属片和金箔。\n3. 金属片与金箔均带负电，同种电荷相互排斥，金箔随之张开。',
          },
        },
        {
          title: {
            en: 'Van de Graaff Applications',
            zh: '范德格拉夫起电机现象（S20–S23）',
          },
          body: {
            en: 'Hair strands stand on end and stacked metal cake cases fly off the dome because every strand or case receives the same sign of charge and repels its neighbours.',
            zh: '头发竖起、金属纸托逐个飞离球壳，都是因为它们获得同种电荷后彼此剧烈排斥。',
          },
        },
      ],
      keyTakeaway: {
        en: 'For induction questions, always distinguish between the repelled electrons (which move slightly away) and the fixed positive nuclei left exposed at the near surface.',
        zh: '静电感应题必写清两点：是“电子被排斥退后”，从而在靠近带电体的一侧留下“感应正电荷”，并非正电荷跑到了表面。',
      },
      quiz: {
        question: {
          en: 'A negatively charged polythene rod is held close to (without touching) the metal disc of an uncharged gold-leaf electroscope. Why does the gold leaf rise?',
          zh: '将一根带负电的聚乙烯棒靠近（不接触）不带电金箔验电器的金属盘，金箔为何张开？',
        },
        options: [
          {
            en: 'Electrons are repelled down to the plate and gold leaf, so both become negative and repel each other.',
            zh: '电子被排斥到下方的金属片与金箔上，两者均带负电从而相互排斥。',
          },
          {
            en: 'Protons flow down from the metal disc into the gold leaf.',
            zh: '质子从金属盘流向金箔导致排斥。',
          },
          {
            en: 'Air molecules push the gold leaf upwards.',
            zh: '空气分子把金箔向上吹起。',
          },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Negative electrons in the metal conductor are repelled away from the negative rod down to the stem, plate, and gold leaf; like negative charges repel so the leaf diverges.',
          zh: '金属导体中的自由电子受负电棒排斥向下聚集在金属片与金箔上，同种负电荷相斥使金箔张开。',
        },
      },
    },
    {
      id: 'l3-conductors-insulators',
      title: {
        en: 'L3 · Conductors, Insulators & Delocalised Electrons',
        zh: 'L3 · 导体、绝缘体与自由电子海模型',
      },
      badge: {
        en: 'Lesson 3 · Slides 26–35 · Workbook Task 3.1–3.3',
        zh: '第 3 课 · 讲义 S26–S35 · 练习册 Task 3.1–3.3',
      },
      subtitle: {
        en: 'Microscopic electron structure of metals vs insulators, graphite exception, and why copper beats silver for real wires.',
        zh: '金属与绝缘体的微观电子结构差异、石墨特例，以及实际导线为何选用铜而非导电性最好的银。',
      },
      description: {
        en: 'All materials contain electrons. The difference is mobility: metals (and graphite, a non-metal exception) have a "sea of delocalised electrons" free to move through the lattice when a voltage is applied, whereas insulators hold their electrons tightly bound inside atomic orbitals.',
        zh: '所有物质都含有电子，关键区别在于电子能否自由移动：金属（以及非金属特例石墨）拥有“离域自由电子海”，加上电压后即可定向流动；而绝缘体的电子被紧紧束缚在原子轨道中无法流动。',
      },
      image: '/images/g8-electricity/05-conductors-vs-insulators.png',
      secondaryImage: '/images/g8-electricity/06-delocalised-electrons-metal.png',
      imageCaption: {
        en: 'Left: Simple bulb circuit test distinguishing insulating ceramics (lamp off) from conducting metals (lamp on). Right: Positive metal ions surrounded by a sea of delocalised electrons.',
        zh: '左图：小灯泡通断实验区分绝缘陶瓷（灯不亮）与导体金属（灯亮）。右图：金属正离子晶格与自由移动的“离域电子海”微观结构。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Conductors vs Insulators (Electron Model)',
            zh: '导体与绝缘体微观对比',
          },
          body: {
            en: 'Conductors (copper, silver, aluminium, graphite): contain free/delocalised outer electrons.\nInsulators (plastic, rubber, glass, ceramic): electrons are tightly bound to atoms — static charge stays trapped on the surface.',
            zh: '导体（铜、银、铝、石墨）：含自由离域外层电子，电荷可顺畅流动。\n绝缘体（塑料、橡胶、玻璃、陶瓷）：电子被原子紧束缚，电荷无法流动，故易积累静电。',
          },
        },
        {
          title: {
            en: 'Which Metal Is Best for the Job? (Task 3.3)',
            zh: '工程选材：为什么不用银做电线？（Task 3.3）',
          },
          body: {
            en: 'Silver has the highest conductivity (100% IACS) but is too expensive and tarnishes.\nCopper (96.9% IACS) offers the best cost-performance for household cables; aluminium is lighter for overhead power lines; gold resists corrosion in micro-contacts.',
            zh: '银导电性第一（100% IACS）但造价太高且易氧化发黑；铜（96.9% IACS）性价比最高用于室内导线；铝密度小用于高压架空线；金耐腐蚀用于精密触点。',
          },
        },
      ],
      keyTakeaway: {
        en: 'Never claim "insulators have no electrons". Always write "insulators have no FREE (delocalised) electrons". Remember graphite is a non-metal conductor!',
        zh: '高频判错点：绝不能说“绝缘体没有电子”，必须说“没有自由/离域电子”。同时牢记非金属导电特例：石墨（Graphite）。',
      },
      quiz: {
        question: {
          en: 'Which statement accurately explains why plastic is an electrical insulator while copper is a conductor?',
          zh: '以下哪项准确解释了为何塑料是绝缘体而铜是导体？',
        },
        options: [
          {
            en: 'Plastic atoms contain no electrons at all.',
            zh: '塑料原子中根本不含电子。',
          },
          {
            en: 'Copper has delocalised electrons that can move freely; plastic’s electrons are tightly bound to their atoms.',
            zh: '铜拥有可自由移动的离域电子，而塑料的电子被紧紧束缚在原子中。',
          },
          {
            en: 'Copper has free protons that carry charge along the wire.',
            zh: '铜拥有能沿导线移动的自由质子。',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Both copper and plastic contain electrons, but only conductors like copper possess delocalised outer electrons able to flow.',
          zh: '铜和塑料都含电子，但只有铜这类导体拥有可以自由定向移动的离域电子。',
        },
      },
    },
    {
      id: 'l4-electric-fields',
      title: {
        en: 'L4 · Electric Fields & Field Line Patterns',
        zh: 'L4 · 电场定义与常见电场线图谱',
      },
      badge: {
        en: 'Lesson 4 · Slides 36–43 · Workbook Task 4.1–4.3',
        zh: '第 4 课 · 讲义 S36–S43 · 练习册 Task 4.1–4.3',
      },
      subtitle: {
        en: 'Direction convention, radial point-charge fields, uniform parallel-plate fields, and reading field strength from line density.',
        zh: '电场线方向约定、点电荷径向电场、平行板匀强电场，以及从疏密判断电场强弱。',
      },
      description: {
        en: 'An electric field is a region in which a charged particle experiences an electrostatic force. Field lines are always drawn in the direction a positive test charge would move: radially outward from a positive charge, radially inward toward a negative charge, and straight, parallel, evenly spaced from (+) to (−) between parallel plates.',
        zh: '电场是带电粒子在其中会受到静电力的空间区域。电场线方向始终规定为“正试探电荷受力的方向”：正点电荷径向向外，负点电荷径向向内；平行板之间为从正极板指向负极板的笔直、平行、等间距匀强电场线。',
      },
      image: '/images/g8-electricity/07-electric-field-point-charges.png',
      imageCaption: {
        en: 'Radial electric field lines around isolated point charges: pointing outward from (+) and inward toward (−). Closer spacing near the charge indicates a stronger electric field.',
        zh: '孤立点电荷的径向电场线图谱：正电荷向外发散，负电荷向内汇聚；越靠近电荷电场线越密集，表示场强越大。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Three Rules of Electric Field Lines',
            zh: '电场线三大作图铁律',
          },
          body: {
            en: '1. Arrows always point away from (+) and towards (−).\n2. Closer lines = stronger field; wider spacing = weaker field.\n3. Field lines never cross each other and meet conductor surfaces at 90°.',
            zh: '1. 箭头永远从正电荷 (+) 出发、指向负电荷 (−)。\n2. 线条越密场强越大，越疏场强越小。\n3. 电场线永不相交，且垂直于导体表面。',
          },
        },
        {
          title: {
            en: 'Charged Conductor & Vector Superposition',
            zh: '带电导体分布与矢量叠加（Task 4.2–4.3）',
          },
          body: {
            en: 'Excess charge on a conductor sits on its outer surface, and the electric field is strongest at sharp points. Between two like charges, their opposing field vectors cancel at the midpoint.',
            zh: '带电导体的净电荷全部分布在外表面，尖端处电场最强。两个同种电荷连线中点处，两矢量电场方向相反相互抵消。',
          },
        },
      ],
      keyTakeaway: {
        en: 'Always check arrow direction before submitting a sketch: OUT of positive (+), INTO negative (−). Use the interactive simulation above on this page to compare point charges vs parallel plates.',
        zh: '画图交卷前务必复核箭头方向：正出负进（+ → −）。可直接结合本页上方的交互式电场仿真对比点电荷与平行板匀强电场。',
      },
      quiz: {
        question: {
          en: 'A small positive test charge is placed between two oppositely charged parallel metal plates. Which way does the electric force act on it?',
          zh: '将一个带正电的小试探电荷放入两块带异种电荷的平行金属板之间，它受到的电场力指向哪个方向？',
        },
        options: [
          {
            en: 'From the positive plate toward the negative plate, along the straight parallel field lines.',
            zh: '沿着笔直平行的电场线，从正极板指向负极板。',
          },
          {
            en: 'From the negative plate toward the positive plate.',
            zh: '从负极板指向正极板。',
          },
          {
            en: 'Zero force because the field is uniform.',
            zh: '合力为零，因为匀强电场各处相等。',
          },
        ],
        correctIndex: 0,
        explanation: {
          en: 'By definition, electric field lines show the direction of force on a positive charge — straight from the positive plate to the negative plate.',
          zh: '根据定义，电场线方向即正电荷受力方向，因此正电荷沿电场线从正极板被推向负极板。',
        },
      },
    },
    {
      id: 'l5-current-charge-formula',
      title: {
        en: 'L5 · Electric Current, Coulombs & I = Q / t',
        zh: 'L5 · 电流定义、库仑与公式 I = Q / t（含换算陷阱）',
      },
      badge: {
        en: 'Lesson 5 · Slides 44–55 · Workbook Task 5.1–5.2',
        zh: '第 5 课 · 讲义 S44–S55 · 练习册 Task 5.1–5.2',
      },
      subtitle: {
        en: 'Rate of flow of charge, 1 C = 6.24 × 10¹⁸ electrons, ammeter connection, and mastering minute-to-second conversions.',
        zh: '电荷流动速率、1 库仑 = 6.24 × 10¹⁸ 个电子、电流表串联接法，以及分钟转秒高频计算陷阱。',
      },
      description: {
        en: 'Electric current (I) is the rate of flow of electric charge around a closed circuit, measured in amperes (A) with an ammeter connected in series. Because individual electrons are tiny, charge (Q) is grouped in coulombs (C), where 1 A equals 1 C passing a point every 1 second.',
        zh: '电流（I）是闭合电路中电荷的流动速率，单位安培（A），用串联在电路中的电流表测量。由于单个电子电量极小，工程上用库仑（C）计量电荷量（Q）：1 A 即每秒有 1 C 电荷通过导线截面。',
      },
      image: '/images/g8-electricity/08-closed-circuit-electron-flow.png',
      secondaryImage: '/images/g8-electricity/09-large-vs-small-current.png',
      imageCaption: {
        en: 'Left: Electrons flowing continuously around a closed circuit driven by a cell. Right: Large current (many charges passing per second) vs small current (few charges passing per second).',
        zh: '左图：电源驱动下电子在闭合回路中持续定向流动。右图：大电流（每秒通过电荷多）与小电流（每秒通过电荷少）的直观对比。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Core Formula & Triangle Rearrangement',
            zh: '核心公式与变式（SI 国际单位制）',
          },
          body: {
            en: 'Q = charge in coulombs (C)\nI = current in amperes (A)\nt = time in SECONDS (s) — never leave in minutes!',
            zh: 'Q = 电荷量，单位库仑 (C)\nI = 电流，单位安培 (A)\nt = 时间，必须换算为秒 (s)！',
          },
          equation: 'Q = I \\times t \\quad \\Longleftrightarrow \\quad I = \\frac{Q}{t} \\quad \\Longleftrightarrow \\quad t = \\frac{Q}{I}',
        },
        {
          title: {
            en: 'Workbook Worked Trap: Minutes → Seconds!',
            zh: '练习册 Task 5.2 高频陷阱：分钟转秒！',
          },
          body: {
            en: 'Hairdryer: I = 3.6 A for 1 min → t = 60 s → Q = 3.6 × 60 = 216 C.\nOven: I = 22 A for 30 min → t = 30 × 60 = 1800 s → Q = 22 × 1800 = 39 600 C.\nAlso remember: 1 C = 6.24 × 10¹⁸ electrons.',
            zh: '吹风机：3.6 A 运行 1 分钟 → t = 60 s → Q = 3.6 × 60 = 216 C。\n烤箱：22 A 运行 30 分钟 → t = 30 × 60 = 1800 s → Q = 22 × 1800 = 39 600 C。\n换算常数：1 C = 6.24 × 10¹⁸ 个电子。',
          },
          equation: 'Q = 22\\,\\text{A} \\times (30 \\times 60\\,\\text{s}) = 39\\,600\\,\\text{C}',
        },
      ],
      keyTakeaway: {
        en: 'Before substituting into Q = I × t, circle the time unit! If the question gives minutes, multiply by 60; if hours, multiply by 3600; if mA, divide current by 1000.',
        zh: '代入 Q = I × t 前第一动作就是圈出时间单位！分钟 ×60 化秒，小时 ×3600 化秒；若电流给 mA（毫安）则 ÷1000 化 A。',
      },
      quiz: {
        question: {
          en: 'A torch draws a steady current of 0.4 A and runs for 15 minutes (Workbook Task 5.2). How much electric charge flows through the lamp?',
          zh: '手电筒工作电流为 0.4 A，持续点亮 15 分钟（练习册 Task 5.2 原题），通过灯泡的总电荷量是多少？',
        },
        options: [
          {
            en: '6 C (0.4 × 15)',
            zh: '6 C（直接用 0.4 × 15）',
          },
          {
            en: '360 C (0.4 × 15 × 60)',
            zh: '360 C（先化 15 min = 900 s，再算 0.4 × 900）',
          },
          {
            en: '2250 C (900 ÷ 0.4)',
            zh: '2250 C（误用 t ÷ I）',
          },
        ],
        correctIndex: 1,
        explanation: {
          en: 'Convert time to seconds first: t = 15 × 60 = 900 s. Then Q = I × t = 0.4 A × 900 s = 360 C.',
          zh: '必须先把 15 分钟换算为秒：t = 15 × 60 = 900 s，再代入 Q = I × t = 0.4 × 900 = 360 C。',
        },
      },
    },
    {
      id: 'l6-consolidation-review',
      title: {
        en: 'L6 · Unit Checkpoint & Cross-Topic Synthesis',
        zh: 'L6 · 阶段综合复盘与跨题型串联',
      },
      badge: {
        en: 'Lesson 6 · Slides 56–57 · Workbook Task 6.1–6.3',
        zh: '第 6 课 · 讲义 S56–S57 · 练习册 Task 6.1–6.3',
      },
      subtitle: {
        en: 'Connecting static electricity (L1–L4) with moving charge in circuits (L5) and checking common exam pitfalls.',
        zh: '打通静电（L1–L4）与动电（L5）的知识闭环，系统排查阶段测验高频失分点。',
      },
      description: {
        en: 'Lesson 6 consolidates all five foundations before moving to voltage and resistance: static electricity is trapped charge on insulators, whereas current electricity is the continuous flow of delocalised electrons around a closed conducting loop driven by a cell.',
        zh: '第 6 课在进入电压与电阻前完成全盘复盘：静电是绝缘体表面滞留的电荷，而电流是电源驱动下自由电子在闭合导体回路中的持续流动——两者本质都是电子的行为。',
      },
      image: '/images/g8-electricity/09-large-vs-small-current.png',
      secondaryImage: '/images/g8-electricity/07-electric-field-point-charges.png',
      imageCaption: {
        en: 'Synthesis view: Connecting charge flow rate in circuits (I = Q/t) with the underlying electrostatic forces and electric fields around charges.',
        zh: '知识串联视角：将闭合回路中的电荷流动速率（I = Q/t）与电荷周围的静电力和电场分布统一起来。',
      },
      bulletPoints: [
        {
          title: {
            en: 'Static vs Current Electricity Checklist',
            zh: '静电 vs 电流 核心辨析表',
          },
          body: {
            en: 'Static: Insulators rubbed → electrons transferred → charge stays put on surface.\nCurrent: Closed metal circuit + cell → delocalised electrons drift continuously → measured in A by a series ammeter.',
            zh: '静电：绝缘体摩擦 → 电子转移 → 电荷滞留表面不流走。\n电流：闭合金属回路 + 电源 → 离域电子持续定向流动 → 用串联电流表测安培数。',
          },
        },
        {
          title: {
            en: 'Full L1–L6 Symbol & Unit Sheet',
            zh: 'L1–L6 物理量符号与国际单位速查',
          },
          body: {
            en: 'Charge Q → Coulomb (C)\nCurrent I → Ampere (A), 1 A = 1 C/s\nTime t → Second (s)\nElementary count: 1 C = 6.24 × 10¹⁸ electrons.',
            zh: '电荷量 Q → 库仑 (C)\n电流 I → 安培 (A)，1 A = 1 C/s\n时间 t → 秒 (s)\n电子数量：1 C = 6.24 × 10¹⁸ 个电子。',
          },
          equation: '1\\,\\text{A} = 1\\,\\text{C/s}, \\qquad 1\\,\\text{C} = 6.24 \\times 10^{18}\\,e^-',
        },
      ],
      keyTakeaway: {
        en: 'Before every test question, ask two checks: (1) Are we talking about insulators (static) or conductors (current)? (2) Are all quantities in SI units (C, A, s)?',
        zh: '做题前先过两道安检：① 题目是绝缘体静电还是导体闭合电流？② 所有物理量是否都已化为国际单位（C、A、s）？',
      },
      quiz: {
        question: {
          en: 'A current of 4 A flows through a resistor until 800 C of charge has passed (Workbook Task 5.2). For how many seconds was the circuit switched on?',
          zh: '4 A 的电流通过一个电阻，累计有 800 C 的电荷量通过（练习册原题），电路通电了多少秒？',
        },
        options: [
          {
            en: '200 s (t = Q / I = 800 / 4)',
            zh: '200 s（由 t = Q / I = 800 / 4 求得）',
          },
          {
            en: '3200 s (800 × 4)',
            zh: '3200 s（误用 Q × I）',
          },
          {
            en: '0.005 s (4 / 800)',
            zh: '0.005 s（误用 I / Q）',
          },
        ],
        correctIndex: 0,
        explanation: {
          en: 'Rearrange Q = I × t to make time the subject: t = Q / I = 800 C ÷ 4 A = 200 s.',
          zh: '将 Q = I × t 变形求时间：t = Q / I = 800 ÷ 4 = 200 s。',
        },
      },
    },
  ],

  answerTemplates: [
    {
      id: 'template-balloon-wall',
      badge: {
        en: '3-Mark Model Answer · Slide 14 & Workbook Task 1.4',
        zh: '3 分满分答法 · 讲义 S14 & 练习册 Task 1.4',
      },
      question: {
        en: 'Explain why a negatively charged balloon sticks to a neutral wall.',
        zh: '为什么摩擦带负电的气球能粘在呈电中性的墙面上？',
      },
      steps: [
        {
          en: 'Rubbing transfers electrons from the jumper to the balloon, so the balloon carries an overall negative charge.',
          zh: '摩擦使电子从毛衣转移到气球表面，因此气球整体带负电。',
        },
        {
          en: 'When the negative balloon approaches the neutral wall, it repels electrons on the wall’s surface deeper into the wall, leaving behind an induced positive charge on the near surface.',
          zh: '当带负电的气球靠近中性墙面时，排斥墙面表层的电子向墙内退去，在靠近气球的表面留下感应正电荷（inducing a positive charge）。',
        },
        {
          en: 'Opposite charges attract: the electrostatic force of attraction between the negative balloon and the induced positive wall surface holds the balloon in place.',
          zh: '异种电荷相互吸引：带负电的气球与墙面感应正电荷之间的静电吸引力将气球牢牢吸住。',
        },
      ],
      markTip: {
        en: 'Must include all 3 keywords to score 3/3: (1) electrons repelled away from wall surface, (2) induced positive charge left behind, (3) opposite charges attract.',
        zh: '拿满 3 分必含三大得分词：① 排斥墙面表层电子退后；② 留下感应正电荷；③ 异种电荷相吸。',
      },
    },
    {
      id: 'template-electroscope-deflection',
      badge: {
        en: '3-Mark Model Answer · Slide 19 & Workbook Task 2.1',
        zh: '3 分满分答法 · 讲义 S19 & 练习册 Task 2.1',
      },
      question: {
        en: 'Explain why the gold leaf of an electroscope rises when a negatively charged rod is brought near the metal disc.',
        zh: '为什么将带负电棒靠近验电器金属盘时，金箔会向上张开？',
      },
      steps: [
        {
          en: 'Initially, positive and negative charges are evenly distributed across the neutral metal electroscope.',
          zh: '初始时，电中性的验电器金属部分上正负电荷均匀分布。',
        },
        {
          en: 'When the negatively charged rod approaches the metal disc, free electrons in the metal are repelled downwards along the stem into both the metal plate and the gold leaf.',
          zh: '带负电棒靠近金属盘时，金属中的自由电子受排斥沿金属杆向下移动至金属片和金箔。',
        },
        {
          en: 'Both the metal plate and the gold leaf now carry the same negative charge; like charges repel, forcing the light gold leaf to rise away from the plate.',
          zh: '金属片与金箔均带负电，同种电荷相互排斥，从而将轻薄金箔推开并向上张起。',
        },
      ],
      markTip: {
        en: 'Emphasise that electrons (not protons) move inside the metal conductor, and end with "like charges repel".',
        zh: '强调移动的是金属导体内的“电子”（绝非质子），并以“同种电荷相斥”收尾。',
      },
    },
  ],

  misconceptionCards: [
    {
      id: 'myth-protons-move',
      myth: {
        en: '“When glass becomes positively charged by rubbing, positive charges (protons) have moved onto the glass.”',
        zh: '“玻璃棒摩擦后带正电，是因为正电荷（质子）跑到了玻璃棒上。”',
      },
      verdict: {
        en: 'FALSE · Protons Never Move',
        zh: '错误 · 质子绝不移动',
      },
      truth: {
        en: 'Protons are tightly bound inside atomic nuclei and cannot transfer by rubbing. Glass becomes positively charged because it LOSES negatively charged electrons to the cloth.',
        zh: '质子被牢牢锁在原子核内，摩擦不可能转移质子。玻璃棒带正电是因为它“失去”了带负电的电子。',
      },
      examTip: {
        en: 'Writing "positive charge transferred" immediately loses the explanation mark in Cambridge 0625.',
        zh: '在剑桥 0625 阅卷标准中，只要写出“正电荷发生转移”会直接丢分。',
      },
    },
    {
      id: 'myth-insulators-no-electrons',
      myth: {
        en: '“Only metals contain electrons; insulators like plastic have no electrons at all.”',
        zh: '“只有金属才含有电子，塑料等绝缘体里根本没有电子。”',
      },
      verdict: {
        en: 'FALSE · Mobility, Not Existence',
        zh: '错误 · 区别在能否自由移动',
      },
      truth: {
        en: 'Every atom — metal or non-metal — contains electrons. Metals conduct because their outer electrons are delocalised (free to move); insulators hold their electrons tightly bound in orbitals.',
        zh: '任何原子都含有电子。金属导电是因为外层电子离域可自由移动；绝缘体也有电子，只是被紧紧束缚在轨道中。',
      },
      examTip: {
        en: 'Directly tested in Slide 54 True/False Plenary — always include the word "free" or "delocalised".',
        zh: '对应课堂 S54 判断题原题，作答时必须写出关键词“free / delocalised（自由/离域）”。',
      },
    },
    {
      id: 'myth-minutes-in-qit',
      myth: {
        en: '“To find charge Q for 22 A flowing for 30 minutes, just calculate Q = 22 × 30 = 660 C.”',
        zh: '“计算 22 A 电流通电 30 分钟的电荷量，直接算 Q = 22 × 30 = 660 C 就行。”',
      },
      verdict: {
        en: 'UNIT TRAP · Always Convert to Seconds',
        zh: '单位陷阱 · 时间必须化秒',
      },
      truth: {
        en: '1 ampere = 1 coulomb per SECOND. Convert 30 minutes = 30 × 60 = 1800 s first, giving Q = 22 × 1800 = 39 600 C (60× larger!).',
        zh: '1 安培 = 1 库仑/秒。必须先将 30 分钟化为 1800 秒，正确结果 Q = 22 × 1800 = 39 600 C（差了整整 60 倍！）。',
      },
      examTip: {
        en: 'Show the explicit conversion step (e.g. t = 30 × 60 = 1800 s) on paper to secure method marks.',
        zh: '解题过程务必单独写出一行换算（t = 30 × 60 = 1800 s），稳拿步骤分。',
      },
    },
    {
      id: 'myth-field-and-ammeter',
      myth: {
        en: '“Electric field lines show which way an electron moves, and an ammeter is connected in parallel.”',
        zh: '“电场线指向电子运动方向，且电流表要并联在电路中测量电流。”',
      },
      verdict: {
        en: 'DOUBLE FALSE · Positive Test Charge & Series Ammeter',
        zh: '双重错误 · 正试探电荷 & 串联电流表',
      },
      truth: {
        en: 'Electric field lines show the force direction on a POSITIVE charge (out of +, into −; electrons feel force the opposite way). Ammeters measure current and must always be connected in SERIES.',
        zh: '电场线方向定义为“正电荷受力方向”（正出负进，电子受力相反）；电流表测电流，必须串联在回路中（并联的是测电压的电压表）。',
      },
      examTip: {
        en: 'Tests both Slide 38 (field direction) and Slide 54 statement f (ammeter connection).',
        zh: '同时覆盖讲义 S38（电场方向约定）与 S54 第 f 题（电流表接法陷阱）。',
      },
    },
  ],

  sandboxLink: {
    url: 'https://sky.igcse.xyz/electricity/',
    badge: {
      en: 'Sky G8 Interactive Lab · sky.igcse.xyz',
      zh: 'Sky G8 配套实操沙盒 · sky.igcse.xyz',
    },
    title: {
      en: 'Practice L1–L6 in the Electricity Interactive Sandbox',
      zh: '前往电学互动沙盒实验室，亲手实操 L1–L6 全部实验',
    },
    desc: {
      en: 'Rub triboelectric rods, test balloon wall induction, trigger the gold-leaf electroscope, and drill Q = I × t calculations interactively.',
      zh: '在线动手体验摩擦起电序列、气球感应贴墙、金箔验电器与 I = Q/t 实时电荷流计算，巩固本周课堂内容。',
    },
    cta: {
      en: 'Launch Electricity Sandbox ↗',
      zh: '进入电学互动沙盒 ↗',
    },
  },
}
