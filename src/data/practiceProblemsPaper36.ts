import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS_PAPER_36: PracticeProblem[] = [
  {
    id: 'p36-q01',
    examQuestionNumber: 'Paper 36 • Q1',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Conditional Probability Given Complement Event (MSE & SDJ1)',
    difficulty: 'Hard',
    images: [],
    prompt:
      'The probability of getting a 12 in MSE or SDJ1 is the same and is in both cases $0.3$. The probability of getting a 12 in MSE given you got a 12 in SDJ1 is $0.4$.\n\nWhat is the probability of getting a 12 in MSE given that you did **not** get a 12 in SDJ1? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.26$ (exact $\\frac{9}{35} \\approx 0.2571$; enter `26`)',
    steps: [
      {
        title: 'Picture 100 students so every probability becomes a whole count',
        content:
          'Imagine **100** students taking both exams:\n- $30$ students get a 12 in MSE ($P(M) = 0.30$).\n- $30$ students get a 12 in SDJ1 ($P(S) = 0.30$), leaving **70 students** who do NOT get a 12 in SDJ1 ($P(S^c) = 0.70$).',
      },
      {
        title: 'Split the 30 MSE-12 students between SDJ1 = 12 and SDJ1 ≠ 12',
        content:
          'We are told $40\\%$ of the $30$ SDJ1-12 students also got a 12 in MSE: $0.4 \\times 30 = 12$ students got 12 in **both**.\nSince $30$ students got a 12 in MSE altogether, the remaining $30 - 12 = 18$ MSE-12 students must be in the "NOT 12 in SDJ1" group!\n\n| | 12 in SDJ1 | NOT 12 in SDJ1 | Total |\n|---|---|---|---|\n| **12 in MSE** | 12 | **18** | 30 |\n| **NOT 12 in MSE** | 18 | 52 | 70 |\n| **Total** | 30 | **70** | 100 |',
      },
      {
        title: 'Divide by the 70 students who did not get 12 in SDJ1',
        content:
          '$$P(\\text{MSE}=12 \\mid \\text{SDJ1}\\neq 12) = \\frac{18}{70} = \\frac{0.18}{0.70} = \\frac{9}{35} \\approx 0.2571$$\nRounding to 2 decimal places gives `0.26`. Since `0,` is pre-printed in WiseFlow, type `26`.',
      },
    ],
    tags: ['conditional-probability', 'complement', 'partition'],
  },
  {
    id: 'p36-q02',
    examQuestionNumber: 'Paper 36 • Q2',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Exponential to Logarithmic Form (7² = 49)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Write the exponential equation $7^2 = 49$ in logarithmic form. State your answer as three integers between $0$ and $99$:\n\n$$\\square = \\log_{\\square}(\\square)$$',
    wiseFlowFormatHint: 'Three integers between 0 and 99',
    finalAnswer: '$2 = \\log_{7}(49)$ (boxes: `2`, `7`, `49`)',
    steps: [
      {
        title: 'Translate a logarithm into a question about exponents',
        content:
          'Saying $\\text{exponent} = \\log_{\\text{base}}(\\text{result})$ means the exact same thing as $\\text{base}^{\\text{exponent}} = \\text{result}$.',
      },
      {
        title: 'Match the three numbers in 7² = 49',
        content:
          '- **Base** (bottom number) = $7$\n- **Exponent** (raised power) = $2$\n- **Result** (value) = $49$',
      },
      {
        title: 'Fill in the boxes from left to right',
        content:
          'The exponent goes on the left (`2`), the base goes in the subscript (`7`), and the result goes inside (`49`): $2 = \\log_7(49)$.',
      },
    ],
    tags: ['logarithms', 'exponential-form'],
  },
  {
    id: 'p36-q04',
    examQuestionNumber: 'Paper 36 • Q4',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Domain of Composite Rational Function (h ∘ g)(x)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let $h(x) = \\dfrac{1}{x + 5}$ and $g(x) = \\dfrac{x}{x - 4}$. Determine the domain of the composite function $(h \\circ g)(x) = h(g(x))$. Fill in the three integer boxes:\n\n$$\\text{Domain of } (h \\circ g):\\; \\mathbb{R} \\setminus \\left\\{\\frac{\\square}{\\square},\\; \\square\\right\\}$$',
    wiseFlowFormatHint: 'Three positive integers',
    finalAnswer: '$\\mathbb{R} \\setminus \\left\\{\\frac{10}{3},\\; 4\\right\\}$ (boxes: `10`, `3`, `4`)',
    steps: [
      {
        title: 'Step 1: Check the INNER machine g(x) first!',
        content:
          'In $(h \\circ g)(x) = h(g(x))$, the input $x$ enters $g(x) = \\frac{x}{x - 4}$ first. You can never divide by zero, so:\n$$x - 4 \\neq 0 \\implies x \\neq 4$$',
      },
      {
        title: 'Step 2: Check the OUTER machine h(g(x))',
        content:
          'Now $g(x)$ enters $h(u) = \\frac{1}{u + 5}$, which breaks if $u + 5 = 0$. Set $g(x) + 5 = 0$ to find the other banned $x$:\n$$\\frac{x}{x - 4} + 5 = 0 \\implies \\frac{x + 5(x - 4)}{x - 4} = 0 \\implies \\frac{6x - 20}{x - 4} = 0$$',
      },
      {
        title: 'Solve 6x − 20 = 0 and simplify',
        content:
          '$$6x - 20 = 0 \\implies x = \\frac{20}{6} = \\frac{10}{3}$$\nCheck: $g\\!\\left(\\frac{10}{3}\\right) = \\frac{10/3}{-2/3} = -5$, which makes $h(-5) = \\frac{1}{0}$ (undefined!).\nSo both $\\frac{10}{3}$ and $4$ are excluded: boxes `10`, `3`, `4`.',
      },
    ],
    tags: ['composite-functions', 'domain', 'rational-functions'],
  },
  {
    id: 'p36-q05',
    examQuestionNumber: 'Paper 36 • Q5',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Conditional Probability from Fish Contingency Table (P(DNA | No Toxin))',
    difficulty: 'Core',
    images: [],
    prompt:
      '300 fish are examined for DNA defects and environmental toxins. The table below shows the result:\n\n| DNA defects found \\ Environmental toxin found | Toxin: Yes | Toxin: No | Total |\n|---|---|---|---|\n| **DNA defects: Yes** | 156 | 7 | 163 |\n| **DNA defects: No** | 5 | 132 | 137 |\n| **Total** | 161 | 139 | 300 |\n\nWhat is the probability that DNA defects are found in a fish **given that there is no environmental toxin**? State your answer rounded to two decimal places (for WiseFlow `0,0[ ]`, enter the hundredths digit after `0,0`).',
    wiseFlowFormatHint: 'Integer after "0,0" (two decimal places) or decimal',
    finalAnswer: '$0.05$ (exact $\\frac{7}{139} \\approx 0.0504$; WiseFlow box `0,0[ ]` → `5`)',
    steps: [
      {
        title: 'Zoom in ONLY on the "given" column (Toxin: No)',
        content:
          'The condition says *"given that there is no environmental toxin"*. Ignore the 161 toxin fish and look ONLY at the **Toxin: No** column, which has **$139$** fish total.',
      },
      {
        title: 'Count how many in that column have DNA defects',
        content:
          'Out of those $139$ toxin-free fish, **$7$** have DNA defects (`DNA defects: Yes`).',
      },
      {
        title: 'Divide and round to two decimal places',
        content:
          '$$P(\\text{DNA defects} \\mid \\text{No toxin}) = \\frac{7}{139} \\approx 0.0504$$\nRounded to 2 decimal places, this is `0.05` (enter `5` in `0,0[ ]` or `0.05`).',
      },
    ],
    tags: ['contingency-table', 'conditional-probability'],
  },
  {
    id: 'p36-q06',
    examQuestionNumber: 'Paper 36 • Q6',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Intersection Probability via Multiplication Rule',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $A$ and $B$ be events with $P(A) = 0.5$ and $P(B \\mid A) = 0.3$. Find $P(A \\cap B)$. State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.15$ (enter `15`)',
    steps: [
      {
        title: 'Use the definition of conditional probability in reverse',
        content:
          'Conditional probability says $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}$. Multiplying both sides by $P(A)$ gives the general multiplication rule:\n$$P(A \\cap B) = P(B \\mid A) \\cdot P(A)$$',
      },
      {
        title: 'Plug in the given values',
        content:
          '$$P(A \\cap B) = 0.3 \\times 0.5 = 0.15$$\nSince `0,` is pre-printed in WiseFlow, enter `15`.',
      },
    ],
    tags: ['conditional-probability', 'intersection', 'multiplication-rule'],
  },
  {
    id: 'p36-q07',
    examQuestionNumber: 'Paper 36 • Q7',
    sessionId: 's04',
    sourcePaper: 'paper36',
    title: 'Two Dice Showing Different Numbers',
    difficulty: 'Core',
    images: [],
    prompt:
      'A fair 6-sided die is rolled twice. What is the probability that the two rolls show **different** numbers? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.83$ (exact $\\frac{5}{6} \\approx 0.8333$; enter `83`)',
    steps: [
      {
        title: 'Count all 36 equally likely pairs (or subtract the 6 doubles)',
        content:
          'Rolling a die twice creates $6 \\times 6 = 36$ equally likely outcomes $(d_1, d_2)$. Only $6$ of them are matching doubles: $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$.\nSo $36 - 6 = 30$ pairs have two **different** numbers!',
      },
      {
        title: 'Alternative one-line check & decimal rounding',
        content:
          'No matter what the first roll lands on, $5$ out of the $6$ numbers on the second roll are different from it:\n$$P(\\text{different}) = \\frac{30}{36} = \\frac{5}{6} \\approx 0.8333$$\nRounded to 2 decimal places: `0.83` (enter `83`).',
      },
    ],
    tags: ['probability', 'dice', 'complement'],
  },
  {
    id: 'p36-q08',
    examQuestionNumber: 'Paper 36 • Q8',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Two Dice: Intersection & Union (1st < 3 and Doubles)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A fair 6-sided die is rolled twice. Let $A$ be the event that the **first roll is strictly less than $3$**, and let $B$ be the event that **both rolls show the same number** (doubles).\n\nDetermine:\n1. $P(A \\cap B)$ rounded to two decimal places (`0,0[ ]`)\n2. $P(A \\cup B)$ rounded to two decimal places (`0,[ ]`)',
    wiseFlowFormatHint: 'Two integers: after 0,0[ ] for P(A ∩ B) and after 0,[ ] for P(A ∪ B)',
    finalAnswer: '$P(A \\cap B) = 0.06$ (box: `6`), $P(A \\cup B) = 0.44$ (box: `44`)',
    steps: [
      {
        title: 'List the favorable outcomes for A, B, and A ∩ B out of 36',
        content:
          '- **Event $A$** (1st roll $\\in \\{1, 2\\}$, 2nd roll anything $1\\text{–}6$): $2 \\times 6 = 12$ outcomes, so $P(A) = \\frac{12}{36}$.\n- **Event $B$** (doubles): $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$ — $6$ outcomes, so $P(B) = \\frac{6}{36}$.\n- **Overlap $A \\cap B$** (1st roll $< 3$ AND doubles): just $(1,1)$ and $(2,2)$ — **$2$** outcomes!',
      },
      {
        title: 'Compute P(A ∩ B)',
        content:
          '$$P(A \\cap B) = \\frac{2}{36} = \\frac{1}{18} \\approx 0.0556 \\approx 0.06$$\nIn WiseFlow `0,0[ ]`, enter `6`.',
      },
      {
        title: 'Use Inclusion–Exclusion for P(A ∪ B)',
        content:
          'Subtract the $2$ overlapping doubles so they are not counted twice:\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = \\frac{12}{36} + \\frac{6}{36} - \\frac{2}{36} = \\frac{16}{36} = \\frac{4}{9} \\approx 0.4444 \\approx 0.44$$\nIn WiseFlow `0,[ ]`, enter `44`.',
      },
    ],
    tags: ['dice', 'inclusion-exclusion', 'union', 'intersection'],
  },
  {
    id: 'p36-q09',
    examQuestionNumber: 'Paper 36 • Q9',
    sessionId: 's04',
    sourcePaper: 'paper36',
    title: 'Mixed-Role Committee: 3 Officers + 2 Ordinary Members',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A board of $5$ people is to be formed from $15$ candidates. The board must consist of a **chair**, a **vice-chair**, a **secretary**, and **$2$ ordinary members** (with no special role). In how many different ways can the board be formed?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$180{,}180$',
    steps: [
      {
        title: 'Stage 1: Assign the 3 distinct titled roles (order matters!)',
        content:
          'Since Chair, Vice-Chair, and Secretary are different jobs:\n- Chair: $15$ choices\n- Vice-Chair: $14$ remaining choices\n- Secretary: $13$ remaining choices\nWays to pick the 3 officers $= 15 \\times 14 \\times 13 = 2{,}730$.',
      },
      {
        title: 'Stage 2: Choose 2 ordinary members from the remaining 12 (order does NOT matter)',
        content:
          'The remaining $2$ seats are identical ordinary member spots, so use combinations $\\binom{12}{2}$:\n$$\\binom{12}{2} = \\frac{12 \\times 11}{2 \\times 1} = 66$$',
      },
      {
        title: 'Multiply the stages together',
        content:
          '$$2{,}730 \\times 66 = 180{,}180$$\n*(Double check another way: pick all 5 board members first $\\binom{15}{5} = 3{,}003$, then pick 3 officers among those 5 in $5\\times 4\\times 3 = 60$ ways: $3{,}003 \\times 60 = 180{,}180$!)*',
      },
    ],
    tags: ['combinatorics', 'permutations', 'combinations'],
  },
  {
    id: 'p36-q10',
    examQuestionNumber: 'Paper 36 • Q10',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Logarithm Power Rule: log(11⁶⁶)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Use logarithm rules to find the missing integer in the identity below:\n\n$$\\log(11^{66}) = \\square \\cdot \\log(11)$$',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$66$',
    steps: [
      {
        title: 'Recall the Logarithm Power Rule',
        content:
          'Whenever you take the logarithm of a power, the exponent drops straight down in front as a multiplier:\n$$\\log_b(a^k) = k \\cdot \\log_b(a)$$',
      },
      {
        title: 'Apply it to log(11⁶⁶)',
        content:
          'Here $a = 11$ and $k = 66$, so:\n$$\\log(11^{66}) = 66 \\cdot \\log(11)$$\nMissing box value: `66`.',
      },
    ],
    tags: ['logarithms', 'power-rule'],
  },
  {
    id: 'p36-q11',
    examQuestionNumber: 'Paper 36 • Q11',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Union of Disjoint Dice Events (2nd Odd vs Both Even)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A fair 6-sided die is rolled twice. Let $A$ be the event that the **second roll is odd**, and let $B$ be the event that **both rolls are even**.\n\nWhat is $P(A \\cup B)$? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.75$ (exact $\\frac{3}{4}$; enter `75`)',
    steps: [
      {
        title: 'Check if A and B can ever happen at the same time',
        content:
          'If **both rolls are even** ($B$), then the second roll MUST be even—so the second roll CANNOT be odd ($A$)! That means $A$ and $B$ are **disjoint (mutually exclusive)**: $P(A \\cap B) = 0$.',
      },
      {
        title: 'Count the outcomes in A and B separately out of 36',
        content:
          '- **Event $A$** (1st roll anything $1\\text{–}6$, 2nd roll $\\in \\{1, 3, 5\\}$): $6 \\times 3 = 18$ outcomes $\\implies P(A) = \\frac{18}{36}$.\n- **Event $B$** (both rolls $\\in \\{2, 4, 6\\}$): $3 \\times 3 = 9$ outcomes $\\implies P(B) = \\frac{9}{36}$.',
      },
      {
        title: 'Add them (zero overlap to subtract!)',
        content:
          '$$P(A \\cup B) = \\frac{18}{36} + \\frac{9}{36} - 0 = \\frac{27}{36} = \\frac{3}{4} = 0.75$$\nEnter `75`.',
      },
    ],
    tags: ['dice', 'mutually-exclusive', 'union'],
  },
  {
    id: 'p36-q12',
    examQuestionNumber: 'Paper 36 • Q12',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Range of an Inverse Rational Function',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let $f(x) = \\dfrac{102}{6x - 24} + 76$ (defined on its maximal real domain). What is the **range** of the inverse function $f^{-1}$? Fill in the missing integer:\n\n$$\\text{Range of } f^{-1}:\\; \\mathbb{R} \\setminus \\{\\square\\}$$',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$\\mathbb{R} \\setminus \\{4\\}$ (box: `4`)',
    steps: [
      {
        title: 'Use the Inverse Input–Output Swap Rule (saves 3 minutes!)',
        content:
          'An inverse function $f^{-1}$ swaps inputs (**domain**) and outputs (**range**). That means:\n$$\\text{Range}(f^{-1}) = \\text{Domain}(f)$$\nSo we do NOT even need to compute the formula for $f^{-1}$—we just ask what $x$ breaks $f(x)$!',
      },
      {
        title: 'Find the domain of f(x) by checking the denominator',
        content:
          'Never divide by zero! Set the denominator equal to $0$:\n$$6x - 24 = 0 \\implies 6x = 24 \\implies x = 4$$\nSo $\\text{Domain}(f) = \\mathbb{R} \\setminus \\{4\\}$, which means $\\text{Range}(f^{-1}) = \\mathbb{R} \\setminus \\{4\\}$.',
      },
      {
        title: 'Watch out for the 76 trap (sanity check)',
        content:
          'Notice `76` is excluded from the **range of $f$** (hence the *domain* of $f^{-1}$), NOT the range of $f^{-1}$! Solving for $f^{-1}(x) = \\frac{17}{x - 76} + 4$ confirms that $f^{-1}(x)$ can never equal `4`. Box: `4`.',
      },
    ],
    tags: ['inverse-function', 'domain', 'range'],
  },
  {
    id: 'p36-q13',
    examQuestionNumber: 'Paper 36 • Q13',
    sessionId: 's03',
    sourcePaper: 'paper36',
    title: '7-Bit Binary Strings Ending in 000',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let $A$ be the set of all $7$-bit binary numbers (strings of $7$ bits `0` or `1`, allowing leading zeros), and let $B$ be the set of all binary numbers ending in `000`. Find $|A \\cap B|$, the number of elements in $A \\cap B$.',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$16$',
    steps: [
      {
        title: 'Describe what a string in A ∩ B looks like',
        content:
          'To belong to **both** $A$ and $B$, a string must:\n1. Have $7$ bits in total (in $A$), AND\n2. Have its last $3$ bits fixed as `000` (in $B$).\nSo every element looks like: `_ _ _ _ 0 0 0`.',
      },
      {
        title: 'Count the free bit slots using the Multiplication Rule',
        content:
          'Only the first $7 - 3 = 4$ slots are free to choose, and each slot has $2$ choices (`0` or `1`):\n$$|A \\cap B| = 2 \\times 2 \\times 2 \\times 2 = 2^4 = 16$$',
      },
    ],
    tags: ['sets', 'binary-strings', 'counting'],
  },
  {
    id: 'p36-q14',
    examQuestionNumber: 'Paper 36 • Q14',
    sessionId: 's04',
    sourcePaper: 'paper36',
    title: 'Random Web Ad Design (Independent Choices)',
    difficulty: 'Core',
    images: [],
    prompt:
      'A web advertisement is randomly assembled by independently picking one option from each category: **$3$ colors** (red, green, blue), **$3$ fonts**, **$4$ sizes**, **$3$ images**, and **$5$ phrases**.\n\nWhat is the probability that the generated ad is **not blue** AND **not the smallest size**? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.50$ (exact $\\frac{1}{2}$; enter `50`)',
    steps: [
      {
        title: 'Ignore irrelevant categories and find each probability separately',
        content:
          'Fonts, images, and phrases can be anything (probability $1$). For the two conditions:\n- **Not blue:** $2$ out of $3$ colors (red or green) work $\\implies P(\\text{not blue}) = \\frac{2}{3}$.\n- **Not smallest size:** $3$ out of $4$ sizes work $\\implies P(\\text{not smallest}) = \\frac{3}{4}$.',
      },
      {
        title: 'Multiply because the choices are independent',
        content:
          '$$P(\\text{not blue AND not smallest}) = \\frac{2}{3} \\times \\frac{3}{4} = \\frac{6}{12} = \\frac{1}{2} = 0.50$$\nEnter `50`.',
      },
    ],
    tags: ['independent-events', 'probability'],
  },
  {
    id: 'p36-q15',
    examQuestionNumber: 'Paper 36 • Q15',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Bayes’ Theorem: Spam Filter ("free")',
    difficulty: 'Hard',
    images: [],
    prompt:
      'In an email inbox, **$25\\%$** of all messages are spam. The word `"free"` appears in **$50\\%$** of spam messages and in **$4\\%$** of valid (non-spam) messages.\n\nIf an incoming email contains the word `"free"`, what is the probability that it is **valid**? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.19$ (exact $\\frac{6}{31} \\approx 0.1935$; enter `19`)',
    steps: [
      {
        title: 'Picture 1,000 real emails (no memorizing messy formulas!)',
        content:
          'Imagine **$1{,}000$** incoming emails:\n- **$25\\%$ are spam** ($250$ emails): $50\\%$ of them have `"free"` $= 0.50 \\times 250 =$ **$125$ spam emails with `"free"`**.\n- **$75\\%$ are valid** ($750$ emails): $4\\%$ of them have `"free"` $= 0.04 \\times 750 =$ **$30$ valid emails with `"free"`**.',
      },
      {
        title: 'Divide valid-with-"free" by total-with-"free"',
        content:
          'Altogether there are $30 + 125 = 155$ emails containing `"free"`, and $30$ of those are valid:\n$$P(\\text{Valid} \\mid \\text{free}) = \\frac{30}{155} = \\frac{6}{31} \\approx 0.1935$$\n*(Bayes check: $\\frac{0.04 \\times 0.75}{0.04 \\times 0.75 + 0.50 \\times 0.25} = \\frac{0.03}{0.155} \\approx 0.1935$.)*',
      },
      {
        title: 'Round to two decimal places',
        content:
          'Look at the 3rd decimal digit (`3 < 5`), so `0.1935` rounds to `0.19`. Enter `19`.',
      },
    ],
    tags: ['bayes', 'conditional-probability', 'spam-filter'],
  },
  {
    id: 'p36-q16',
    examQuestionNumber: 'Paper 36 • Q16',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Find Missing Constant from Log Graph Crossing (2, 0)',
    difficulty: 'Medium',
    images: [],
    visual: 'p36-log-graph',
    prompt:
      'Consider the logarithmic function $f$ shown in the graph below. Determine the missing positive integer in the formula for $f$:\n\n$$f(x) = \\log\\!\\left(\\frac{3x + 2}{\\square}\\right)$$',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$8$',
    steps: [
      {
        title: 'Read the x-intercept (where the curve crosses y = 0)',
        content:
          'Look at where the red curve crosses the horizontal $x$-axis ($y = 0$): it passes straight through **$(2, 0)$**, meaning $f(2) = 0$.',
      },
      {
        title: 'Use the golden rule: log(1) = 0',
        content:
          'For ANY logarithm, $\\log(\\text{inside}) = 0$ ONLY when $\\text{inside} = 1$ (since $10^0 = 1$). So when $x = 2$, the fraction inside must equal $1$!',
      },
      {
        title: 'Solve for the missing denominator',
        content:
          'Plug $x = 2$ into the fraction and set it equal to $1$:\n$$\\frac{3(2) + 2}{\\square} = 1 \\implies \\frac{6 + 2}{\\square} = 1 \\implies \\frac{8}{\\square} = 1 \\implies \\square = 8$$\n*(Sanity check: at $x = 0$, $\\log_{10}(2/8) = \\log_{10}(0.25) \\approx -0.60$, matching the graph just below $-0.5$!)*',
      },
    ],
    tags: ['logarithms', 'graph-reading'],
  },
  {
    id: 'p36-q17',
    examQuestionNumber: 'Paper 36 • Q17',
    sessionId: 's04',
    sourcePaper: 'paper36',
    title: 'Three Independent Validations ("At Least One" Shortcut)',
    difficulty: 'Hard',
    images: [],
    prompt:
      'A production item needs to pass three independent validations to be approved. Each validation consists of two independent tests, and **at least one** test must pass to pass that validation:\n\n- **Validation 1:** $P(T_1) = 0.8$, $P(T_2) = 0.7$\n- **Validation 2:** $P(T_1) = 0.85$, $P(T_2) = 0.8$\n- **Validation 3:** $P(T_1) = 0.55$, $P(T_2) = 0.65$\n\nWhat is the probability that all three validations are passed? State your answer as an integer between $0$ and $99$ supplying two decimal precision, correctly rounded off (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.77$ (exact $0.7681915$; enter `77`)',
    steps: [
      {
        title: 'Use "1 − P(both fail)" for each validation',
        content:
          '"At least one passes" is the exact opposite of **both fail**:\n- **Validation 1:** Fail probs are $0.2$ and $0.3 \\implies P(V_1) = 1 - (0.2)(0.3) = 1 - 0.06 = 0.94$.\n- **Validation 2:** Fail probs are $0.15$ and $0.2 \\implies P(V_2) = 1 - (0.15)(0.2) = 1 - 0.03 = 0.97$.\n- **Validation 3:** Fail probs are $0.45$ and $0.35 \\implies P(V_3) = 1 - (0.45)(0.35) = 1 - 0.1575 = 0.8425$.',
      },
      {
        title: 'Multiply all three validation probabilities',
        content:
          'Since V1, V2, and V3 are independent and ALL three must pass:\n$$P(\\text{approved}) = 0.94 \\times 0.97 \\times 0.8425 = 0.7681915$$',
      },
      {
        title: 'Round to two decimal places',
        content:
          'Since the 3rd decimal digit is `8` ($\\ge 5$), round `0.76819...` up to `0.77`. Enter `77`.',
      },
    ],
    tags: ['independent-events', 'complement-rule'],
  },
  {
    id: 'p36-q18',
    examQuestionNumber: 'Paper 36 • Q18',
    sessionId: 's05',
    sourcePaper: 'paper36',
    title: 'Law of Total Probability: Doctor Visits & Health Issues',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Suppose $60\\%$ of Danes go to the doctor regularly, and $40\\%$ of those have **no** health issues during the following year. Of the remaining Danes, only $5\\%$ have **no** health issues during the following year.\n\nWhat is the probability that a randomly chosen Dane **will have health issues** in the following year? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0,[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0," / "0." (two decimal places)',
    finalAnswer: '$0.74$ (enter `74`)',
    steps: [
      {
        title: 'Flip each group’s "no issues" percentage into a "HAS issues" percentage',
        content:
          '- **Group 1 (Regular doctor = $0.60$):** $40\\%$ have *no* issues $\\implies 100\\% - 40\\% = 60\\%$ ($0.60$) **have issues**.\n- **Group 2 (Remaining = $0.40$):** $5\\%$ have *no* issues $\\implies 100\\% - 5\\% = 95\\%$ ($0.95$) **have issues**.',
      },
      {
        title: 'Combine the two branches with the Law of Total Probability',
        content:
          '$$P(\\text{health issues}) = (0.60 \\times 0.60) + (0.40 \\times 0.95) = 0.36 + 0.38 = 0.74$$\n*(Quick check via complement: $P(\\text{no issues}) = 0.60(0.40) + 0.40(0.05) = 0.26$, and $1 - 0.26 = 0.74$.)*\nEnter `74`.',
      },
    ],
    tags: ['total-probability', 'complement'],
  },
  {
    id: 'p36-q19',
    examQuestionNumber: 'Paper 36 • Q19',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Solve Linear Equation 4x − 3 = 6x − 9',
    difficulty: 'Core',
    images: [],
    prompt:
      'Isolate $x$ in the equation below. State your answer as an integer:\n\n$$4x - 3 = 6x - 9$$',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$x = 3$',
    steps: [
      {
        title: 'Collect all x terms on one side',
        content:
          'Subtract $4x$ from both sides:\n$$-3 = 6x - 4x - 9 \\implies -3 = 2x - 9$$',
      },
      {
        title: 'Collect constants on the other side and divide',
        content:
          'Add $9$ to both sides: $-3 + 9 = 2x \\implies 6 = 2x$.\nDivide by $2$: $x = 3$.\n*(Check: $4(3) - 3 = 9$ and $6(3) - 9 = 9$!)*',
      },
    ],
    tags: ['linear-equations', 'algebra'],
  },
  {
    id: 'p36-q20',
    examQuestionNumber: 'Paper 36 • Q20',
    sessionId: 's01',
    sourcePaper: 'paper36',
    title: 'Combine Algebraic Fractions over Common Denominator',
    difficulty: 'Core',
    images: [],
    prompt:
      'Reduce the sum of fractions below and determine the missing integer factor:\n\n$$\\frac{1}{a - b} + \\frac{1}{a + b} = \\frac{a}{a^2 - b^2} \\cdot \\square$$',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$2$',
    steps: [
      {
        title: 'Find the common denominator using Difference of Squares',
        content:
          'The two bottoms are $(a - b)$ and $(a + b)$. Multiplying them gives:\n$$(a - b)(a + b) = a^2 - b^2$$',
      },
      {
        title: 'Add the two numerators over the common denominator',
        content:
          'Multiply the first fraction by $\\frac{a+b}{a+b}$ and the second by $\\frac{a-b}{a-b}$:\n$$\\frac{a + b}{a^2 - b^2} + \\frac{a - b}{a^2 - b^2} = \\frac{(a + b) + (a - b)}{a^2 - b^2} = \\frac{2a}{a^2 - b^2} = \\frac{a}{a^2 - b^2} \\cdot 2$$\nMissing integer: `2`.',
      },
    ],
    tags: ['algebraic-fractions', 'difference-of-squares'],
  },
  {
    id: 'p36-q21',
    examQuestionNumber: 'Paper 36 • Q21',
    sessionId: 's02',
    sourcePaper: 'paper36',
    title: 'Mixed-Base Addition (Hex + Binary) in Binary',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Compute $2A_{16} + 11010_2$ and state your answer in **binary** (digits `0` and `1` only).',
    wiseFlowFormatHint: 'Binary string (no spaces or subscript)',
    finalAnswer: '$1000100_2$ (`1000100`)',
    steps: [
      {
        title: 'Convert both numbers to decimal (or directly to binary!)',
        content:
          '- $2A_{16} = 2\\cdot 16^1 + 10\\cdot 16^0 = 32 + 10 = 42_{10}$.\n- $11010_2 = 16 + 8 + 0 + 2 + 0 = 26_{10}$.',
      },
      {
        title: 'Add them in decimal: 42 + 26 = 68',
        content:
          'Total in decimal $= 42 + 26 = 68_{10}$.',
      },
      {
        title: 'Convert 68 to binary using powers of 2 (64, 32, 16, 8, 4, 2, 1)',
        content:
          '$68 = 64 + 4 = 1(64) + 0(32) + 0(16) + 0(8) + 1(4) + 0(2) + 0(1) = \\mathbf{1000100_2}$.\n*(4-bit shortcut check: $2A_{16} = 101010_2$, and $101010_2 + 11010_2 = 1000100_2$.)*',
      },
    ],
    tags: ['hexadecimal', 'binary', 'addition'],
  },
  {
    id: 'p36-q23',
    examQuestionNumber: 'Paper 36 • Q23',
    sessionId: 's02',
    sourcePaper: 'paper36',
    title: 'Hexadecimal Addition with Carrying (12A₁₆ + 37₁₆)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Compute $12A_{16} + 37_{16}$ and state your answer in **hexadecimal**.',
    wiseFlowFormatHint: 'Hexadecimal digits (0–9, A–F)',
    finalAnswer: '$161_{16}$ (`161`)',
    steps: [
      {
        title: 'Add column by column from right to left (carry every time a column reaches 16!)',
        content:
          '- **Right ($16^0$) column:** $A + 7 = 10 + 7 = 17$. Since $17 = 1\\times 16 + 1$, write **`1`** and carry **`1`** to the next column!\n- **Middle ($16^1$) column:** $2 + 3 + 1\\text{ (carry)} = 6$. Write **`6`**.\n- **Left ($16^2$) column:** $1 + 0 = 1$. Write **`1`**.',
      },
      {
        title: 'Read the result and double-check in decimal',
        content:
          'Result: `161` ($161_{16}$).\nDecimal check: $12A_{16} = 256 + 32 + 10 = 298$, $37_{16} = 48 + 7 = 55$, and $298 + 55 = 353 = 256 + 96 + 1 = 161_{16}$.',
      },
    ],
    tags: ['hexadecimal', 'addition'],
  },
  {
    id: 'p36-q24',
    examQuestionNumber: 'Paper 36 • Q24',
    sessionId: 's03',
    sourcePaper: 'paper36',
    title: 'Intersection of Three Set-Builder Sets',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the three sets:\n$$A = \\{n \\in \\mathbb{Z} \\mid n \\text{ is even}\\}, \\quad B = \\{n \\in \\mathbb{N} \\mid n < 18\\}, \\quad C = \\{n \\in \\mathbb{Z} \\mid n > 3\\}$$\nHow many elements are in the intersection $A \\cap B \\cap C$?',
    wiseFlowFormatHint: 'Non-negative integer',
    finalAnswer: '$7$ ($\\{4, 6, 8, 10, 12, 14, 16\\}$)',
    steps: [
      {
        title: 'Translate each set rule into plain English',
        content:
          '- $A$: even integers ($\\dots, -2, 0, 2, 4, 6, \\dots$)\n- $B$: natural numbers strictly less than $18$ (so integers $\\le 17$ and $\\ge 0$ or $1$)\n- $C$: integers strictly greater than $3$ (so $n \\ge 4$)',
      },
      {
        title: 'List all integers that satisfy ALL three rules',
        content:
          'Combine $n > 3$ and $n < 18$ with "$n$ is even":\n$$A \\cap B \\cap C = \\{4,\\; 6,\\; 8,\\; 10,\\; 12,\\; 14,\\; 16\\}$$\nCount them carefully: **$7$** elements.',
      },
    ],
    tags: ['set-builder', 'intersection', 'cardinality'],
  },
  {
    id: 'p36-q25',
    examQuestionNumber: 'Paper 36 • Q25',
    sessionId: 's03',
    sourcePaper: 'paper36',
    title: 'Three-Circle Venn Diagram: |(A ∩ B) ∪ C|',
    difficulty: 'Medium',
    images: [],
    visual: 'q13-three-venn',
    prompt:
      'The Venn diagram below shows the elements in the sets $A$, $B$, and $C$. How many elements are in the set $(A \\cap B) \\cup C$?',
    wiseFlowFormatHint: 'Non-negative integer',
    finalAnswer: '$9$ ($\\{b, g, h, i, j, k, l, m, n\\}$)',
    steps: [
      {
        title: 'Find the inner overlap A ∩ B first',
        content:
          'Look at where circles $A$ and $B$ overlap: it holds **`b, g, h`**.',
      },
      {
        title: 'Union (combine) with everything inside circle C',
        content:
          'Circle $C$ contains **`g, h, i, j, k, l, m, n`** ($8$ letters). Putting $(A \\cap B)$ together with $C$ adds only one new letter (`b`, since `g` and `h` are already in $C$):\n$$(A \\cap B) \\cup C = \\{b, g, h, i, j, k, l, m, n\\}$$\nCount them: $1 + 8 =$ **$9$** elements!',
      },
    ],
    tags: ['venn-diagram', 'union', 'intersection'],
  },
  {
    id: 'p36-q26',
    examQuestionNumber: 'Paper 36 • Q26',
    sessionId: 's07',
    sourcePaper: 'paper36',
    title: 'Identify Reduced Row Echelon Form (8 Matrices A–H)',
    difficulty: 'Core',
    images: [],
    prompt:
      'For each of the 8 matrices **A** through **H** below, state whether it is in **Reduced Row Echelon Form (RREF)** or **Not RREF**:\n\n| Matrix | Entries |\n|---|---|\n| **A** | $\\begin{bmatrix}1 & 0 & 1 & 3\\\\ 0 & 1 & 2 & 0\\\\ 0 & 0 & 0 & 0\\end{bmatrix}$ |\n| **B** | $\\begin{bmatrix}1 & 0 & 0 & 2\\\\ 0 & 1 & 0 & -1\\\\ 0 & 0 & 1 & 0\\end{bmatrix}$ |\n| **C** | $\\begin{bmatrix}1 & 0 & 0 & 1\\\\ 0 & 1 & 0 & -2\\\\ 0 & 0 & 0 & 0\\\\ 0 & 0 & 1 & 1\\end{bmatrix}$ |\n| **D** | $\\begin{bmatrix}0 & 1 & 0 & 2\\\\ 1 & 0 & 1 & 3\\\\ 0 & 0 & 0 & 1\\end{bmatrix}$ |\n| **E** | $\\begin{bmatrix}1 & 1 & 0\\\\ 0 & 0 & 1\\end{bmatrix}$ |\n| **F** | $\\begin{bmatrix}1 & 0 & 0\\\\ 0 & 1 & 0\\\\ 0 & 0 & 1\\end{bmatrix}$ |\n| **G** | $\\begin{bmatrix}1 & 0 & 2\\\\ 0 & 1 & 3\\end{bmatrix}$ |\n| **H** | $\\begin{bmatrix}1 & 2 & 3 & 0\\\\ 0 & 1 & 4 & 0\\\\ 0 & 0 & 1 & 0\\end{bmatrix}$ |',
    wiseFlowFormatHint: '8 choices (RREF vs Not RREF for A–H)',
    finalAnswer:
      'A: **RREF**, B: **RREF**, C: **Not RREF**, D: **Not RREF**, E: **RREF**, F: **RREF**, G: **RREF**, H: **Not RREF**',
    steps: [
      {
        title: 'Recall the 5-item RREF checklist',
        content:
          '1. All-zero rows sit at the very bottom.\n2. Each row’s first nonzero entry (pivot) steps strictly to the **right** of the row above it.\n3. Every pivot equals **`1`**.\n4. Only **`0`s** below every pivot.\n5. Only **`0`s** above every pivot (a pivot `1` is the ONLY nonzero number in its column!).',
      },
      {
        title: 'Check the five matrices that pass: A, B, E, F, G',
        content:
          '- **A:** Zero row at bottom; pivots `1` in cols 1 & 2 have all `0`s above and below (cols 3 & 4 aren’t pivot columns, so `1, 3, 2` are totally fine!) $\\implies$ **RREF**.\n- **B:** Diagonal pivots `1` in cols 1, 2, 3 with zeros above & below $\\implies$ **RREF**.\n- **E:** Pivots `1` in cols 1 & 3 with zeros above & below (col 2 has no pivot, so `1` in row 1 col 2 is fine!) $\\implies$ **RREF**.\n- **F:** Identity matrix $I_3$ $\\implies$ **RREF**.\n- **G:** Pivots `1` in cols 1 & 2 with zeros above & below $\\implies$ **RREF**.',
      },
      {
        title: 'Spot why C, D, and H fail: Not RREF',
        content:
          '- **C:** All-zero Row 3 sits **above** nonzero Row 4 `[0 0 1 1]` $\\implies$ **Not RREF**.\n- **D:** Row 2’s pivot (col 1) steps **left** of Row 1’s pivot (col 2) $\\implies$ **Not RREF**.\n- **H:** It is in Echelon Form, NOT Reduced Echelon Form, because `2`, `3`, and `4` sit **above** the leading `1`s in cols 2 & 3 $\\implies$ **Not RREF**.',
      },
    ],
    tags: ['rref', 'echelon-form', 'pivots'],
  },
  {
    id: 'p36-q27',
    examQuestionNumber: 'Paper 36 • Q27',
    sessionId: 's08',
    sourcePaper: 'paper36',
    title: 'Linear Algebra True/False Statements (6 Concept Checks)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Determine whether each statement **A** through **F** is **True** or **False**:\n\n- **A.** Any set of vectors containing the zero vector $\\mathbf{0}$ is linearly independent.\n- **B.** The product of a $3 \\times 2$ matrix and a $2 \\times 5$ matrix is a $5 \\times 3$ matrix.\n- **C.** Two parallel nonzero vectors in $\\mathbb{R}^3$ span a plane.\n- **D.** An inconsistent linear system has no solutions.\n- **E.** If the coefficient matrix of a linear system has a row of zeros, the system is necessarily inconsistent.\n- **F.** If three vectors in $\\mathbb{R}^3$ are linearly dependent, then at least one of them is a linear combination of the other two.',
    wiseFlowFormatHint: 'True or False for each statement A–F',
    finalAnswer:
      'A: **False**, B: **False**, C: **False**, D: **True**, E: **False**, F: **True**',
    steps: [
      {
        title: 'Statements A, B, C → False',
        content:
          '- **A (False):** Any set containing $\\mathbf{0}$ is ALWAYS linearly **dependent** (you can take $1\\cdot\\mathbf{0} + 0\\cdot\\mathbf{v}_2 + \\cdots = \\mathbf{0}$).\n- **B (False):** $(3\\times 2)(2\\times 5)$ produces a **$3 \\times 5$** matrix (outer dimensions in order: rows of first $\\times$ columns of second), not $5 \\times 3$.\n- **C (False):** Parallel vectors point along the same line! Any combination $a\\mathbf{v} + b(k\\mathbf{v}) = (a + bk)\\mathbf{v}$ only reaches a **1D line**, never a 2D plane.',
      },
      {
        title: 'Statements D, E, F → True, False, True',
        content:
          '- **D (True):** By definition, *inconsistent* means the equations contradict each other and have **no solutions**.\n- **E (False):** A zero row in the coefficient matrix only gives no solution if the right-hand side is nonzero ($0 = b\\neq 0$). If the right-hand side is $0$ ($0 = 0$), the system can still be consistent!\n- **F (True):** Linear dependence means $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + c_3\\mathbf{v}_3 = \\mathbf{0}$ with at least one $c_i \\neq 0$, so you can solve for $\\mathbf{v}_i$ as a combination of the other two.',
      },
    ],
    tags: ['linear-independence', 'span', 'consistency', 'matrix-dimensions'],
  },
  {
    id: 'p36-q28',
    examQuestionNumber: 'Paper 36 • Q28',
    sessionId: 's06',
    sourcePaper: 'paper36',
    title: 'Quartiles, IQR & Mild vs Extreme Outlier Classification',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the sorted dataset of $11$ observations:\n\n`120, 150, 180, 200, 220, 250, 280, 300, 350, 400, 1200`\n\nUse the book’s method (when $n$ is odd, exclude the overall median before finding $Q_1$ as the median of the lower half and $Q_3$ as the median of the upper half). An observation is a **mild outlier** if it exceeds $Q_3 + 1.5\\cdot IQR$ (up to $Q_3 + 3\\cdot IQR$) and an **extreme outlier** if it exceeds $Q_3 + 3\\cdot IQR$.\n\na. Find $Q_1$, $Q_3$, and $IQR$.\nb. Classify the value `1200` (not an outlier / mild outlier / extreme outlier).',
    wiseFlowFormatHint: 'Integers for Q1, Q3, IQR + classification (Not outlier / Mild / Extreme)',
    finalAnswer: '(a) $Q_1 = 180$, $Q_3 = 350$, $IQR = 170$; (b) **Extreme outlier** ($1200 > 860$)',
    steps: [
      {
        title: 'Split the 11 sorted numbers around the middle value (250)',
        content:
          'With $n = 11$ (odd), the 6th value **`250`** is the overall median. Exclude it so both halves have 5 numbers:\n- **Lower half (5 values):** `120, 150, 180, 200, 220` $\\implies$ middle is **$Q_1 = 180$**.\n- **Upper half (5 values):** `280, 300, 350, 400, 1200` $\\implies$ middle is **$Q_3 = 350$**.\n- **$IQR = Q_3 - Q_1 = 350 - 180 = 170$**.',
      },
      {
        title: 'Compute the Mild (1.5×IQR) and Extreme (3×IQR) upper fences',
        content:
          '- **Mild upper fence:** $Q_3 + 1.5\\cdot IQR = 350 + 1.5(170) = 350 + 255 = 605$.\n- **Extreme upper fence:** $Q_3 + 3\\cdot IQR = 350 + 3(170) = 350 + 510 = \\mathbf{860}$.\nSince $1200 > 860$, the observation `1200` is an **Extreme outlier**.',
      },
    ],
    tags: ['quartiles', 'iqr', 'outliers'],
  },
  {
    id: 'p36-q29',
    examQuestionNumber: 'Paper 36 • Q29',
    sessionId: 's09',
    sourcePaper: 'paper36',
    title: 'SymPy Matrix Product Size & Entry c₂₁',
    difficulty: 'Core',
    images: [],
    prompt:
      'Consider the following Python code using SymPy:\n```python\nimport sympy as sp\nA = sp.Matrix([[1, 7, 0], [2, 0, 1], [1, 1, 1]])\nB = sp.Matrix([[2, 3], [0, 1], [2, -1]])\nC = A * B\n```\na. What are the dimensions (rows $\\times$ columns) of $C$?\nb. Using standard 1-based math indexing ($c_{ij}$ = row $i$, column $j$), determine the entry $c_{21}$.',
    wiseFlowFormatHint: 'Dimensions (rows × cols) and integer entry c₂₁',
    finalAnswer: '(a) **$3 \\times 2$**; (b) $c_{21} = 6$',
    steps: [
      {
        title: 'Part (a): Match the inner dimensions and read the outer dimensions',
        content:
          '- $A$ has $3$ rows and $3$ columns ($3 \\times 3$).\n- $B$ has $3$ rows and $2$ columns ($3 \\times 2$).\nSince the inner numbers match ($3 = 3$), the product $C = AB$ has the outer dimensions: **$3 \\times 2$**.',
      },
      {
        title: 'Part (b): Compute c₂₁ = (Row 2 of A) · (Col 1 of B)',
        content:
          'Watch out: $c_{21}$ uses 1-based math numbering (Row **2**, Col **1**), NOT Python’s 0-based `C[2, 1]`!\n- Row 2 of $A$: `[2, 0, 1]`\n- Col 1 of $B$: `[2, 0, 2]^T`\n$$c_{21} = 2(2) + 0(0) + 1(2) = 4 + 0 + 2 = 6$$',
      },
    ],
    tags: ['matrix-multiplication', 'sympy', 'dimensions'],
  },
];
