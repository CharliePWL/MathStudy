import { PracticeProblem } from '../types';

export const WARMUP_PROBLEMS: PracticeProblem[] = [
  {
    id: 'w04a',
    examQuestionNumber: 'Warm-Up (Course S04)',
    sessionId: 's04',
    day: 2,
    title: 'Choosing a 3-Kid Group (Combinations)',
    difficulty: 'Core',
    images: [],
    prompt:
      'A group of $3$ kids is to be formed in a class of $15$ kids. In how many different ways can you make the group if the order of the kids does not matter?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$455$',
    steps: [
      {
        title: 'Choose the right counting formula',
        content:
          'You cannot pick the same kid twice (no replacement), and order does not matter (a group is just a set of 3 kids). So use **Combinations** $\\binom{n}{r}$ with $n = 15$ and $r = 3$.',
      },
      {
        title: 'Compute $\\binom{15}{3}$',
        content:
          '$$\\binom{15}{3} = \\frac{15!}{3!\\,12!} = \\frac{15 \\times 14 \\times 13}{3 \\times 2 \\times 1} = \\frac{2730}{6} = 455$$',
      },
    ],
    tags: ['combinations', 'warmup'],
  },
  {
    id: 'w04b',
    examQuestionNumber: 'Warm-Up (Course S04/S05)',
    sessionId: 's04',
    day: 2,
    title: 'Rolling Two Fair Dice (Sum Equals 7)',
    difficulty: 'Core',
    images: [],
    prompt:
      'You roll a fair 6-sided die twice and record $X_1$ (first roll) and $X_2$ (second roll). What is the probability that $X_1 + X_2 = 7$? State your answer as an irreducible fraction.',
    wiseFlowFormatHint: 'Irreducible fraction (e.g. a/b)',
    finalAnswer: '$\\frac{1}{6}$',
    steps: [
      {
        title: 'Count total possible outcomes',
        content:
          'Each die has $6$ outcomes, so rolling twice gives $6 \\times 6 = 36$ equally likely pairs $(X_1, X_2)$.',
      },
      {
        title: 'List all pairs that add up to 7 and simplify',
        content:
          'The pairs summing to $7$ are: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$ — that’s $6$ favorable outcomes.\n$$P(X_1 + X_2 = 7) = \\frac{6}{36} = \\frac{1}{6}$$',
      },
    ],
    tags: ['probability', 'dice', 'warmup'],
  },
  {
    id: 'w05a',
    examQuestionNumber: 'Warm-Up (Course S05)',
    sessionId: 's05',
    day: 3,
    title: "Bayes' Theorem: Medical Test",
    difficulty: 'Medium',
    images: [],
    prompt:
      'A rare condition affects $2\\%$ of people ($P(D) = 0.02$). A test correctly reports positive for $90\\%$ of people with the condition ($P(+ \\mid D) = 0.90$), and gives a false positive for $5\\%$ of healthy people ($P(+ \\mid D^c) = 0.05$).\n\nIf someone tests positive, what is the probability they actually have the condition? Round to 4 decimal places.',
    wiseFlowFormatHint: 'Decimal rounded to 4 places (dot separator)',
    finalAnswer: '$0.2687$ (exact $\\frac{18}{67}$)',
    steps: [
      {
        title: 'Picture 1,000 real people (so Bayes makes instant common sense!)',
        content:
          'Imagine testing **1,000 people**:\n- $2\\%$ actually have the condition: $0.02 \\times 1000 = 20$ sick people.\n  - Test catches $90\\%$ of them: $0.90 \\times 20 =$ **18 true positives**.\n- The other $98\\%$ are healthy: $0.98 \\times 1000 = 980$ healthy people.\n  - Test gives $5\\%$ false alarms: $0.05 \\times 980 =$ **49 false positives**.\n- Out of $18 + 49 =$ **67 positive tests** in total, ONLY **18** are actually sick: $\\frac{18}{67} \\approx 0.2687$!',
      },
      {
        title: 'Check the exact same numbers with Bayes’ Theorem formula',
        content:
          '$$P(+) = (0.90)(0.02) + (0.05)(0.98) = 0.018 + 0.049 = 0.067$$\n$$P(D \\mid +) = \\frac{P(+ \\mid D)P(D)}{P(+)} = \\frac{0.018}{0.067} = \\frac{18}{67} \\approx 0.2687$$',
      },
    ],
    tags: ['bayes', 'medical-testing', 'warmup'],
  },
  {
    id: 'w07a',
    examQuestionNumber: 'Warm-Up (Course S07)',
    sessionId: 's07',
    day: 4,
    title: 'Spotting an Inconsistent Linear System',
    difficulty: 'Core',
    images: [],
    prompt:
      'An augmented matrix has been reduced to echelon form:\n$$\\left[\\begin{array}{ccc|c} 1 & -2 & 4 & 3 \\\\ 0 & 1 & -1 & 2 \\\\ 0 & 0 & 0 & 5 \\end{array}\\right]$$\nHow many solutions does this system have: **no solution**, **a unique solution**, or **infinitely many solutions**?',
    wiseFlowFormatHint: 'Concept check',
    finalAnswer: '**No solution** (inconsistent)',
    steps: [
      {
        title: 'Translate Row 3 back into an equation',
        content:
          'Row 3 says $0x_1 + 0x_2 + 0x_3 = 5$, which simplifies to $0 = 5$.',
      },
      {
        title: 'Conclude consistency',
        content:
          'Since $0 = 5$ is impossible, no values of $(x_1, x_2, x_3)$ can ever satisfy all equations simultaneously $\\implies$ **No solution** (inconsistent).',
      },
    ],
    tags: ['consistency', 'echelon-form', 'warmup'],
  },
  {
    id: 'w08a',
    examQuestionNumber: 'Warm-Up (Course S08)',
    sessionId: 's08',
    day: 4,
    title: 'Computing a Linear Combination of Vectors',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $\\mathbf{v}_1 = \\begin{bmatrix}1\\\\ -2\\\\ 4\\end{bmatrix}$ and $\\mathbf{v}_2 = \\begin{bmatrix}3\\\\ 0\\\\ 2\\end{bmatrix}$. Compute the linear combination $2\\mathbf{v}_1 + 3\\mathbf{v}_2$.',
    wiseFlowFormatHint: '3×1 column vector',
    finalAnswer: '$\\begin{bmatrix}11\\\\ -4\\\\ 14\\end{bmatrix}$',
    steps: [
      {
        title: 'Scale each vector separately',
        content:
          '- $2\\mathbf{v}_1 = \\begin{bmatrix}2(1)\\\\ 2(-2)\\\\ 2(4)\\end{bmatrix} = \\begin{bmatrix}2\\\\ -4\\\\ 8\\end{bmatrix}$\n- $3\\mathbf{v}_2 = \\begin{bmatrix}3(3)\\\\ 3(0)\\\\ 3(2)\\end{bmatrix} = \\begin{bmatrix}9\\\\ 0\\\\ 6\\end{bmatrix}$',
      },
      {
        title: 'Add matching entries',
        content:
          '$$\\begin{bmatrix}2 + 9\\\\ -4 + 0\\\\ 8 + 6\\end{bmatrix} = \\begin{bmatrix}11\\\\ -4\\\\ 14\\end{bmatrix}$$',
      },
    ],
    tags: ['vectors', 'linear-combination', 'warmup'],
  },
  {
    id: 'w10a',
    examQuestionNumber: 'Warm-Up (Course S10)',
    sessionId: 's10',
    day: 5,
    title: 'Evaluating a 0/0 Limit',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Evaluate the limit:\n$$\\lim_{x \\to 2} \\frac{x - 2}{x^2 - 3x + 2}$$',
    wiseFlowFormatHint: 'Integer',
    finalAnswer: '$1$',
    steps: [
      {
        title: 'Test direct substitution first',
        content:
          'Plugging in $x = 2$ gives $\\frac{2 - 2}{2^2 - 3(2) + 2} = \\frac{0}{0}$ (indeterminate form, so we can’t stop yet!).',
      },
      {
        title: 'Method 1: Factor & cancel $(x - 2)$',
        content:
          '$x^2 - 3x + 2 = (x - 2)(x - 1)$. Cancel $(x - 2)$ (safe since $x$ approaches $2$ without equaling $2$):\n$$\\lim_{x \\to 2} \\frac{1}{x - 1} = \\frac{1}{2 - 1} = 1$$',
      },
      {
        title: "Method 2: L'Hôpital's Rule",
        content:
          'Differentiate top ($1$) and bottom ($2x - 3$) separately: $\\lim_{x \\to 2} \\frac{1}{2x - 3} = \\frac{1}{4 - 3} = 1$.',
      },
    ],
    tags: ['limits', 'lhopital', 'warmup'],
  },
  {
    id: 'w11a',
    examQuestionNumber: 'Warm-Up (Course S11)',
    sessionId: 's11',
    day: 6,
    title: 'Classifying a Stationary Point (Max vs Min)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Consider $f(x) = 6x - x^2$. Find the stationary point where $f\'(x) = 0$, compute $f\'\'(x)$ there, and classify it as a **local maximum** or **local minimum**.',
    wiseFlowFormatHint: 'x value + classification',
    finalAnswer: 'Local maximum at $x = 3$ (with $f(3) = 9$, since $f\'\'(3) = -2 < 0$)',
    steps: [
      {
        title: 'Find where the slope is flat ($f\'(x) = 0$)',
        content:
          '$f\'(x) = 6 - 2x$. Set $6 - 2x = 0 \\implies 2x = 6 \\implies x = 3$.',
      },
      {
        title: 'Use the Second Derivative Test',
        content:
          'Differentiate again: $f\'\'(x) = -2$. Since $f\'\'(3) = -2 < 0$ (concave down, shaped like a frown $\\cap$), $x = 3$ is a **local maximum**.',
      },
    ],
    tags: ['stationary-points', 'second-derivative-test', 'warmup'],
  },
];
