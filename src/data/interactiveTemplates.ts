export type TemplateSegment =
  | { type: 'text'; text: string }
  | { type: 'math'; latex: string }
  | { type: 'slot'; slotIndex: number; placeholder?: string; widthClass?: string }
  | { type: 'power'; baseLatex: string; slotIndex: number; minusSign?: boolean; placeholder?: string }
  | { type: 'logSub'; slotBase: number; slotArg: number }
  | { type: 'fraction'; numerator: TemplateSegment[]; denominator: TemplateSegment[] }
  | { type: 'baseSub'; slotIndex: number; base: string; placeholder?: string; widthClass?: string }
  | { type: 'wiseflow'; prefix: string; slotIndex: number; suffix?: string }
  | { type: 'matrix'; rows: TemplateSegment[][][] };

export interface FieldItem {
  slotIndex: number;
  label: string;
  prefix?: string;
  suffix?: string;
  placeholder?: string;
  widthClass?: string;
}

export interface RowToggleItem {
  slotIndex: number;
  itemLabel: string;
  text?: string;
  mathLatex?: string;
}

export interface McqChoice {
  value: string;
  badge?: string;
  text: string;
}

export type TemplateBlock =
  | {
      kind: 'equation';
      label?: string;
      segments: TemplateSegment[];
    }
  | {
      kind: 'fields';
      label?: string;
      columns?: 1 | 2 | 3 | 4;
      fields: FieldItem[];
    }
  | {
      kind: 'table-grid';
      label?: string;
      cornerHeader: string;
      colHeaders: string[];
      rowHeaders: string[];
      rowTotals: string[];
      colTotals: string[];
      grandTotal: string;
      cellSlotStart: number;
    }
  | {
      kind: 'row-toggles';
      label?: string;
      options: { value: string; label: string }[];
      rows: RowToggleItem[];
    }
  | {
      kind: 'mcq';
      label?: string;
      slotIndex: number;
      choices: McqChoice[];
    };

export interface InteractiveTemplate {
  problemId: string;
  slotCount: number;
  slotLabels: string[];
  blocks: TemplateBlock[];
}

const s = (
  slotIndex: number,
  placeholder = '',
  widthClass = 'w-14'
): TemplateSegment => ({
  type: 'slot',
  slotIndex,
  placeholder,
  widthClass,
});

const t = (text: string): TemplateSegment => ({ type: 'text', text });
const m = (latex: string): TemplateSegment => ({ type: 'math', latex });

const frac = (
  numerator: TemplateSegment[],
  denominator: TemplateSegment[]
): TemplateSegment => ({
  type: 'fraction',
  numerator,
  denominator,
});

const wf = (prefix: string, slotIndex: number, suffix?: string): TemplateSegment => ({
  type: 'wiseflow',
  prefix,
  slotIndex,
  suffix,
});

const singleEq = (
  problemId: string,
  slotLabel: string,
  segments: TemplateSegment[]
): InteractiveTemplate => ({
  problemId,
  slotCount: 1,
  slotLabels: [slotLabel],
  blocks: [{ kind: 'equation', segments }],
});

const TEMPLATES_LIST: InteractiveTemplate[] = [
  // ================= WARM-UPS =================
  singleEq('w04a', 'number of ways', [t('Ways ='), s(0, '?', 'w-24')]),
  {
    problemId: 'w04b',
    slotCount: 2,
    slotLabels: ['numerator', 'denominator'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('P(X_1 + X_2 = 7) ='),
          frac([s(0, 'num', 'w-12')], [s(1, 'den', 'w-12')]),
        ],
      },
    ],
  },
  singleEq('w05a', 'P(D | +) rounded to 4 decimals', [
    m('P(D \\mid +) \\approx'),
    s(0, '0.xxxx', 'w-28'),
  ]),
  {
    problemId: 'w07a',
    slotCount: 1,
    slotLabels: ['number of solutions'],
    blocks: [
      {
        kind: 'mcq',
        label: 'How many solutions does the system have?',
        slotIndex: 0,
        choices: [
          { value: 'none', badge: 'A', text: 'No solution (inconsistent)' },
          { value: 'unique', badge: 'B', text: 'A unique solution' },
          { value: 'infinite', badge: 'C', text: 'Infinitely many solutions' },
        ],
      },
    ],
  },
  {
    problemId: 'w08a',
    slotCount: 3,
    slotLabels: ['row 1 entry', 'row 2 entry', 'row 3 entry'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('2\\mathbf{v}_1 + 3\\mathbf{v}_2 ='),
          {
            type: 'matrix',
            rows: [[[s(0, '?', 'w-14')]], [[s(1, '?', 'w-14')]], [[s(2, '?', 'w-14')]]],
          },
        ],
      },
    ],
  },
  singleEq('w10a', 'limit value', [
    m('\\lim_{x \\to 2} \\frac{x-2}{x^2-3x+2} ='),
    s(0, '?', 'w-16'),
  ]),
  {
    problemId: 'w11a',
    slotCount: 2,
    slotLabels: ['stationary x-value', 'classification'],
    blocks: [
      {
        kind: 'equation',
        label: 'Stationary point where f′(x) = 0',
        segments: [m('x ='), s(0, '?', 'w-16')],
      },
      {
        kind: 'mcq',
        label: 'Second Derivative Test classification',
        slotIndex: 1,
        choices: [
          { value: 'max', badge: 'Max', text: 'Local maximum' },
          { value: 'min', badge: 'Min', text: 'Local minimum' },
        ],
      },
    ],
  },

  // ================= PAPER 39 PART 1 =================
  {
    problemId: 'q01',
    slotCount: 3,
    slotLabels: ['exponent (left side)', 'base of the log', 'argument inside log'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          s(0, '?', 'w-12'),
          t('='),
          { type: 'logSub', slotBase: 1, slotArg: 2 },
        ],
      },
    ],
  },
  singleEq('q02', 'missing denominator', [
    m('f(x) = \\log\\!\\Big('),
    frac([m('2x + 1')], [s(0, '?', 'w-14')]),
    m('\\Big)'),
  ]),
  singleEq('q03', 'x value', [m('x ='), s(0, '?', 'w-16')]),
  {
    problemId: 'q04',
    slotCount: 3,
    slotLabels: ['first ± value (smallest)', 'second ± value', 'positive single value'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{'),
          t('±'),
          s(0, '?', 'w-12'),
          t(','),
          t('±'),
          s(1, '?', 'w-12'),
          t(','),
          s(2, '?', 'w-12'),
          m('\\}'),
        ],
      },
    ],
  },
  {
    problemId: 'q05',
    slotCount: 4,
    slotLabels: [
      'coefficient of 2⁷',
      'coefficient of 2⁴',
      'coefficient of 2¹',
      'coefficient of 2⁰',
    ],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('1\\times 2^8 +'),
          s(0, 'bit', 'w-11'),
          m('\\times 2^7 + 1\\times 2^6 +'),
          s(1, 'bit', 'w-11'),
          m('\\times 2^4 + 1\\times 2^2 +'),
          s(2, 'bit', 'w-11'),
          m('\\times 2^1 +'),
          s(3, 'bit', 'w-11'),
          m('\\times 2^0'),
        ],
      },
    ],
  },
  {
    problemId: 'q06',
    slotCount: 3,
    slotLabels: [
      'exponent on 16 for digit 7',
      'digit for 16¹',
      'digit for 16²',
    ],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('7\\times'),
          { type: 'power', baseLatex: '16', slotIndex: 0, placeholder: 'exp' },
          m('+'),
          s(1, '?', 'w-12'),
          m('\\times 16^1 + 1\\times 16^3 +'),
          s(2, '?', 'w-12'),
          m('\\times 16^2'),
        ],
      },
    ],
  },
  singleEq('q07', 'decimal product', [
    m('110_2 \\times A_{16} ='),
    { type: 'baseSub', slotIndex: 0, base: '10', placeholder: '?' },
  ]),
  singleEq('q08a', 'decimal product', [
    m('1101_2 \\cdot 111_2 ='),
    { type: 'baseSub', slotIndex: 0, base: '10', placeholder: '?' },
  ]),
  singleEq('q08b', 'hexadecimal digits', [
    m('1101101111110101_2 ='),
    { type: 'baseSub', slotIndex: 0, base: '16', placeholder: 'HEX', widthClass: 'w-24' },
  ]),
  singleEq('q09', 'decimal conversion', [
    t('Decimal value ='),
    { type: 'baseSub', slotIndex: 0, base: '10', placeholder: '?' },
  ]),
  singleEq('q11', '|A ∪ B|', [m('|A \\cup B| ='), s(0, '?', 'w-20')]),
  singleEq('q12', '|A × (B ∪ C)|', [m('|A \\times (B \\cup C)| ='), s(0, '?', 'w-20')]),
  singleEq('q13', '|(A ∪ B) − C|', [m('|(A \\cup B) - C| ='), s(0, '?', 'w-16')]),
  singleEq('q14a', 'number of passwords', [t('Possible passwords ='), s(0, '?', 'w-28')]),
  singleEq('q16', 'WiseFlow probability', [t('Probability ='), wf('0.', 0)]),
  singleEq('q14b', 'WiseFlow probability', [m('P(M \\mid R^c) ='), wf('0.', 0)]),
  singleEq('q15', 'WiseFlow probability', [t('P(health issues) ='), wf('0.', 0)]),
  singleEq('q18', 'WiseFlow probability', [t('P(toxin | no DNA defect) ='), wf('0,0', 0)]),
  {
    problemId: 'q30',
    slotCount: 4,
    slotLabels: ['Mean x̄', 'Median', 'Sample variance s²', 'Part (b) NumPy call'],
    blocks: [
      {
        kind: 'fields',
        label: '(a) Summary statistics (up to 1 decimal)',
        columns: 3,
        fields: [
          { slotIndex: 0, label: 'Mean x̄', placeholder: 'e.g. 6', widthClass: 'w-full' },
          { slotIndex: 1, label: 'Median', placeholder: 'e.g. 5.5', widthClass: 'w-full' },
          { slotIndex: 2, label: 'Sample variance s²', placeholder: 'e.g. 6.8', widthClass: 'w-full' },
        ],
      },
      {
        kind: 'mcq',
        label: '(b) Which NumPy call returns the sample variance s²?',
        slotIndex: 3,
        choices: [
          { value: 'std_ddof1', badge: 'A', text: 'np.std(x, ddof=1)' },
          { value: 'var_ddof1', badge: 'B', text: 'np.var(x, ddof=1)' },
          { value: 'mean_diff', badge: 'C', text: 'np.mean(x - np.mean(x))' },
          { value: 'var_default', badge: 'D', text: 'np.var(x)' },
        ],
      },
    ],
  },
  {
    problemId: 'q31',
    slotCount: 4,
    slotLabels: ['Q₁', 'Q₃', 'Upper fence', 'Number of outliers'],
    blocks: [
      {
        kind: 'fields',
        columns: 4,
        fields: [
          { slotIndex: 0, label: 'Q₁', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 1, label: 'Q₃', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 2, label: 'Upper fence', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 3, label: 'Outliers count', placeholder: '?', widthClass: 'w-full' },
        ],
      },
    ],
  },
  {
    problemId: 'q32',
    slotCount: 4,
    slotLabels: ['s_B (ms)', 'CV_A (%)', 'CV_B (%)', 'Part (b) explanation'],
    blocks: [
      {
        kind: 'fields',
        label: '(a) Standard deviation & Coefficients of Variation',
        columns: 3,
        fields: [
          { slotIndex: 0, label: 's_B', suffix: 'ms', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 1, label: 'CV_A', suffix: '%', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 2, label: 'CV_B', suffix: '%', placeholder: '?', widthClass: 'w-full' },
        ],
      },
      {
        kind: 'mcq',
        label: '(b) Why did np.std(b) / np.mean(b) * 100 give ≈ 17.9?',
        slotIndex: 3,
        choices: [
          {
            value: 'n_not_n1',
            badge: 'A',
            text: 'By default, np.std divides by n instead of n − 1 (missing ddof=1)',
          },
          {
            value: 'median_used',
            badge: 'B',
            text: 'np.mean computes the median instead of the arithmetic mean',
          },
          {
            value: 'degrees',
            badge: 'C',
            text: 'NumPy calculates variance in radians instead of milliseconds',
          },
        ],
      },
    ],
  },

  // ================= PAPER 39 PART 2 =================
  {
    problemId: 'q19',
    slotCount: 6,
    slotLabels: ['Set 1', 'Set 2', 'Set 3', 'Set 4', 'Set 5', 'Set 6'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Classify each vector set (click to select):',
        options: [
          { value: 'd', label: 'Linearly Dependent' },
          { value: 'i', label: 'Linearly Independent' },
        ],
        rows: [
          {
            slotIndex: 0,
            itemLabel: 'Set 1',
            mathLatex: '\\begin{bmatrix}2\\\\-1\\\\4\\end{bmatrix},\\; \\begin{bmatrix}-6\\\\3\\\\-12\\end{bmatrix}',
          },
          {
            slotIndex: 1,
            itemLabel: 'Set 2',
            mathLatex: '\\begin{bmatrix}4\\\\1\\end{bmatrix},\\; \\begin{bmatrix}-8\\\\-2\\end{bmatrix},\\; \\begin{bmatrix}2\\\\1/2\\end{bmatrix}',
          },
          {
            slotIndex: 2,
            itemLabel: 'Set 3',
            mathLatex: '\\begin{bmatrix}1\\\\0\\\\0\\end{bmatrix},\\; \\begin{bmatrix}0\\\\1\\\\0\\end{bmatrix},\\; \\begin{bmatrix}0\\\\0\\\\1\\end{bmatrix}',
          },
          {
            slotIndex: 3,
            itemLabel: 'Set 4',
            mathLatex: '\\begin{bmatrix}1\\\\2\\\\-1\\end{bmatrix},\\; \\begin{bmatrix}3\\\\0\\\\4\\end{bmatrix},\\; \\begin{bmatrix}0\\\\0\\\\0\\end{bmatrix}',
          },
          {
            slotIndex: 4,
            itemLabel: 'Set 5',
            mathLatex: '\\begin{bmatrix}2\\\\-1\\\\0\\end{bmatrix},\\; \\begin{bmatrix}1\\\\3\\\\5\\end{bmatrix},\\; \\begin{bmatrix}0\\\\4\\\\-2\\end{bmatrix}',
          },
          {
            slotIndex: 5,
            itemLabel: 'Set 6',
            mathLatex: '\\begin{bmatrix}1\\\\2\\end{bmatrix},\\; \\begin{bmatrix}-3\\\\1\\end{bmatrix},\\; \\begin{bmatrix}2\\\\4\\end{bmatrix},\\; \\begin{bmatrix}5\\\\-5/3\\end{bmatrix},\\; \\begin{bmatrix}-1\\\\-2\\end{bmatrix},\\; \\begin{bmatrix}4\\\\8\\end{bmatrix}',
          },
        ],
      },
    ],
  },
  {
    problemId: 'q20',
    slotCount: 6,
    slotLabels: ['Matrix A', 'Matrix B', 'Matrix C', 'Matrix D', 'Matrix E', 'Matrix F'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Classify each matrix A–F:',
        options: [
          { value: 'ef', label: 'Echelon Form' },
          { value: 'rref', label: 'Reduced Echelon' },
          { value: 'n', label: 'Neither' },
        ],
        rows: [
          { slotIndex: 0, itemLabel: 'A', mathLatex: '\\begin{bmatrix}1 & 3 & -2\\\\ 0 & 1 & 5\\\\ 0 & 0 & 0\\end{bmatrix}' },
          { slotIndex: 1, itemLabel: 'B', mathLatex: '\\begin{bmatrix}0 & 1 & -2\\\\ 0 & 0 & 5\\\\ 1 & 0 & 3\\end{bmatrix}' },
          { slotIndex: 2, itemLabel: 'C', mathLatex: '\\begin{bmatrix}1 & 0 & 0 & 7\\\\ 0 & 1 & 0 & -2\\\\ 0 & 0 & 1 & 3\\end{bmatrix}' },
          { slotIndex: 3, itemLabel: 'D', mathLatex: '\\begin{bmatrix}1 & 0 & 3\\\\ 0 & 1 & -4\\\\ 0 & 0 & 0\\\\ 0 & 0 & 7\\end{bmatrix}' },
          { slotIndex: 4, itemLabel: 'E', mathLatex: '\\begin{bmatrix}0 & 1 & -3 & 2\\\\ 0 & 0 & 1 & 4\\\\ 0 & 0 & 0 & 0\\end{bmatrix}' },
          { slotIndex: 5, itemLabel: 'F', mathLatex: '\\begin{bmatrix}1 & 0 & 5 & 0\\\\ 0 & 1 & -2 & 0\\\\ 0 & 0 & 0 & 1\\end{bmatrix}' },
        ],
      },
    ],
  },
  {
    problemId: 'q28',
    slotCount: 3,
    slotLabels: ['x₁', 'x₂', 'x₃'],
    blocks: [
      {
        kind: 'fields',
        columns: 3,
        fields: [
          { slotIndex: 0, label: 'x₁', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 1, label: 'x₂', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 2, label: 'x₃', placeholder: '?', widthClass: 'w-full' },
        ],
      },
    ],
  },
  {
    problemId: 'q29',
    slotCount: 6,
    slotLabels: ['p₁', 'p₂', 'p₃', 'v₁ (after pre-printed −)', 'v₂', 'v₃'],
    blocks: [
      {
        kind: 'equation',
        label: 'Parametric vector form (note the pre-printed − sign on −v₁)',
        segments: [
          {
            type: 'matrix',
            rows: [[[m('x_1')]], [[m('x_2')]], [[m('x_3')]]],
          },
          t('='),
          {
            type: 'matrix',
            rows: [[[s(0, 'p₁', 'w-12')]], [[s(1, 'p₂', 'w-12')]], [[s(2, 'p₃', 'w-12')]]],
          },
          m('+ x_3'),
          {
            type: 'matrix',
            rows: [
              [[t('−'), s(3, 'v₁', 'w-12')]],
              [[s(4, 'v₂', 'w-12')]],
              [[s(5, 'v₃', 'w-12')]],
            ],
          },
        ],
      },
    ],
  },
  {
    problemId: 'q26',
    slotCount: 4,
    slotLabels: ['c₁₁', 'c₁₂', 'c₂₁', 'c₂₂'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('C = AB^T ='),
          {
            type: 'matrix',
            rows: [
              [[s(0, 'c₁₁', 'w-14')], [s(1, 'c₁₂', 'w-14')]],
              [[s(2, 'c₂₁', 'w-14')], [s(3, 'c₂₂', 'w-14')]],
            ],
          },
        ],
      },
    ],
  },
  {
    problemId: 'q27',
    slotCount: 6,
    slotLabels: ['part (a) k', 'det(A) = p', 'q', 'r (after −)', 's (after −)', 't'],
    blocks: [
      {
        kind: 'equation',
        label: '(a) Singular value of k',
        segments: [m('k ='), s(0, '?', 'w-14')],
      },
      {
        kind: 'equation',
        label: '(b) Matrix inverse for k = 5 (minus signs pre-printed)',
        segments: [
          m('A^{-1} ='),
          frac([m('1')], [s(1, 'p', 'w-12')]),
          {
            type: 'matrix',
            rows: [
              [[s(2, 'q', 'w-12')], [t('−'), s(3, 'r', 'w-12')]],
              [[t('−'), s(4, 's', 'w-12')], [s(5, 't', 'w-12')]],
            ],
          },
        ],
      },
    ],
  },
  {
    problemId: 'q33',
    slotCount: 4,
    slotLabels: ['a', 'b', 'c', 'y[1]'],
    blocks: [
      {
        kind: 'fields',
        columns: 4,
        fields: [
          { slotIndex: 0, label: 'a = M[1, 2]', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 1, label: 'b = M[:, 0].sum()', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 2, label: 'c = M.T[0, 2]', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 3, label: 'y[1]', placeholder: '?', widthClass: 'w-full' },
        ],
      },
    ],
  },
  singleEq('q21a', "f'(1)", [m("f'(1) ="), s(0, '?', 'w-16')]),
  singleEq('q21b', "numerator of f'(2)", [
    m("f'(2) ="),
    frac([s(0, '?', 'w-14')], [m('9')]),
  ]),
  singleEq('q23a', "f'(0)", [m("f'(0) ="), s(0, '?', 'w-16')]),
  {
    problemId: 'q23b',
    slotCount: 2,
    slotLabels: ['∂f/∂x at (1, 2)', '∂f/∂y at (1, 2)'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\nabla f(1, 2) = \\bigl('),
          s(0, 'fx', 'w-14'),
          t(','),
          s(1, 'fy', 'w-14'),
          m('\\bigr)'),
        ],
      },
    ],
  },
  {
    problemId: 'q24',
    slotCount: 4,
    slotLabels: ['∂L/∂w₁', '∂L/∂w₂', 'updated w₁', 'updated w₂'],
    blocks: [
      {
        kind: 'equation',
        label: '(a) Gradient at (2, 1)',
        segments: [
          m('\\nabla L(2, 1) = \\bigl('),
          s(0, 'g₁', 'w-14'),
          t(','),
          s(1, 'g₂', 'w-14'),
          m('\\bigr)'),
        ],
      },
      {
        kind: 'equation',
        label: '(b) Updated parameters after 1 gradient descent step (η = 0.1)',
        segments: [
          m('\\text{New } (w_1, w_2) = \\bigl('),
          s(2, 'w₁', 'w-16'),
          t(','),
          s(3, 'w₂', 'w-16'),
          m('\\bigr)'),
        ],
      },
    ],
  },

  // ================= PAPER 36 =================
  singleEq('p36-q01', 'WiseFlow probability', [m('P(\\text{MSE}=12 \\mid \\text{SDJ1}\\neq 12) ='), wf('0,', 0)]),
  {
    problemId: 'p36-q02',
    slotCount: 3,
    slotLabels: ['exponent (left side)', 'base of the log', 'argument inside log'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          s(0, '?', 'w-12'),
          t('='),
          { type: 'logSub', slotBase: 1, slotArg: 2 },
        ],
      },
    ],
  },
  {
    problemId: 'p36-q04',
    slotCount: 3,
    slotLabels: ['fraction numerator', 'fraction denominator', 'integer excluded value'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\text{Domain of } (h \\circ g):\\; \\mathbb{R} \\setminus \\Big\\{'),
          frac([s(0, '?', 'w-12')], [s(1, '?', 'w-12')]),
          t(','),
          s(2, '?', 'w-12'),
          m('\\Big\\}'),
        ],
      },
    ],
  },
  singleEq('p36-q05', 'WiseFlow probability', [m('P(\\text{DNA} \\mid \\text{No toxin}) ='), wf('0,0', 0)]),
  singleEq('p36-q06', 'WiseFlow probability', [m('P(A \\cap B) ='), wf('0,', 0)]),
  singleEq('p36-q07', 'WiseFlow probability', [m('P(\\text{different}) ='), wf('0,', 0)]),
  {
    problemId: 'p36-q08',
    slotCount: 2,
    slotLabels: ['P(A ∩ B)', 'P(A ∪ B)'],
    blocks: [
      {
        kind: 'equation',
        label: 'Enter both rounded probabilities',
        segments: [
          m('1.\\; P(A \\cap B) ='),
          wf('0,0', 0),
          t('   '),
          m('2.\\; P(A \\cup B) ='),
          wf('0,', 1),
        ],
      },
    ],
  },
  singleEq('p36-q09', 'number of boards', [t('Ways ='), s(0, '?', 'w-28')]),
  singleEq('p36-q10', 'missing integer multiplier', [
    m('\\log(11^{66}) ='),
    s(0, '?', 'w-14'),
    m('\\cdot \\log(11)'),
  ]),
  singleEq('p36-q11', 'WiseFlow probability', [m('P(A \\cup B) ='), wf('0,', 0)]),
  singleEq('p36-q12', 'excluded value in Range(f⁻¹)', [
    m('\\text{Range}(f^{-1}):\\; \\mathbb{R} \\setminus \\{'),
    s(0, '?', 'w-14'),
    m('\\}'),
  ]),
  singleEq('p36-q13', '|A ∩ B|', [m('|A \\cap B| ='), s(0, '?', 'w-16')]),
  singleEq('p36-q14', 'WiseFlow probability', [m('P(\\text{not blue AND not smallest}) ='), wf('0,', 0)]),
  singleEq('p36-q15', 'WiseFlow probability', [m('P(\\text{Valid} \\mid \\text{free}) ='), wf('0,', 0)]),
  singleEq('p36-q16', 'missing denominator', [
    m('f(x) = \\log\\!\\Big('),
    frac([m('3x + 2')], [s(0, '?', 'w-14')]),
    m('\\Big)'),
  ]),
  singleEq('p36-q17', 'WiseFlow probability', [m('P(\\text{all 3 pass}) ='), wf('0,', 0)]),
  singleEq('p36-q18', 'WiseFlow probability', [m('P(\\text{health issues}) ='), wf('0,', 0)]),
  singleEq('p36-q19', 'x value', [m('x ='), s(0, '?', 'w-16')]),
  singleEq('p36-q20', 'missing integer factor', [
    m('\\frac{1}{a-b} + \\frac{1}{a+b} = \\frac{a}{a^2 - b^2} \\cdot'),
    s(0, '?', 'w-14'),
  ]),
  singleEq('p36-q21', 'binary sum', [
    m('2A_{16} + 11010_2 ='),
    { type: 'baseSub', slotIndex: 0, base: '2', placeholder: 'binary', widthClass: 'w-28' },
  ]),
  singleEq('p36-q23', 'hexadecimal sum', [
    m('12A_{16} + 37_{16} ='),
    { type: 'baseSub', slotIndex: 0, base: '16', placeholder: 'hex', widthClass: 'w-20' },
  ]),
  singleEq('p36-q24', '|A ∩ B ∩ C|', [m('|A \\cap B \\cap C| ='), s(0, '?', 'w-16')]),
  singleEq('p36-q25', '|(A ∩ B) ∪ C|', [m('|(A \\cap B) \\cup C| ='), s(0, '?', 'w-16')]),
  {
    problemId: 'p36-q26',
    slotCount: 8,
    slotLabels: ['Matrix A', 'Matrix B', 'Matrix C', 'Matrix D', 'Matrix E', 'Matrix F', 'Matrix G', 'Matrix H'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Select RREF or Not RREF for each matrix A–H:',
        options: [
          { value: 'rref', label: 'RREF' },
          { value: 'not', label: 'Not RREF' },
        ],
        rows: [
          { slotIndex: 0, itemLabel: 'A', mathLatex: '\\begin{bmatrix}1 & 0 & 1 & 3\\\\ 0 & 1 & 2 & 0\\\\ 0 & 0 & 0 & 0\\end{bmatrix}' },
          { slotIndex: 1, itemLabel: 'B', mathLatex: '\\begin{bmatrix}1 & 0 & 0 & 2\\\\ 0 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 0\\end{bmatrix}' },
          { slotIndex: 2, itemLabel: 'C', mathLatex: '\\begin{bmatrix}1 & 0 & 0 & 1\\\\ 0 & 1 & 0 & -2\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 1 & 1\\end{bmatrix}' },
          { slotIndex: 3, itemLabel: 'D', mathLatex: '\\begin{bmatrix}0 & 1 & 0 & 2\\\\ 1 & 0 & 1 & 3\\\\ 0 & 0 & 0 & 1\\end{bmatrix}' },
          { slotIndex: 4, itemLabel: 'E', mathLatex: '\\begin{bmatrix}1 & 1 & 0\\\\ 0 & 0 & 1\\end{bmatrix}' },
          { slotIndex: 5, itemLabel: 'F', mathLatex: '\\begin{bmatrix}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1\\end{bmatrix}' },
          { slotIndex: 6, itemLabel: 'G', mathLatex: '\\begin{bmatrix}1 & 0 & 2\\\\ 0 & 1 & 3\\end{bmatrix}' },
          { slotIndex: 7, itemLabel: 'H', mathLatex: '\\begin{bmatrix}1 & 2 & 3 & 0\\\\ 0 & 1 & 4 & 0\\\\ 0 & 0 & 1 & 0\\end{bmatrix}' },
        ],
      },
    ],
  },
  {
    problemId: 'p36-q27',
    slotCount: 6,
    slotLabels: ['Statement A', 'Statement B', 'Statement C', 'Statement D', 'Statement E', 'Statement F'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Mark each statement A–F as True or False:',
        options: [
          { value: 't', label: 'True' },
          { value: 'f', label: 'False' },
        ],
        rows: [
          { slotIndex: 0, itemLabel: 'A', text: 'Any set of vectors containing the zero vector 0 is linearly independent.' },
          { slotIndex: 1, itemLabel: 'B', text: 'The product of a 3×2 matrix and a 2×5 matrix is a 5×3 matrix.' },
          { slotIndex: 2, itemLabel: 'C', text: 'Two parallel nonzero vectors in ℝ³ span a plane.' },
          { slotIndex: 3, itemLabel: 'D', text: 'An inconsistent linear system has no solutions.' },
          { slotIndex: 4, itemLabel: 'E', text: 'If the coefficient matrix has a row of zeros, the system is necessarily inconsistent.' },
          { slotIndex: 5, itemLabel: 'F', text: 'If 3 vectors in ℝ³ are linearly dependent, at least one is a linear combination of the other two.' },
        ],
      },
    ],
  },
  {
    problemId: 'p36-q28',
    slotCount: 4,
    slotLabels: ['Q₁', 'Q₃', 'IQR', 'Part (b) classification of 1200'],
    blocks: [
      {
        kind: 'fields',
        label: '(a) Quartiles and IQR',
        columns: 3,
        fields: [
          { slotIndex: 0, label: 'Q₁', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 1, label: 'Q₃', placeholder: '?', widthClass: 'w-full' },
          { slotIndex: 2, label: 'IQR', placeholder: '?', widthClass: 'w-full' },
        ],
      },
      {
        kind: 'mcq',
        label: '(b) Classify the observation 1200:',
        slotIndex: 3,
        choices: [
          { value: 'not', badge: 'A', text: 'Not an outlier' },
          { value: 'mild', badge: 'B', text: 'Mild outlier' },
          { value: 'extreme', badge: 'C', text: 'Extreme outlier' },
        ],
      },
    ],
  },
  {
    problemId: 'p36-q29',
    slotCount: 3,
    slotLabels: ['rows of C', 'columns of C', 'entry c₂₁'],
    blocks: [
      {
        kind: 'equation',
        label: '(a) Dimensions of C = AB and (b) entry c₂₁',
        segments: [
          t('(a) Size ='),
          s(0, 'rows', 'w-14'),
          t('×'),
          s(1, 'cols', 'w-14'),
          t('   |   (b)'),
          m('c_{21} ='),
          s(2, '?', 'w-14'),
        ],
      },
    ],
  },

  // ================= PAPER 64 =================
  singleEq('p64-q01', 'x value', [m('x ='), s(0, '?', 'w-16')]),
  {
    problemId: 'p64-q02',
    slotCount: 2,
    slotLabels: ['first box (after −)', 'second box'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{'),
          t('−'),
          s(0, '?', 'w-12'),
          t(','),
          s(1, '?', 'w-12'),
          m('\\}'),
        ],
      },
    ],
  },
  singleEq('p64-q03', 'excluded range value', [
    m('\\text{Range of } g:\\; \\mathbb{R} \\setminus \\{'),
    s(0, '?', 'w-14'),
    m('\\}'),
  ]),
  {
    problemId: 'p64-q04',
    slotCount: 2,
    slotLabels: ['smaller excluded value', 'larger excluded value'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{'),
          s(0, '?', 'w-12'),
          t(','),
          s(1, '?', 'w-12'),
          m('\\}'),
        ],
      },
    ],
  },
  singleEq('p64-q05', '(f ∘ g)(3)', [m('(f \\circ g)(3) ='), s(0, '?', 'w-16')]),
  singleEq('p64-q06', 'denominator box', [
    m('(h \\circ g)(0) ='),
    frac([m('1')], [s(0, '?', 'w-14')]),
  ]),
  singleEq('p64-q07', 'binary digits', [
    m('68_{10} ='),
    { type: 'baseSub', slotIndex: 0, base: '2', placeholder: 'binary', widthClass: 'w-28' },
  ]),
  singleEq('p64-q08a', 'hexadecimal digits', [
    m('101010111010100_2 ='),
    { type: 'baseSub', slotIndex: 0, base: '16', placeholder: 'HEX', widthClass: 'w-24' },
  ]),
  {
    problemId: 'p64-q08b',
    slotCount: 4,
    slotLabels: [
      'exponent on 16 for digit 3',
      'digit for 16³',
      'digit for 16⁰',
      'digit for 16¹',
    ],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('3\\times'),
          { type: 'power', baseLatex: '16', slotIndex: 0, placeholder: 'exp' },
          m('+'),
          s(1, '?', 'w-12'),
          m('\\times 16^3 +'),
          s(2, '?', 'w-12'),
          m('\\times 16^0 +'),
          s(3, '?', 'w-12'),
          m('\\times 16^1'),
        ],
      },
    ],
  },
  singleEq('p64-q10', 'decimal product', [
    m('111_2 \\times E_{16} ='),
    { type: 'baseSub', slotIndex: 0, base: '10', placeholder: '?' },
  ]),
  singleEq('p64-q11a', 'WiseFlow probability', [t('P(at least one odd) ='), wf('0.', 0)]),
  singleEq('p64-q11b', 'exponent after 10^−', [
    m('P(\\text{valid}) ='),
    { type: 'power', baseLatex: '10', slotIndex: 0, minusSign: true, placeholder: 'exp' },
  ]),
  {
    problemId: 'p64-q13',
    slotCount: 13,
    slotLabels: [
      'Grades / Rural',
      'Grades / Suburban',
      'Grades / Urban',
      'Learning / Rural',
      'Learning / Suburban',
      'Learning / Urban',
      'Social / Rural',
      'Social / Suburban',
      'Social / Urban',
      '(b) P(Suburban ∩ Social)',
      '(c) P(Suburban | Social)',
      '(d) P(Social | Suburban)',
      '(e) Independence MCQ',
    ],
    blocks: [
      {
        kind: 'table-grid',
        label: '(a) Complete the 3×3 contingency table',
        cornerHeader: 'Priority \\ Area',
        colHeaders: ['Rural', 'Suburban', 'Urban'],
        rowHeaders: ['Grades', 'Learning', 'Social'],
        rowTotals: ['247', '141', '90'],
        colTotals: ['149', '151', '178'],
        grandTotal: '478',
        cellSlotStart: 0,
      },
      {
        kind: 'fields',
        label: '(b)–(d) Probabilities (round to 2 decimals)',
        columns: 3,
        fields: [
          { slotIndex: 9, label: '(b) P(Suburban ∩ Social)', placeholder: '0.xx', widthClass: 'w-full' },
          { slotIndex: 10, label: '(c) P(Suburban | Social)', placeholder: '0.xx', widthClass: 'w-full' },
          { slotIndex: 11, label: '(d) P(Social | Suburban)', placeholder: '0.xx', widthClass: 'w-full' },
        ],
      },
      {
        kind: 'mcq',
        label: '(e) Are prioritizing Grades and living in a Rural area independent?',
        slotIndex: 12,
        choices: [
          {
            value: 'A',
            badge: 'A',
            text: 'No — P(Grades | Rural) = 57/149 ≠ P(Grades) = 247/478',
          },
          {
            value: 'B',
            badge: 'B',
            text: 'Yes — because P(Grades ∩ Rural) > 0',
          },
          {
            value: 'C',
            badge: 'C',
            text: 'Yes — because P(Grades | Rural) = P(Grades)',
          },
          {
            value: 'D',
            badge: 'D',
            text: 'No — because Grades and Rural are mutually exclusive',
          },
        ],
      },
    ],
  },
  {
    problemId: 'p64-q14',
    slotCount: 2,
    slotLabels: ['P(B)', 'P(A | B)'],
    blocks: [
      {
        kind: 'fields',
        columns: 2,
        fields: [
          { slotIndex: 0, label: '(a) P(B) (2 decimals)', placeholder: '0.xx', widthClass: 'w-full' },
          { slotIndex: 1, label: '(b) P(A | B) (4 decimals)', placeholder: '0.xxxx', widthClass: 'w-full' },
        ],
      },
    ],
  },
  {
    problemId: 'p64-q15',
    slotCount: 2,
    slotLabels: ['P(A ∩ B)', 'P(A ∪ B)'],
    blocks: [
      {
        kind: 'equation',
        label: 'Enter both rounded probabilities',
        segments: [
          m('1.\\; P(A \\cap B) ='),
          wf('0,0', 0),
          t('   '),
          m('2.\\; P(A \\cup B) ='),
          wf('0,', 1),
        ],
      },
    ],
  },
  singleEq('p64-q16', '|A − B|', [m('|A - B| ='), s(0, '?', 'w-16')]),
  singleEq('p64-q17', '|A ∩ B ∩ C|', [m('|A \\cap B \\cap C| ='), s(0, '?', 'w-16')]),
  singleEq('p64-q18', '|(C − B) ∪ A|', [m('|(C - B) \\cup A| ='), s(0, '?', 'w-16')]),
  singleEq('p64-q19', '|B ∩ (A ∪ C)|', [m('|B \\cap (A \\cup C)| ='), s(0, '?', 'w-16')]),
  singleEq('p64-q20', 'decimal value', [
    t('Decimal ='),
    { type: 'baseSub', slotIndex: 0, base: '10', placeholder: '?' },
  ]),
  {
    problemId: 'p64-q21',
    slotCount: 6,
    slotLabels: ['Implication 1', 'Implication 2', 'Implication 3', 'Implication 4', 'Implication 5', 'Implication 6'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Mark each IMT implication 1–6 as True or False:',
        options: [
          { value: 't', label: 'True' },
          { value: 'f', label: 'False' },
        ],
        rows: [
          { slotIndex: 0, itemLabel: '1', text: 'If A is row-equivalent to Iₙ, then A is invertible.' },
          { slotIndex: 1, itemLabel: '2', text: 'If Ax = 0 has only the trivial solution, the rows of A are linearly dependent.' },
          { slotIndex: 2, itemLabel: '3', text: 'If A has a pivot in every row, Ax = b is consistent for every b ∈ ℝⁿ.' },
          { slotIndex: 3, itemLabel: '4', text: 'If Ax = b has a unique solution for every b ∈ ℝⁿ, then A is not invertible.' },
          { slotIndex: 4, itemLabel: '5', text: 'If columns of A span ℝⁿ, Ax = b has at least one solution for every b ∈ ℝⁿ.' },
          { slotIndex: 5, itemLabel: '6', text: 'If A is invertible, then the columns of A are linearly independent.' },
        ],
      },
    ],
  },
  {
    problemId: 'p64-q22',
    slotCount: 6,
    slotLabels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6'],
    blocks: [
      {
        kind: 'row-toggles',
        label: 'Classify each system M1–M6:',
        options: [
          { value: 'u', label: 'Unique' },
          { value: 'inf', label: 'Infinitely Many' },
          { value: 'inc', label: 'Inconsistent' },
        ],
        rows: [
          { slotIndex: 0, itemLabel: 'M1', mathLatex: '\\left[\\begin{array}{ccc|c}1 & 0 & -2 & 3\\\\ 0 & 1 & 4 & -1\\\\ 0 & 0 & 1 & 5\\end{array}\\right]' },
          { slotIndex: 1, itemLabel: 'M2', mathLatex: '\\left[\\begin{array}{ccc|c}1 & 0 & 3 & 2\\\\ 0 & 1 & 5 & 7\\\\ 0 & 0 & 0 & 6\\end{array}\\right]' },
          { slotIndex: 2, itemLabel: 'M3', mathLatex: '\\left[\\begin{array}{ccc|c}1 & 2 & -1 & 4\\\\ 0 & 1 & 3 & -2\\\\ 0 & 0 & 0 & 0\\end{array}\\right]' },
          { slotIndex: 3, itemLabel: 'M4', mathLatex: '\\left[\\begin{array}{ccc|c}1 & -2 & 0 & 1\\\\ 0 & 1 & 4 & -3\\\\ 0 & 0 & 0 & 0\\end{array}\\right]' },
          { slotIndex: 4, itemLabel: 'M5', mathLatex: '\\left[\\begin{array}{ccc|c}1 & 0 & -1 & 5\\\\ 0 & 1 & 2 & -4\\\\ 0 & 0 & 1 & 3\\end{array}\\right]' },
          { slotIndex: 5, itemLabel: 'M6', mathLatex: '\\left[\\begin{array}{ccc|c}1 & -2 & 3 & 4\\\\ 0 & 1 & 5 & -1\\\\ 0 & 0 & 0 & 6\\end{array}\\right]' },
        ],
      },
    ],
  },
  singleEq('p64-q23', 'positive integer after minus', [
    m("f'(2) ="),
    t('−'),
    s(0, '?', 'w-14'),
  ]),
  singleEq('p64-q24', "f'(2)", [m("f'(2) ="), s(0, '?', 'w-16')]),
  singleEq('p64-q25', "numerator of f'(4)", [
    m("f'(4) ="),
    frac([s(0, '?', 'w-14')], [m('5')]),
  ]),
  {
    problemId: 'p64-q26',
    slotCount: 2,
    slotLabels: ['∂f/∂x at (3, 1)', '∂f/∂y at (3, 1)'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('\\nabla f(3, 1) = \\bigl('),
          s(0, 'fx', 'w-14'),
          t(','),
          s(1, 'fy', 'w-14'),
          m('\\bigr)'),
        ],
      },
    ],
  },
  singleEq('p64-q27a', 'lower bound of range', [
    m('\\text{Range of } f:\\; \\bigl['),
    s(0, '?', 'w-14'),
    m(',\\; \\infty\\bigr)'),
  ]),
  singleEq('p64-q27b', 'det(X)', [m('\\det(X) ='), s(0, '?', 'w-16')]),
  singleEq('p64-q29', 'excluded value of k', [m('k \\neq'), s(0, '?', 'w-14')]),
  {
    problemId: 'p64-q30',
    slotCount: 2,
    slotLabels: ['numerator', 'denominator'],
    blocks: [
      {
        kind: 'equation',
        segments: [
          m('a ='),
          frac([s(0, 'num', 'w-12')], [s(1, 'den', 'w-12')]),
        ],
      },
    ],
  },
  {
    problemId: 'p64-q31',
    slotCount: 1,
    slotLabels: ['selected option'],
    blocks: [
      {
        kind: 'mcq',
        label: 'Does this dataset appear to follow a normal distribution?',
        slotIndex: 0,
        choices: [
          { value: 'A', badge: 'A', text: 'Yes — the mean is around 106 and there are no extreme outliers.' },
          { value: 'B', badge: 'B', text: 'Yes — approximately 68% of the values lie within 1 SD of the mean.' },
          { value: 'C', badge: 'C', text: 'No — only 53.3% lie within x̄ ± s (vs 68.3%), plus a gap at 103–104 shows a flat/multimodal shape.' },
          { value: 'D', badge: 'D', text: 'No — normal distributions can never contain integer measurements.' },
        ],
      },
    ],
  },
  singleEq('p64-q32', 'CV (%) rounded to 4 decimals', [
    m('CV ='),
    s(0, 'xx.xxxx', 'w-28'),
    t('%'),
  ]),
  {
    problemId: 'p64-q33',
    slotCount: 2,
    slotLabels: ['Mean x̄', 'Median'],
    blocks: [
      {
        kind: 'fields',
        columns: 2,
        fields: [
          { slotIndex: 0, label: 'Mean x̄', placeholder: 'e.g. 155.35', widthClass: 'w-full' },
          { slotIndex: 1, label: 'Median', placeholder: 'e.g. 71', widthClass: 'w-full' },
        ],
      },
    ],
  },
];

export const INTERACTIVE_TEMPLATES: Record<string, InteractiveTemplate> = Object.fromEntries(
  TEMPLATES_LIST.map((tpl) => [tpl.problemId, tpl])
);

export function getInteractiveTemplate(problemId: string): InteractiveTemplate | undefined {
  return INTERACTIVE_TEMPLATES[problemId];
}
