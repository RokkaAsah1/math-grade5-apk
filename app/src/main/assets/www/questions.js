// 新人教版五年级上册数学 · 期末冲刺动态题库引擎
(function () {
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // 消除浮点精度误差并格式化小数
  function fmt(num, maxDecimals = 4) {
    const rounded = Number(num.toFixed(maxDecimals));
    return String(rounded);
  }

  function fmtFixed(num, digits) {
    const factor = Math.pow(10, digits);
    const rounded = Math.round((num + 1e-12) * factor) / factor;
    return rounded.toFixed(digits);
  }

  function makeChoices(correctStr, distractors) {
    const set = new Set([String(correctStr)]);
    const pool = [];
    for (const d of distractors) {
      const s = String(d);
      if (!set.has(s)) {
        set.add(s);
        pool.push(s);
      }
      if (pool.length === 3) break;
    }
    // 兜底补齐 4 个选项
    let guard = 1;
    while (pool.length < 3) {
      const n = parseFloat(correctStr);
      const fallback = !isNaN(n) ? fmt(n + guard) : `${correctStr}(干扰${guard})`;
      if (!set.has(fallback)) {
        set.add(fallback);
        pool.push(fallback);
      }
      guard++;
    }
    const all = shuffle([String(correctStr), ...pool]);
    return {
      options: all,
      answerIndex: all.indexOf(String(correctStr)),
      answerText: String(correctStr)
    };
  }

  // ==========================================
  // 第一单元：小数乘法
  // ==========================================
  const u1Generators = [
    // 1. 小数乘小数计算
    function u1_mul() {
      const aInt = pick([12, 14, 15, 16, 18, 24, 25, 32, 35, 45]);
      const bInt = pick([3, 4, 6, 7, 8, 12, 15]);
      const a = aInt / 10;
      const b = bInt / 10;
      const ans = (aInt * bInt) / 100;
      const ansStr = fmt(ans);
      const mc = makeChoices(ansStr, [
        fmt(ans * 10),
        fmt(ans / 10),
        fmt(ans + 0.1),
        fmt(ans + 1)
      ]);
      return {
        unitId: 'u1',
        tag: '小数乘小数',
        type: 'choice',
        prompt: `计算：${fmt(a)} × ${fmt(b)} = （　　）`,
        ...mc,
        explanation: `先按整数计算：${aInt} × ${bInt} = ${aInt * bInt}。两个因数一共有 1 + 1 = 2 位小数，从右边起数出两位点上小数点，化简末尾的 0 得 ${ansStr}。`
      };
    },
    // 2. 积的近似数
    function u1_approx() {
      const pairs = [
        { a: 1.34, b: 2.5, d: 1 },
        { a: 2.16, b: 0.4, d: 1 },
        { a: 0.86, b: 1.4, d: 2 },
        { a: 3.14, b: 0.7, d: 2 },
        { a: 1.28, b: 0.6, d: 1 },
        { a: 2.45, b: 1.3, d: 1 }
      ];
      const p = pick(pairs);
      const exact = Number((p.a * p.b).toFixed(4));
      const ansStr = fmtFixed(exact, p.d);
      const digitName = p.d === 1 ? '一位' : '两位';
      const step = p.d === 1 ? 0.1 : 0.01;
      const mc = makeChoices(ansStr, [
        fmtFixed(exact + step, p.d),
        fmtFixed(Math.max(0.1, exact - step), p.d),
        fmt(exact)
      ]);
      return {
        unitId: 'u1',
        tag: '积的近似数',
        type: 'choice',
        prompt: `${p.a} × ${p.b} 的积保留${digitName}小数约是（　　）。`,
        ...mc,
        explanation: `先算出精确积：${p.a} × ${p.b} = ${exact}。保留${digitName}小数要看第 ${p.d + 1} 位小数，用“四舍五入”法求近似数，结果为 ${ansStr}。`
      };
    },
    // 3. 简便运算（乘法运算律）
    function u1_smart() {
      const mode = randInt(1, 3);
      if (mode === 1) {
        const mid = pick([1.7, 2.3, 3.6, 4.9, 5.8, 7.2]);
        const ansStr = fmt(mid);
        const mc = makeChoices(ansStr, [fmt(mid * 10), fmt(mid * 0.1), fmt(mid + 1)]);
        return {
          unitId: 'u1',
          tag: '简便运算',
          isTrap: true,
          prompt: `用简便方法计算：0.25 × ${mid} × 4 = （　　）`,
          ...mc,
          explanation: `利用乘法交换律和结合律：0.25 × 4 = 1，所以原式 = (0.25 × 4) × ${mid} = 1 × ${mid} = ${ansStr}。`
        };
      } else if (mode === 2) {
        const a = pick([2.4, 3.6, 4.5, 6.8, 7.5]);
        const ans = a * 100;
        const ansStr = fmt(ans);
        const mc = makeChoices(ansStr, [fmt(a * 99), fmt(a * 10), fmt(a * 101)]);
        return {
          unitId: 'u1',
          tag: '乘法分配律',
          isTrap: true,
          prompt: `简便计算：${a} × 99 + ${a} = （　　）`,
          ...mc,
          explanation: `把单独的 ${a} 看作 ${a} × 1，应用乘法分配律：${a} × (99 + 1) = ${a} × 100 = ${ansStr}。`
        };
      } else {
        const a = pick([1.5, 2.5, 3.2, 4.8]);
        const b = pick([2.8, 3.7, 4.6, 6.4]);
        const c = Number((10 - b).toFixed(1));
        const ansStr = fmt(a * 10);
        const mc = makeChoices(ansStr, [fmt(a), fmt(a * 100), fmt(a * 9)]);
        return {
          unitId: 'u1',
          tag: '乘法分配律',
          prompt: `简便计算：${a} × ${b} + ${a} × ${c} = （　　）`,
          ...mc,
          explanation: `提取相同因数 ${a}：${a} × (${b} + ${c}) = ${a} × 10 = ${ansStr}。`
        };
      }
    },
    // 4. 积与因数大小比较
    function u1_compare() {
      const a = pick([2.8, 4.5, 6.3, 8.7]);
      const smaller = pick([0.85, 0.92, 0.78, 0.99]);
      const bigger = pick([1.05, 1.2, 1.35]);
      const askBig = Math.random() > 0.5;
      if (askBig) {
        const ansStr = `${a} × ${bigger}`;
        const mc = makeChoices(ansStr, [`${a} × ${smaller}`, `${a} × 1`, `${a} × 0.5`]);
        return {
          unitId: 'u1',
          tag: '积的变化规律',
          isTrap: true,
          prompt: `不计算，下面算式中得数比 ${a} 大的是（　　）。`,
          ...mc,
          explanation: `一个数（0除外）乘大于 1 的数，积比原来的数大；乘小于 1 的数，积比原来的数小。因为 ${bigger} > 1，所以 ${ansStr} > ${a}。`
        };
      } else {
        const ansStr = `${a} × ${smaller}`;
        const mc = makeChoices(ansStr, [`${a} × ${bigger}`, `${a} × 1`, `${a} × 2.1`]);
        return {
          unitId: 'u1',
          tag: '积的变化规律',
          isTrap: true,
          prompt: `不计算，下面算式中得数比 ${a} 小的是（　　）。`,
          ...mc,
          explanation: `一个数（0除外）乘小于 1 的数，积比原来的数小。因为 ${smaller} < 1，所以 ${ansStr} < ${a}。`
        };
      }
    },
    // 5. 分段计费（出租车）
    function u1_taxi() {
      const baseKm = 3;
      const baseFee = pick([8, 9, 10]);
      const unitFee = pick([1.5, 2, 2.5]);
      const extraInt = randInt(3, 6);
      const actualKm = Number((baseKm + extraInt - 0.3).toFixed(1)); // 如 6.7km -> 按 7km 算
      const billedKm = Math.ceil(actualKm);
      const extraKm = billedKm - baseKm;
      const total = baseFee + extraKm * unitFee;
      const ansStr = `${fmt(total)} 元`;
      const mc = makeChoices(ansStr, [
        `${fmt(baseFee + (extraKm - 1) * unitFee)} 元`,
        `${fmt(billedKm * unitFee)} 元`,
        `${fmt(baseFee + billedKm * unitFee)} 元`
      ]);
      return {
        unitId: 'u1',
        tag: '分段计费',
        isTrap: true,
        prompt: `某市出租车收费标准：${baseKm} km 以内 ${baseFee} 元；超过 ${baseKm} km，每千米 ${unitFee} 元（不足 1 km 按 1 km 计算）。小明乘车行驶了 ${actualKm} km，应付车费（　　）。`,
        ...mc,
        explanation: `① 不足 1 km 按 1 km 计算，${actualKm} km 按 ${billedKm} km 收费；② 超出起步里程：${billedKm} - ${baseKm} = ${extraKm} (km)；③ 总车费：${baseFee} + ${extraKm} × ${unitFee} = ${fmt(total)}（元）。`
      };
    }
  ];

  // ==========================================
  // 第二单元：位置
  // ==========================================
  const u2Generators = [
    // 1. 看图读数对
    function u2_readGrid() {
      const col = randInt(1, 5);
      const row = randInt(1, 4);
      const col2 = col === 5 ? 2 : col + 1;
      const row2 = row === 4 ? 1 : row + 1;
      const ansStr = `(${col}, ${row})`;
      const mc = makeChoices(ansStr, [
        `(${row}, ${col})`,
        `(${col2}, ${row2})`,
        `(${col}, ${row2})`
      ]);
      return {
        unitId: 'u2',
        tag: '用数对表示位置',
        visual: window.MathSVG.grid([
          { col, row, label: 'A', color: '#4F46E5' },
          { col: col2, row: row2, label: 'B', color: '#94A3B8' }
        ]),
        prompt: `观察右图，点 A 所在的位置用数对表示是（　　）。`,
        ...mc,
        explanation: `用数对表示位置时遵循“先列后行”原则。点 A 在第 ${col} 列、第 ${row} 行，因此写作 (${col}, ${row})。注意不要把行和列写反！`
      };
    },
    // 2. 平移后的数对
    function u2_shift() {
      const c = randInt(2, 5);
      const r = randInt(2, 5);
      const dir = pick([
        { text: '向右平移 2 格', nc: c + 2, nr: r, explain: '向右平移改变“列”，列数加 2，行数不变' },
        { text: '向左平移 1 格', nc: c - 1, nr: r, explain: '向左平移改变“列”，列数减 1，行数不变' },
        { text: '向上平移 2 格', nc: c, nr: r + 2, explain: '向上平移改变“行”，行数加 2，列数不变' },
        { text: '向下平移 1 格', nc: c, nr: r - 1, explain: '向下平移改变“行”，行数减 1，列数不变' }
      ]);
      const ansStr = `(${dir.nc}, ${dir.nr})`;
      const mc = makeChoices(ansStr, [
        `(${dir.nr}, ${dir.nc})`,
        `(${c + 1}, ${r + 1})`,
        `(${c + 2}, ${r + 2})`
      ]);
      return {
        unitId: 'u2',
        tag: '平移与数对变化',
        isTrap: true,
        prompt: `点 P 的位置是 (${c}, ${r})，将它${dir.text}后，新位置用数对表示是（　　）。`,
        ...mc,
        explanation: `${dir.explain}。所以新位置是 (${dir.nc}, ${dir.nr})。`
      };
    },
    // 3. 同一列/同一行
    function u2_sameLine() {
      const c = randInt(2, 6);
      const r = randInt(2, 6);
      const askCol = Math.random() > 0.5;
      if (askCol) {
        const nr = r === 6 ? 2 : r + 1;
        const ansStr = `(${c}, ${nr})`;
        const mc = makeChoices(ansStr, [`(${c + 1}, ${r})`, `(${r}, ${c})`, `(${c - 1}, ${nr})`]);
        return {
          unitId: 'u2',
          tag: '同行同列规律',
          prompt: `在教室座位图中，小刚的位置是 (${c}, ${r})，下列数对中与小刚在“同一列”的是（　　）。`,
          ...mc,
          explanation: `数对 (列, 行) 中，第一个数相同表示在同一列。(${c}, ${r}) 与 (${c}, ${nr}) 的第一个数都是 ${c}，所以它们在同一列。`
        };
      } else {
        const nc = c === 6 ? 2 : c + 1;
        const ansStr = `(${nc}, ${r})`;
        const mc = makeChoices(ansStr, [`(${c}, ${r + 1})`, `(${r}, ${c})`, `(${nc}, ${r - 1})`]);
        return {
          unitId: 'u2',
          tag: '同行同列规律',
          prompt: `在教室座位图中，小红的位置是 (${c}, ${r})，下列数对中与小红在“同一行”的是（　　）。`,
          ...mc,
          explanation: `数对 (列, 行) 中，第二个数相同表示在同一行。(${c}, ${r}) 与 (${nc}, ${r}) 的第二个数都是 ${r}，所以它们在同一行。`
        };
      }
    },
    // 4. 长方形第四个顶点
    function u2_rectVertex() {
      const x1 = randInt(1, 2);
      const y1 = randInt(1, 2);
      const w = randInt(2, 3);
      const h = randInt(2, 3);
      const x2 = x1 + w;
      const y2 = y1 + h;
      const ansStr = `(${x2}, ${y2})`;
      const mc = makeChoices(ansStr, [
        `(${y2}, ${x2})`,
        `(${x2 + 1}, ${y2})`,
        `(${x2}, ${y1 + 1})`
      ]);
      return {
        unitId: 'u2',
        tag: '图形顶点与数对',
        visual: window.MathSVG.grid([
          { col: x1, row: y1, label: 'A', color: '#0EA5E9' },
          { col: x2, row: y1, label: 'B', color: '#0EA5E9' },
          { col: x1, row: y2, label: 'D', color: '#0EA5E9' }
        ], 6, 5),
        prompt: `长方形 ABCD 的三个顶点分别是 A(${x1}, ${y1})、B(${x2}, ${y1})、D(${x1}, ${y2})，则顶点 C 的位置是（　　）。`,
        ...mc,
        explanation: `顶点 C 与 B(${x2}, ${y1}) 在同一列，所以列数是 ${x2}；顶点 C 与 D(${x1}, ${y2}) 在同一行，所以行数是 ${y2}。因此 C 的数对是 (${x2}, ${y2})。`
      };
    }
  ];

  // ==========================================
  // 第三单元：小数除法
  // ==========================================
  const u3Generators = [
    // 1. 一个数除以小数
    function u3_div() {
      const items = [
        { a: 7.2, b: 0.9, ans: 8 },
        { a: 4.8, b: 0.16, ans: 30 },
        { a: 6.3, b: 0.21, ans: 30 },
        { a: 1.44, b: 1.2, ans: 1.2 },
        { a: 3.6, b: 0.12, ans: 30 },
        { a: 0.84, b: 0.4, ans: 2.1 },
        { a: 5.4, b: 0.18, ans: 30 },
        { a: 2.56, b: 0.8, ans: 3.2 }
      ];
      const it = pick(items);
      const ansStr = fmt(it.ans);
      const mc = makeChoices(ansStr, [
        fmt(it.ans / 10),
        fmt(it.ans * 10),
        fmt(it.ans + 1)
      ]);
      return {
        unitId: 'u3',
        tag: '一个数除以小数',
        type: 'choice',
        prompt: `计算：${it.a} ÷ ${it.b} = （　　）`,
        ...mc,
        explanation: `根据商不变的性质，把除数 ${it.b} 和被除数 ${it.a} 的小数点同时向右移动相同位数，把除数变成整数再除，结果是 ${ansStr}。`
      };
    },
    // 2. 商与被除数大小规律
    function u3_compare() {
      const a = pick([3.6, 5.2, 7.8, 9.4]);
      const small = pick([0.4, 0.75, 0.8, 0.95]);
      const big = pick([1.2, 1.5, 2.4]);
      const ansStr = `${a} ÷ ${small}`;
      const mc = makeChoices(ansStr, [`${a} ÷ ${big}`, `${a} ÷ 1`, `${a} × ${small}`]);
      return {
        unitId: 'u3',
        tag: '商的变化规律',
        isTrap: true,
        prompt: `不计算，下面算式中得数大于 ${a} 的是（　　）。`,
        ...mc,
        explanation: `一个数（0除外）除以小于 1 的数（0除外），商反而比原来的数大！因为 ${small} < 1，所以 ${a} ÷ ${small} > ${a}。`
      };
    },
    // 3. 循环小数
    function u3_repeating() {
      const cases = [
        { expr: '10 ÷ 3', full: '3.333…', cycle: '3', approx2: '3.33' },
        { expr: '5 ÷ 6', full: '0.8333…', cycle: '3', approx2: '0.83' },
        { expr: '7 ÷ 11', full: '0.6363…', cycle: '63', approx2: '0.64' },
        { expr: '4 ÷ 9', full: '0.444…', cycle: '4', approx2: '0.44' }
      ];
      const c = pick(cases);
      if (Math.random() > 0.5) {
        const mc = makeChoices(c.cycle, ['0', '33', '83', '6'].filter(x => x !== c.cycle));
        return {
          unitId: 'u3',
          tag: '循环小数',
          prompt: `算式 ${c.expr} = ${c.full}，这个循环小数的循环节是（　　）。`,
          ...mc,
          explanation: `循环节是指小数部分依次不断重复出现的最短数字组。在 ${c.full} 中，不断重复出现的是“${c.cycle}”，所以循环节是 ${c.cycle}。`
        };
      } else {
        const n = parseFloat(c.approx2);
        const mc = makeChoices(c.approx2, [
          fmtFixed(n + 0.01, 2),
          fmtFixed(n - 0.01, 2),
          fmtFixed(n, 1)
        ]);
        return {
          unitId: 'u3',
          tag: '商的近似数',
          prompt: `算式 ${c.expr} = ${c.full}，把商保留两位小数约是（　　）。`,
          ...mc,
          explanation: `保留两位小数要看小数点后第三位，对 ${c.full} 四舍五入，结果约是 ${c.approx2}。`
        };
      }
    },
    // 4. 进一法解决问题
    function u3_ceil() {
      const cap = pick([4, 4.5, 5, 2.5]);
      const q = randInt(5, 8);
      const rem = pick([0.5, 1, 1.5]);
      const total = Number((cap * q + rem).toFixed(1));
      const ans = q + 1;
      const ansStr = `${ans} 个`;
      const mc = makeChoices(ansStr, [`${q} 个`, `${ans + 1} 个`, `${q - 1} 个`]);
      return {
        unitId: 'u3',
        tag: '进一法解决问题',
        isTrap: true,
        prompt: `妈妈要把 ${total} kg 香油分装在玻璃瓶里，每个瓶子最多可盛 ${cap} kg，至少需要准备（　　）玻璃瓶。`,
        ...mc,
        explanation: `${total} ÷ ${cap} = ${fmt(total / cap, 2)}（个）。装满 ${q} 个瓶子后，还剩 ${rem} kg 香油，剩下的油也需要 1 个瓶子来装，因此用“进一法”：${q} + 1 = ${ans}（个）。`
      };
    },
    // 5. 去尾法解决问题
    function u3_floor() {
      const need = pick([1.5, 1.8, 2.2, 2.4]);
      const q = randInt(8, 12);
      const rem = Number((need - 0.3).toFixed(1));
      const total = Number((need * q + rem).toFixed(1));
      const ansStr = `${q} 套`;
      const mc = makeChoices(ansStr, [`${q + 1} 套`, `${q - 1} 套`, `${q + 2} 套`]);
      return {
        unitId: 'u3',
        tag: '去尾法解决问题',
        isTrap: true,
        prompt: `做一套校服需要用布 ${need} 米，服装厂现有 ${total} 米布，最多可以做（　　）这样的校服。`,
        ...mc,
        explanation: `${total} ÷ ${need} ≈ ${fmt(total / need, 2)}（套）。做完 ${q} 套后剩下的 ${rem} 米布不够做 1 套，必须舍去尾数，用“去尾法”得最多做 ${q} 套。`
      };
    }
  ];

  // ==========================================
  // 第四单元：可能性
  // ==========================================
  const u4Generators = [
    // 1. 摸球箱可能性大小（配 SVG）
    function u4_ballBox() {
      const r = randInt(5, 8);
      const y = randInt(2, 4);
      const b = 1;
      const askMax = Math.random() > 0.5;
      const balls = [
        { color: '#EF4444', name: '红', count: r },
        { color: '#F59E0B', name: '黄', count: y },
        { color: '#3B82F6', name: '蓝', count: b }
      ];
      if (askMax) {
        const mc = makeChoices('红球', ['黄球', '蓝球', '一样大']);
        return {
          unitId: 'u4',
          tag: '可能性大小',
          visual: window.MathSVG.ballBox(balls),
          prompt: `盒子里有 ${r} 个红球、${y} 个黄球和 ${b} 个蓝球（大小质地完全相同）。闭眼任意摸出一个球，摸到（　　）的可能性最大。`,
          ...mc,
          explanation: `数量越多，摸到的可能性越大。因为红球数量最多（${r} > ${y} > ${b}），所以摸到红球的可能性最大。`
        };
      } else {
        const mc = makeChoices('蓝球', ['红球', '黄球', '不可能摸到蓝球']);
        return {
          unitId: 'u4',
          tag: '可能性大小',
          isTrap: true,
          visual: window.MathSVG.ballBox(balls),
          prompt: `盒子里有 ${r} 个红球、${y} 个黄球和 ${b} 个蓝球。任意摸出一个球，摸到（　　）的可能性最小。`,
          ...mc,
          explanation: `蓝球只有 ${b} 个，数量最少，所以摸到蓝球的可能性最小（注意：不是“不可能”，只要盒子里有就可能摸到）。`
        };
      }
    },
    // 2. 确定与不确定事件
    function u4_certainty() {
      const items = [
        { stmt: '太阳从西边升起', ans: '不可能', why: '太阳每天一定从东边升起，从西边升起是不可能事件。' },
        { stmt: '明天将会下雨', ans: '可能', why: '明天是否下雨是不确定的，属于可能事件。' },
        { stmt: '袋子里全是白球，任意摸一个摸出白球', ans: '一定', why: '袋子里只有白球，没有其他颜色，所以一定摸出白球。' },
        { stmt: '三天后是星期八', ans: '不可能', why: '一周只有星期一到星期日，没有星期八，是不可能事件。' },
        { stmt: '抛一枚均匀硬币，正面朝上', ans: '可能', why: '硬币有正反两面，抛一次正面朝上或反面朝上都有可能。' }
      ];
      const it = pick(items);
      const mc = makeChoices(it.ans, ['一定', '可能', '不可能', '无法判断'].filter(x => x !== it.ans));
      return {
        unitId: 'u4',
        tag: '事件的确定性',
        prompt: `判断事件：“${it.stmt}”属于（　　）发生的事件。`,
        ...mc,
        explanation: it.why
      };
    },
    // 3. 游戏公平性
    function u4_fair() {
      const q = pick([
        {
          prompt: '小丽和小华掷一枚正方体骰子（6个面分别标有 1~6）决定谁先走，下面哪个规则是公平的？',
          ans: '点数为奇数小丽先走，点数为偶数小华先走',
          wrongs: [
            '点数大于 4 小丽先走，小于 4 小华先走',
            '点数是 1 或 2 小丽先走，其余小华先走',
            '点数是质数小丽先走，其余小华先走'
          ],
          exp: '1~6 中奇数有 1、3、5（3个），偶数有 2、4、6（3个），双方获胜的可能性相等，所以规则公平。'
        },
        {
          prompt: '盒子里有 9 个红球和 1 个白球，每次摸一个再放回。小明前 5 次都摸到了红球，第 6 次摸球时（　　）。',
          ans: '可能摸到红球，也可能摸到白球',
          wrongs: [
            '一定摸到白球',
            '一定摸到红球',
            '不可能摸到白球'
          ],
          exp: '每次摸球后放回摇匀，盒子中始终同时有红球和白球，因此第 6 次仍然可能摸到红球，也可能摸到白球。'
        }
      ]);
      const mc = makeChoices(q.ans, q.wrongs);
      return {
        unitId: 'u4',
        tag: '可能性辨析',
        isTrap: true,
        prompt: q.prompt,
        ...mc,
        explanation: q.exp
      };
    }
  ];

  // ==========================================
  // 第五单元：简易方程
  // ==========================================
  const u5Generators = [
    // 1. a² 与 2a 经典易错辨析
    function u5_squareTrap() {
      const a = pick([3, 4, 5, 6, 7]);
      const sq = a * a;
      const dbl = 2 * a;
      const mc = makeChoices(`${sq} 和 ${dbl}`, [
        `${dbl} 和 ${sq}`,
        `${sq} 和 ${sq}`,
        `${dbl} 和 ${dbl}`
      ]);
      return {
        unitId: 'u5',
        tag: 'a² 与 2a 辨析',
        isTrap: true,
        prompt: `当 a = ${a} 时，a² 和 2a 的值分别是（　　）。`,
        ...mc,
        explanation: `a² 表示 a × a = ${a} × ${a} = ${sq}；2a 表示 2 × a = 2 × ${a} = ${dbl}。两者意义不同，千万不要混淆！`
      };
    },
    // 2. 用字母表示数
    function u5_letterExpr() {
      const price = pick([3, 4, 5, 6]);
      const money = pick([50, 100]);
      const ansStr = `${money} - ${price}x`;
      const mc = makeChoices(ansStr, [
        `${price}x - ${money}`,
        `${money} + ${price}x`,
        `${money} - x - ${price}`
      ]);
      return {
        unitId: 'u5',
        tag: '用字母表示数',
        prompt: `每本练习本 ${price} 元，小宇买了 x 本，付给售货员 ${money} 元，应找回（　　）元。`,
        ...mc,
        explanation: `买 x 本一共花了 ${price}x 元，用付出的 ${money} 元减去花掉的 ${price}x 元，应找回 (${money} - ${price}x) 元。`
      };
    },
    // 3. 方程的意义判断
    function u5_isEquation() {
      const ans = pick(['3x + 5 = 20', '2.5x = 10', '4(x - 2) = 12']);
      const mc = makeChoices(ans, ['6x + 8', '5x - 3 > 12', '15 + 25 = 40']);
      return {
        unitId: 'u5',
        tag: '方程的意义',
        prompt: `下列式子中，属于方程的是（　　）。`,
        ...mc,
        explanation: `含有未知数的等式叫做方程。${ans} 既含有未知数 x，又是等式，所以它是方程；其他选项要么不是等式，要么不含未知数。`
      };
    },
    // 4. 解方程（支持直接填空或选择）
    function u5_solveEq() {
      const mode = randInt(1, 3);
      if (mode === 1) {
        // ax + b = c
        const a = randInt(2, 6);
        const x = randInt(3, 12);
        const b = randInt(4, 18);
        const c = a * x + b;
        return {
          unitId: 'u5',
          tag: '解方程',
          type: 'input',
          inputLabel: 'x = ',
          prompt: `解方程：${a}x + ${b} = ${c}，求 x 的值。`,
          answerText: String(x),
          explanation: `① 两边同时减 ${b}：${a}x = ${c} - ${b} = ${a * x}；② 两边同时除以 ${a}：x = ${a * x} ÷ ${a} = ${x}。`
        };
      } else if (mode === 2) {
        // a(x - b) = c
        const a = randInt(2, 5);
        const b = randInt(2, 6);
        const x = b + randInt(3, 9);
        const c = a * (x - b);
        const mc = makeChoices(`x = ${x}`, [`x = ${x - b}`, `x = ${x + b}`, `x = ${c / a}`]);
        return {
          unitId: 'u5',
          tag: '解方程',
          type: 'choice',
          prompt: `方程 ${a}(x - ${b}) = ${c} 的解是（　　）。`,
          ...mc,
          explanation: `① 把 (x - ${b}) 看作整体，两边同时除以 ${a}：x - ${b} = ${c / a}；② 两边同时加 ${b}：x = ${c / a} + ${b} = ${x}。`
        };
      } else {
        // ax + bx = c
        const a = randInt(2, 5);
        const b = randInt(1, 4);
        const x = randInt(3, 10);
        const c = (a + b) * x;
        const bStr = b === 1 ? 'x' : `${b}x`;
        return {
          unitId: 'u5',
          tag: '解方程',
          type: 'input',
          inputLabel: 'x = ',
          prompt: `解方程：${a}x + ${bStr} = ${c}，求 x 的值。`,
          answerText: String(x),
          explanation: `先合并含 x 的项：(${a} + ${b})x = ${c}，即 ${a + b}x = ${c}，两边同时除以 ${a + b}，得 x = ${x}。`
        };
      }
    },
    // 5. 列方程解决实际问题（和倍/相遇）
    function u5_wordProblem() {
      if (Math.random() > 0.5) {
        const k = pick([2, 3, 4]);
        const x = randInt(8, 16);
        const total = (k + 1) * x;
        const ansStr = `${x} 棵`;
        const mc = makeChoices(ansStr, [`${x * k} 棵`, `${Math.round(total / k)} 棵`, `${x + 2} 棵`]);
        return {
          unitId: 'u5',
          tag: '列方程解应用题',
          prompt: `校园里有松树和柏树共 ${total} 棵，松树的棵数是柏树的 ${k} 倍。柏树有（　　）。`,
          ...mc,
          explanation: `设柏树有 x 棵，则松树有 ${k}x 棵。列方程：x + ${k}x = ${total} → ${k + 1}x = ${total} → x = ${x}。所以柏树有 ${x} 棵。`
        };
      } else {
        const v1 = pick([55, 60, 65]);
        const v2 = pick([45, 50, 70]);
        const t = randInt(3, 5);
        const dist = (v1 + v2) * t;
        const ansStr = `${t} 小时`;
        const mc = makeChoices(ansStr, [`${t + 1} 小时`, `${t - 1} 小时`, `${t + 2} 小时`]);
        return {
          unitId: 'u5',
          tag: '相遇问题列方程',
          prompt: `甲、乙两地相距 ${dist} km，客车和货车同时从两地相对开出，客车每小时行 ${v1} km，货车每小时行 ${v2} km，经过（　　）两车相遇。`,
          ...mc,
          explanation: `设经过 x 小时相遇。根据“速度和 × 相遇时间 = 总路程”，列方程：(${v1} + ${v2})x = ${dist} → ${v1 + v2}x = ${dist} → x = ${t}（小时）。`
        };
      }
    }
  ];

  // ==========================================
  // 第六单元：多边形的面积
  // ==========================================
  const u6Generators = [
    // 1. 平行四边形面积（含多余斜边干扰）
    function u6_para() {
      const base = randInt(6, 12);
      const height = randInt(4, 8);
      const slant = height + randInt(2, 4);
      const area = base * height;
      const ansStr = `${area} cm²`;
      const mc = makeChoices(ansStr, [
        `${base * slant} cm²`,
        `${(area / 2)} cm²`,
        `${(base + slant) * 2} cm²`
      ]);
      return {
        unitId: 'u6',
        tag: '平行四边形面积',
        isTrap: true,
        visual: window.MathSVG.parallelogram(`${base} cm`, `${height} cm`, `${slant} cm`),
        prompt: `求右图中平行四边形的面积是（　　）。`,
        ...mc,
        explanation: `平行四边形面积 = 底 × 对应的高 = ${base} × ${height} = ${area}（cm²）。注意：斜边 ${slant} cm 不是高，不能用底 × 斜边！`
      };
    },
    // 2. 三角形面积
    function u6_tri() {
      const base = pick([6, 8, 10, 12, 14]);
      const height = randInt(4, 9);
      const area = (base * height) / 2;
      const ansStr = `${area} cm²`;
      const mc = makeChoices(ansStr, [
        `${base * height} cm²`,
        `${area + base} cm²`,
        `${area - 2} cm²`
      ]);
      return {
        unitId: 'u6',
        tag: '三角形面积',
        visual: window.MathSVG.triangle(`${base} cm`, `${height} cm`),
        prompt: `一个三角形的底是 ${base} cm，高是 ${height} cm，它的面积是（　　）。`,
        ...mc,
        explanation: `三角形面积 = 底 × 高 ÷ 2 = ${base} × ${height} ÷ 2 = ${area}（cm²）。千万别忘记除以 2！`
      };
    },
    // 3. 三角形已知面积反求高（高频必考易错！）
    function u6_triReverse() {
      const base = pick([6, 8, 9, 10, 12]);
      const h = randInt(4, 9);
      const area = (base * h) / 2;
      const ansStr = `${h} m`;
      const mc = makeChoices(ansStr, [
        `${fmt(area / base)} m`,
        `${h * 2} m`,
        `${h + 2} m`
      ]);
      return {
        unitId: 'u6',
        tag: '已知面积反求高',
        isTrap: true,
        prompt: `一块三角形菜地的面积是 ${area} m²，底是 ${base} m，这条底对应的高是（　　）。`,
        ...mc,
        explanation: `因为三角形面积 S = a × h ÷ 2，所以反求高时必须先把面积乘 2：h = 2S ÷ a = 2 × ${area} ÷ ${base} = ${h}（m）。`
      };
    },
    // 4. 梯形面积（含靠墙围篱笆经典题）
    function u6_trap() {
      if (Math.random() > 0.45) {
        const a = randInt(4, 8);
        const b = a + randInt(3, 7);
        const h = pick([4, 6, 8]);
        const area = ((a + b) * h) / 2;
        const ansStr = `${area} dm²`;
        const mc = makeChoices(ansStr, [
          `${(a + b) * h} dm²`,
          `${area + h} dm²`,
          `${(a * b) / 2} dm²`
        ]);
        return {
          unitId: 'u6',
          tag: '梯形面积',
          visual: window.MathSVG.trapezoid(`${a} dm`, `${b} dm`, `${h} dm`),
          prompt: `求右图中梯形的面积是（　　）。`,
          ...mc,
          explanation: `梯形面积 = (上底 + 下底) × 高 ÷ 2 = (${a} + ${b}) × ${h} ÷ 2 = ${a + b} × ${h} ÷ 2 = ${area}（dm²）。`
        };
      } else {
        const h = pick([10, 12, 16, 20]);
        const sumAB = pick([24, 30, 36, 40]);
        const fence = sumAB + h;
        const area = (sumAB * h) / 2;
        const ansStr = `${area} m²`;
        const mc = makeChoices(ansStr, [
          `${(fence * h) / 2} m²`,
          `${sumAB * h} m²`,
          `${area - h} m²`
        ]);
        return {
          unitId: 'u6',
          tag: '靠墙围梯形篱笆',
          isTrap: true,
          prompt: `靠一面墙用总长 ${fence} 米的篱笆围成一个直角梯形菜地，已知梯形的高（垂直于墙的边）是 ${h} 米，这块菜地的面积是（　　）。`,
          ...mc,
          explanation: `篱笆全长包含“上底 + 下底 + 高”，所以 上底 + 下底 = ${fence} - ${h} = ${sumAB}（米）。面积 = ${sumAB} × ${h} ÷ 2 = ${area}（m²）。`
        };
      }
    },
    // 5. 等底等高与拉框变化
    function u6_relation() {
      if (Math.random() > 0.5) {
        const tri = randInt(12, 30);
        const ansStr = `${tri * 2} cm²`;
        const mc = makeChoices(ansStr, [`${tri} cm²`, `${tri / 2} cm²`, `${tri * 4} cm²`]);
        return {
          unitId: 'u6',
          tag: '等底等高关系',
          prompt: `一个三角形和一个平行四边形等底等高，如果三角形的面积是 ${tri} cm²，那么平行四边形的面积是（　　）。`,
          ...mc,
          explanation: `等底等高时，平行四边形的面积是三角形面积的 2 倍，即 ${tri} × 2 = ${tri * 2}（cm²）。`
        };
      } else {
        const mc = makeChoices('周长不变，面积变小', [
          '周长不变，面积不变',
          '周长变大，面积变小',
          '周长不变，面积变大'
        ]);
        return {
          unitId: 'u6',
          tag: '图形拉动变化',
          isTrap: true,
          prompt: `把一个长方形木框拉成一个平行四边形，它的周长和面积的变化情况是（　　）。`,
          ...mc,
          explanation: `木框四条边的长度没有变化，所以周长不变；但底不变、高变短了，所以面积变小！`
        };
      }
    }
  ];

  // ==========================================
  // 第七单元：数学广角——植树问题
  // ==========================================
  const u7Generators = [
    // 1. 两端都栽（含两旁陷阱）
    function u7_bothEnds() {
      const gap = pick([5, 6, 8, 10]);
      const segs = randInt(8, 20);
      const total = gap * segs;
      const bothSides = Math.random() > 0.45;
      const oneSide = segs + 1;
      const ans = bothSides ? oneSide * 2 : oneSide;
      const ansStr = `${ans} 棵`;
      const mc = makeChoices(ansStr, [
        `${bothSides ? oneSide : segs} 棵`,
        `${bothSides ? segs * 2 : segs - 1} 棵`,
        `${ans + 2} 棵`
      ]);
      return {
        unitId: 'u7',
        tag: bothSides ? '两端都栽（两旁）' : '两端都栽',
        isTrap: bothSides,
        visual: window.MathSVG.trees('both', `全长${total}m`, `每隔${gap}m`),
        prompt: `在一条长 ${total} 米的小路${bothSides ? '两旁' : '一旁'}栽树，每隔 ${gap} 米栽一棵（两端都栽），一共要栽（　　）。`,
        ...mc,
        explanation: `① 间隔数 = ${total} ÷ ${gap} = ${segs}；② 两端都栽，一旁棵数 = ${segs} + 1 = ${oneSide}（棵）${bothSides ? `；③ 题目是“两旁”都栽，所以一共 ${oneSide} × 2 = ${ans}（棵）！` : '。'}`
      };
    },
    // 2. 两端都不栽
    function u7_noEnds() {
      const gap = pick([4, 5, 6]);
      const segs = randInt(8, 15);
      const total = gap * segs;
      const ans = segs - 1;
      const ansStr = `${ans} 棵`;
      const mc = makeChoices(ansStr, [`${segs} 棵`, `${segs + 1} 棵`, `${ans - 1} 棵`]);
      return {
        unitId: 'u7',
        tag: '两端都不栽',
        visual: window.MathSVG.trees('none', `相距${total}m`, `每隔${gap}m`),
        prompt: `教学楼和图书馆相距 ${total} 米，在两楼之间的小路一侧每隔 ${gap} 米栽一棵树（两端都不栽），一共要栽（　　）。`,
        ...mc,
        explanation: `间隔数 = ${total} ÷ ${gap} = ${segs}。两端都不栽时，棵数 = 间隔数 - 1 = ${segs} - 1 = ${ans}（棵）。`
      };
    },
    // 3. 封闭图形植树
    function u7_closed() {
      const gap = pick([5, 6, 8, 10]);
      const segs = randInt(12, 25);
      const total = gap * segs;
      const ansStr = `${segs} 棵`;
      const mc = makeChoices(ansStr, [`${segs + 1} 棵`, `${segs - 1} 棵`, `${segs * 2} 棵`]);
      return {
        unitId: 'u7',
        tag: '封闭图形植树',
        prompt: `一个圆形池塘的周长是 ${total} 米，在池塘周围每隔 ${gap} 米栽一棵柳树，一共要栽（　　）。`,
        ...mc,
        explanation: `封闭图形（圆形、正方形等）周围植树时，棵数 = 间隔数 = ${total} ÷ ${gap} = ${segs}（棵）。`
      };
    },
    // 4. 锯木头 / 爬楼梯变式
    function u7_variant() {
      if (Math.random() > 0.5) {
        const pieces = randInt(4, 7);
        const perCut = randInt(3, 6);
        const cuts = pieces - 1;
        const ans = cuts * perCut;
        const ansStr = `${ans} 分钟`;
        const mc = makeChoices(ansStr, [
          `${pieces * perCut} 分钟`,
          `${(pieces + 1) * perCut} 分钟`,
          `${(cuts - 1) * perCut} 分钟`
        ]);
        return {
          unitId: 'u7',
          tag: '锯木头问题',
          isTrap: true,
          prompt: `把一根木头锯成 ${pieces} 段，每锯一次需要 ${perCut} 分钟，一共需要（　　）。`,
          ...mc,
          explanation: `锯成 ${pieces} 段只需要锯 ${pieces} - 1 = ${cuts} 次！所以总时间 = ${cuts} × ${perCut} = ${ans}（分钟）。`
        };
      } else {
        const floor = randInt(4, 7);
        const stepsPer = pick([16, 18, 20]);
        const flights = floor - 1;
        const ans = flights * stepsPer;
        const ansStr = `${ans} 级`;
        const mc = makeChoices(ansStr, [
          `${floor * stepsPer} 级`,
          `${(floor + 1) * stepsPer} 级`,
          `${(flights - 1) * stepsPer} 级`
        ]);
        return {
          unitId: 'u7',
          tag: '爬楼梯问题',
          isTrap: true,
          prompt: `每相邻两层楼之间有 ${stepsPer} 级台阶，小明从 1 楼走到 ${floor} 楼，一共要走（　　）台阶。`,
          ...mc,
          explanation: `从 1 楼到 ${floor} 楼，实际只爬了 ${floor} - 1 = ${flights} 层楼梯！总台阶数 = ${flights} × ${stepsPer} = ${ans}（级）。`
        };
      }
    }
  ];

  const ALL_GENS = {
    u1: u1Generators,
    u2: u2Generators,
    u3: u3Generators,
    u4: u4Generators,
    u5: u5Generators,
    u6: u6Generators,
    u7: u7Generators
  };

  function buildQuestion(gen) {
    const q = gen();
    q.id = `${q.unitId}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    if (!q.type) q.type = 'choice';
    return q;
  }

  window.QuestionBank = {
    // 为单个单元生成 count 道题，尽量覆盖该单元所有题型
    generateUnitQuiz(unitId, count = 8) {
      const gens = ALL_GENS[unitId] || u1Generators;
      const list = [];
      const order = shuffle(gens);
      for (let i = 0; i < count; i++) {
        const g = order[i % order.length];
        list.push(buildQuestion(g));
      }
      return list;
    },

    // 期末必考易错狙击（专挑高频易错题型）
    generateTrapQuiz(count = 10) {
      const trapGens = [
        u1Generators[2], u1Generators[3], u1Generators[4],
        u2Generators[1],
        u3Generators[1], u3Generators[3], u3Generators[4],
        u4Generators[2],
        u5Generators[0],
        u6Generators[0], u6Generators[2], u6Generators[3], u6Generators[4],
        u7Generators[0], u7Generators[3]
      ];
      const list = [];
      const order = shuffle(trapGens);
      for (let i = 0; i < count; i++) {
        list.push(buildQuestion(order[i % order.length]));
      }
      return list;
    },

    // 期末全真模拟试卷（15题，按新人教版五上期末分值权重分配，满分100分）
    generateMockExam() {
      const plan = [
        { unitId: 'u1', count: 3 },
        { unitId: 'u2', count: 1 },
        { unitId: 'u3', count: 3 },
        { unitId: 'u4', count: 1 },
        { unitId: 'u5', count: 3 },
        { unitId: 'u6', count: 3 },
        { unitId: 'u7', count: 1 }
      ];
      const list = [];
      plan.forEach(p => {
        const qs = this.generateUnitQuiz(p.unitId, p.count);
        qs.forEach(q => list.push(q));
      });
      // 15题总分 100 分：前10题每题6分(60分)，后5题每题8分(40分)
      const shuffled = shuffle(list);
      shuffled.forEach((q, idx) => {
        q.points = idx < 10 ? 6 : 8;
      });
      return shuffled;
    }
  };
})();
