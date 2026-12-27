// 新人教版五年级上册数学 · 7大单元配置、知识点宝典与 SVG 图形绘制工具
window.UNITS = [
  {
    id: 'u1',
    num: 1,
    name: '小数乘法',
    shortName: '小数乘法',
    icon: '✖️',
    color: '#4F46E5',
    bg: '#EEF2FF',
    weight: 18,
    desc: '积的小数位数、积的近似数、简便运算与分段计费',
    keyPoints: [
      '计算法则：先按整数乘法算出积，再看两个因数中一共有几位小数，就从积的右边起数出几位，点上小数点（位数不够前面补0）。',
      '大小规律（a > 0）：乘大于1的数，积比原数大；乘小于1的数，积比原数小；乘1，积等于原数。',
      '简便运算：乘法交换律、结合律（25×4=100, 125×8=1000）、分配律 a×c + b×c = (a+b)×c。',
      '分段计费：总费用 = 起步价 + 超出部分单价 × 超出数量（不足1km通常按1km算，用进一法）。'
    ],
    traps: [
      '积的末尾有0时，必须先点小数点，再划掉小数末尾的0！',
      '近似数末尾的0不能去掉！如 2.40 精确到百分位，不能写成 2.4。'
    ]
  },
  {
    id: 'u2',
    num: 2,
    name: '位置',
    shortName: '位置与数对',
    icon: '📍',
    color: '#0EA5E9',
    bg: '#E0F2FE',
    weight: 8,
    desc: '用数对 (列, 行) 确定位置、平移变化与图形顶点',
    keyPoints: [
      '数对写法：先写列，后写行，中间用逗号隔开，外面加小括号，即 (列, 行)。',
      '确定方向：竖排叫做“列”（从左往右数），横排叫做“行”（从前往后/从下往上数）。',
      '同行同列规律：数对第一个数相同 → 同一列；第二个数相同 → 同一行。',
      '平移规律：左右平移改变“列”（右加左减），上下平移改变“行”（上加下减）。'
    ],
    traps: [
      '最容易把“列”和“行”写反！牢记口诀：“先列后行，先横后竖”。',
      '向上平移是行加，向下平移是行减，别和左右搞混！'
    ]
  },
  {
    id: 'u3',
    num: 3,
    name: '小数除法',
    shortName: '小数除法',
    icon: '➗',
    color: '#10B981',
    bg: '#D1FAE5',
    weight: 18,
    desc: '商不变转化、循环小数、进一法与去尾法解决问题',
    keyPoints: [
      '除数是小数的除法：利用商不变性质，把除数转化成整数，被除数小数点向右移动相同位数（位数不够补0）。',
      '大小规律（a > 0）：除以小于1的数（0除外），商反而比原数大；除以大于1的数，商比原数小。',
      '循环小数：一个数的小数部分从某一位起，一个数字或几个数字依次不断重复出现。重复部分叫循环节。',
      '进一法 vs 去尾法：装油、坐船、租车、装袋 → 进一法；做衣服、买东西、剪绳子、包装礼盒 → 去尾法。'
    ],
    traps: [
      '计算商的近似数时，要比需要保留的小数位数多除出一位，再四舍五入。',
      '余数的小数点要与“原来”被除数的小数点对齐，不是移动后的！'
    ]
  },
  {
    id: 'u4',
    num: 4,
    name: '可能性',
    shortName: '可能性',
    icon: '🎲',
    color: '#F59E0B',
    bg: '#FEF3C7',
    weight: 8,
    desc: '一定/可能/不可能判断、摸球与转盘可能性大小',
    keyPoints: [
      '确定事件用“一定”或“不可能”描述；不确定事件用“可能”描述。',
      '可能性大小与数量有关：在总数中，数量越多，摸到的可能性越大；数量越少，可能性越小。',
      '游戏公平性：双方获胜的可能性相等时，游戏规则才公平。'
    ],
    traps: [
      '“可能性很小”不等于“不可能”！只要袋子里有这种颜色的球，哪怕只有1个，也“可能”摸到。',
      '每次摸球后“放回摇匀”，下一次摸球的结果不受前一次影响。'
    ]
  },
  {
    id: 'u5',
    num: 5,
    name: '简易方程',
    shortName: '简易方程',
    icon: '🧩',
    color: '#8B5CF6',
    bg: '#EDE9FE',
    weight: 22,
    desc: '用字母表示数、等式性质、解方程与列方程解应用题',
    keyPoints: [
      '省略乘号：数字写在字母前面（如 a×4 = 4a）；1×a = a；a×a = a²（读作a的平方）。',
      '方程的意义：含有未知数的等式叫做方程（两个条件缺一不可：有未知数 + 是等式）。',
      '等式性质：两边同时加/减同一个数，或同时乘/除以同一个不为0的数，等式仍成立。',
      '列方程步骤：①设未知数 x ②找等量关系 ③列方程 ④解方程（不写单位） ⑤检验并作答。'
    ],
    traps: [
      'a² 表示 a×a，而 2a 表示 a+a（即 2×a），两者完全不同！（只有 a=0 或 2 时相等）',
      '解方程结果 x=5 后面不能带单位名称！'
    ]
  },
  {
    id: 'u6',
    num: 6,
    name: '多边形的面积',
    shortName: '多边形面积',
    icon: '📐',
    color: '#EC4899',
    bg: '#FCE7F3',
    weight: 18,
    desc: '平行四边形、三角形、梯形面积计算及逆向求底/高',
    keyPoints: [
      '平行四边形：S = a × h（底和高必须互相垂直、一一对应）。',
      '三角形：S = a × h ÷ 2；反求高 h = 2S ÷ a，反求底 a = 2S ÷ h。',
      '梯形：S = (a + b) × h ÷ 2；反求高 h = 2S ÷ (a + b)。',
      '等底等高：平行四边形面积是三角形面积的 2 倍；长方形拉成平行四边形，周长不变，面积变小。'
    ],
    traps: [
      '算三角形和梯形面积时，最常忘记“÷ 2”！反求底或高时，最常忘记先把面积“× 2”！',
      '平行四边形面积要用“对应的底 × 对应的高”，不能随便拿两条边相乘。'
    ]
  },
  {
    id: 'u7',
    num: 7,
    name: '数学广角——植树问题',
    shortName: '植树问题',
    icon: '🌲',
    color: '#14B8A6',
    bg: '#CCFBF1',
    weight: 8,
    desc: '两端栽/不栽、封闭图形植树、锯木头与爬楼梯变式',
    keyPoints: [
      '总间隔数 = 总长 ÷ 间隔长。',
      '① 两端都栽：棵数 = 间隔数 + 1。',
      '② 两端都不栽：棵数 = 间隔数 - 1（如锯木头：次数 = 段数 - 1）。',
      '③ 只栽一端 / 封闭图形（圆形、正方形周围）：棵数 = 间隔数。'
    ],
    traps: [
      '看清题目是“一侧”还是“两侧（两旁）”！如果道路两旁都栽，算完一侧一定要 × 2！',
      '爬楼梯从 1 楼到 n 楼，实际爬了 (n - 1) 层楼梯！'
    ]
  }
];

// SVG 图形辅助生成器（用于题目直观配图）
window.MathSVG = {
  // 1. 位置与数对坐标网格
  grid(points = [], cols = 6, rows = 5) {
    const pad = 28;
    const cell = 32;
    const w = pad * 2 + cols * cell;
    const h = pad * 2 + rows * cell;
    let lines = '';
    for (let c = 0; c <= cols; c++) {
      const x = pad + c * cell;
      lines += `<line x1="${x}" y1="${pad}" x2="${x}" y2="${pad + rows * cell}" stroke="#CBD5E1" stroke-width="1"/>`;
      if (c >= 1) {
        lines += `<text x="${x}" y="${pad + rows * cell + 16}" text-anchor="middle" font-size="11" fill="#64748B">${c}</text>`;
      }
    }
    for (let r = 0; r <= rows; r++) {
      const y = pad + (rows - r) * cell;
      lines += `<line x1="${pad}" y1="${y}" x2="${pad + cols * cell}" y2="${y}" stroke="#CBD5E1" stroke-width="1"/>`;
      if (r >= 1) {
        lines += `<text x="${pad - 12}" y="${y + 4}" text-anchor="middle" font-size="11" fill="#64748B">${r}</text>`;
      }
    }
    lines += `<text x="${pad + cols * cell + 12}" y="${pad + rows * cell + 4}" font-size="11" fill="#475569" font-weight="700">列</text>`;
    lines += `<text x="${pad - 4}" y="${pad - 10}" font-size="11" fill="#475569" font-weight="700">行</text>`;

    let pts = '';
    points.forEach(p => {
      const cx = pad + p.col * cell;
      const cy = pad + (rows - p.row) * cell;
      const color = p.color || '#4F46E5';
      pts += `<circle cx="${cx}" cy="${cy}" r="6" fill="${color}" stroke="#fff" stroke-width="2"/>`;
      pts += `<text x="${cx + 9}" y="${cy - 6}" font-size="12" font-weight="700" fill="${color}">${p.label}</text>`;
    });

    return `<svg viewBox="0 0 ${w + 10} ${h}" class="q-svg" role="img" aria-label="数对坐标图">
      <rect x="0" y="0" width="${w + 10}" height="${h}" rx="12" fill="#F8FAFC"/>
      ${lines}${pts}
    </svg>`;
  },

  // 2. 摸球盒子示意图
  ballBox(balls) {
    // balls: [{color:'#EF4444', name:'红', count:5}, ...]
    const items = [];
    balls.forEach(b => {
      for (let i = 0; i < b.count; i++) items.push(b);
    });
    const cols = Math.min(items.length, 6);
    const rows = Math.ceil(items.length / 6);
    const w = 260;
    const h = Math.max(96, 44 + rows * 30);
    let circles = '';
    items.forEach((b, idx) => {
      const r = Math.floor(idx / 6);
      const c = idx % 6;
      const cx = 42 + c * 35;
      const cy = 36 + r * 30;
      circles += `<circle cx="${cx}" cy="${cy}" r="11" fill="${b.color}" stroke="#fff" stroke-width="2"/>`;
      circles += `<text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${b.name}</text>`;
    });
    return `<svg viewBox="0 0 ${w} ${h}" class="q-svg" role="img" aria-label="摸球箱示意图">
      <rect x="14" y="10" width="${w - 28}" height="${h - 20}" rx="14" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="6 4"/>
      ${circles}
    </svg>`;
  },

  // 3. 平行四边形
  parallelogram(baseLabel, heightLabel, slantLabel = '') {
    return `<svg viewBox="0 0 280 140" class="q-svg" role="img" aria-label="平行四边形">
      <rect width="280" height="140" rx="12" fill="#FDF2F8"/>
      <polygon points="75,30 235,30 195,110 35,110" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/>
      <line x1="75" y1="30" x2="75" y2="110" stroke="#9D174D" stroke-width="2" stroke-dasharray="5 4"/>
      <polyline points="75,100 85,100 85,110" fill="none" stroke="#9D174D" stroke-width="1.8"/>
      <text x="118" y="128" text-anchor="middle" font-size="13" font-weight="700" fill="#831843">底 = ${baseLabel}</text>
      <text x="82" y="74" font-size="13" font-weight="700" fill="#9D174D">高 = ${heightLabel}</text>
      ${slantLabel ? `<text x="218" y="75" font-size="12" font-weight="600" fill="#64748B">斜边 ${slantLabel}</text>` : ''}
    </svg>`;
  },

  // 4. 三角形
  triangle(baseLabel, heightLabel) {
    return `<svg viewBox="0 0 280 140" class="q-svg" role="img" aria-label="三角形">
      <rect width="280" height="140" rx="12" fill="#FDF2F8"/>
      <polygon points="120,24 235,110 45,110" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/>
      <line x1="120" y1="24" x2="120" y2="110" stroke="#9D174D" stroke-width="2" stroke-dasharray="5 4"/>
      <polyline points="120,100 130,100 130,110" fill="none" stroke="#9D174D" stroke-width="1.8"/>
      <text x="140" y="129" text-anchor="middle" font-size="13" font-weight="700" fill="#831843">底 = ${baseLabel}</text>
      <text x="128" y="78" font-size="13" font-weight="700" fill="#9D174D">高 = ${heightLabel}</text>
    </svg>`;
  },

  // 5. 梯形
  trapezoid(topLabel, bottomLabel, heightLabel) {
    return `<svg viewBox="0 0 280 148" class="q-svg" role="img" aria-label="梯形">
      <rect width="280" height="148" rx="12" fill="#FDF2F8"/>
      <polygon points="88,34 192,34 235,112 45,112" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/>
      <line x1="88" y1="34" x2="88" y2="112" stroke="#9D174D" stroke-width="2" stroke-dasharray="5 4"/>
      <polyline points="88,102 98,102 98,112" fill="none" stroke="#9D174D" stroke-width="1.8"/>
      <text x="140" y="25" text-anchor="middle" font-size="13" font-weight="700" fill="#831843">上底 = ${topLabel}</text>
      <text x="140" y="132" text-anchor="middle" font-size="13" font-weight="700" fill="#831843">下底 = ${bottomLabel}</text>
      <text x="96" y="78" font-size="13" font-weight="700" fill="#9D174D">高 = ${heightLabel}</text>
    </svg>`;
  },

  // 6. 植树问题示意图
  trees(mode = 'both', totalLabel = '总长', gapLabel = '间距') {
    const startX = 36;
    const endX = 244;
    const y = 78;
    const segs = 4;
    const step = (endX - startX) / segs;
    let trees = '';
    for (let i = 0; i <= segs; i++) {
      if (mode === 'none' && (i === 0 || i === segs)) continue;
      if (mode === 'one' && i === segs) continue;
      const x = startX + i * step;
      trees += `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 16}" stroke="#92400E" stroke-width="3"/>`;
      trees += `<circle cx="${x}" cy="${y - 24}" r="11" fill="#10B981" stroke="#047857" stroke-width="1.5"/>`;
    }
    const modeText = mode === 'both' ? '两端都栽' : mode === 'none' ? '两端都不栽' : '只栽一端';
    return `<svg viewBox="0 0 280 116" class="q-svg" role="img" aria-label="植树示意图">
      <rect width="280" height="116" rx="12" fill="#F0FDFA"/>
      <line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/>
      ${trees}
      <text x="140" y="102" text-anchor="middle" font-size="12" font-weight="700" fill="#115E59">${modeText} · ${totalLabel} · ${gapLabel}</text>
    </svg>`;
  }
};
