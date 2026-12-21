import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS_PAPER_64: PracticeProblem[] = [
  {
    id: 'p64-q01',
    examQuestionNumber: 'Paper 64 • Q1',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Solve Radical Function Equation',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $f$ be the function\n$$f(x) = \\frac{\\sqrt{x+3}}{4} + 8$$\nFind $x$ such that $f(x) = 9$. State your answer as a positive integer.',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$x = 13$',
    steps: [
      {
        title: 'Set the formula equal to 9',
        content:
          'We want the input $x$ that makes the output $9$, so write:\n$$\\frac{\\sqrt{x+3}}{4} + 8 = 9$$',
      },
      {
        title: 'Peel away the outside numbers step by step',
        content:
          '1. Subtract $8$ from both sides: $\\frac{\\sqrt{x+3}}{4} = 9 - 8 = 1$.\n2. Multiply both sides by $4$ to clear the fraction: $\\sqrt{x+3} = 1 \\times 4 = 4$.',
      },
      {
        title: 'Square both sides and solve for x',
        content:
          'Square both sides to undo the square root:\n$$x + 3 = 4^2 = 16 \\implies x = 16 - 3 = 13$$\nQuick check: $\\frac{\\sqrt{13+3}}{4} + 8 = \\frac{4}{4} + 8 = 1 + 8 = 9$.',
      },
    ],
    tags: ['equations', 'radicals'],
  },
  {
    id: 'p64-q02',
    examQuestionNumber: 'Paper 64 • Q2',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Domain of Rational Function (x² − 4)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let\n$$f(x) = \\frac{16x^2 + x}{x^2 - 4}$$\nWhich numbers are not included in the domain of $f$? Note the minus sign is pre-printed before the first box:\n\n$$\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{-\\square,\\; \\square\\}$$',
    wiseFlowFormatHint: 'Two positive integers (minus sign pre-printed on first box)',
    finalAnswer: '$\\mathbb{R} \\setminus \\{-2, 2\\}$ (boxes: `2`, `2`)',
    steps: [
      {
        title: 'Focus ONLY on the denominator (bottom of the fraction)',
        content:
          'The top ($16x^2 + x$) works for every real number. For a fraction, the ONLY rule is: **never divide by zero**! So set the denominator equal to $0$:\n$$x^2 - 4 = 0$$',
      },
      {
        title: 'Find both values that make the bottom zero',
        content:
          '$$x^2 = 4 \\implies x = 2 \\text{ or } x = -2$$\n*(Check: $(-2)^2 - 4 = 4 - 4 = 0$, and $2^2 - 4 = 0$.)*',
      },
      {
        title: 'Fill the WiseFlow boxes carefully',
        content:
          'Because the template already prints `{-□, □}`, the minus sign is already there! Enter `2` in the first box and `2` in the second box to get $\\mathbb{R} \\setminus \\{-2, 2\\}$.',
      },
    ],
    tags: ['domain', 'rational-functions'],
  },
  {
    id: 'p64-q03',
    examQuestionNumber: 'Paper 64 • Q3',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Range of Shifted Rational Function',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the function\n$$g(x) = \\frac{3}{-2x + 6} + 4$$\nDetermine the range (image) of $g$. Fill in the missing integer:\n\n$$\\text{Range of } g:\\; \\mathbb{R} \\setminus \\{\\square\\}$$',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$\\mathbb{R} \\setminus \\{4\\}$ (box: `4`)',
    steps: [
      {
        title: 'Remember what "range" means',
        content:
          'The **domain** asks which $x$ inputs are allowed. The **range** asks which $y$ outputs are possible! Here we ask: *is there any output number $g(x)$ can NEVER produce?*',
      },
      {
        title: 'Ask whether the fraction part can ever equal 0',
        content:
          'Look at $\\frac{3}{-2x+6}$. Since the numerator is $3$ (not $0$), dividing $3$ by any real number can **NEVER** equal $0$!\n$$\\frac{3}{-2x + 6} \\neq 0$$',
      },
      {
        title: 'Add 4 to find the forbidden output',
        content:
          'Because the fraction can never be $0$, adding $4$ means $g(x)$ can never hit $0 + 4 = 4$:\n$$g(x) = \\frac{3}{-2x + 6} + 4 \\neq 4$$\nFor any other value $y \\neq 4$, you can solve $\\frac{3}{-2x+6} = y - 4$ for $x$. So the range is $\\mathbb{R} \\setminus \\{4\\}$ (`4`).',
      },
    ],
    tags: ['range', 'rational-functions', 'asymptotes'],
  },
  {
    id: 'p64-q04',
    examQuestionNumber: 'Paper 64 • Q4',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Domain with Quadratic Denominator',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let\n$$f(x) = \\frac{2^x}{x^2 - 9x + 18} + 8$$\nWhich numbers are excluded from the domain of $f$? Enter the two integers in **ascending order**:\n\n$$\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{\\square,\\; \\square\\}$$',
    wiseFlowFormatHint: 'Two integers in ascending order',
    finalAnswer: '$\\mathbb{R} \\setminus \\{3, 6\\}$ (boxes: `3`, `6`)',
    steps: [
      {
        title: 'Ignore the safe parts (2ˣ and +8)',
        content:
          'An exponential like $2^x$ is defined for every real $x$, and adding $8$ never breaks anything. Only the denominator $x^2 - 9x + 18$ can cause division by zero.',
      },
      {
        title: 'Factor the quadratic denominator x² − 9x + 18 = 0',
        content:
          'Look for two numbers that **multiply** to $+18$ and **add** to $-9$:\n$-3$ and $-6$ work! Check: $(-3)(-6) = 18$ and $(-3) + (-6) = -9$.\n$$x^2 - 9x + 18 = (x - 3)(x - 6) = 0$$',
      },
      {
        title: 'Read off the excluded numbers in ascending order',
        content:
          'Setting each factor to $0$ gives $x = 3$ and $x = 6$. In ascending order, the boxes are `3`, `6`.',
      },
    ],
    tags: ['domain', 'factoring', 'rational-functions'],
  },
  {
    id: 'p64-q05',
    examQuestionNumber: 'Paper 64 • Q5',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Composite Function (f ∘ g)(3) with Logarithm',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let $f(x) = \\frac{1}{x} + x$ and $g(x) = \\log_3(x)$. Evaluate $(f \\circ g)(3)$. State your answer as an integer.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$2$',
    steps: [
      {
        title: 'Rewrite (f ∘ g)(3) as f(g(3)) — inside out!',
        content:
          'The circle $\\circ$ means **plug the right function into the left function**:\n$$(f \\circ g)(3) = f\\bigl(g(3)\\bigr)$$\nFirst compute the inside value $g(3)$, then plug that answer into $f$.',
      },
      {
        title: 'Evaluate the inside function g(3) = log₃(3)',
        content:
          '$\\log_3(3)$ asks: *"3 to what power equals 3?"* Since $3^1 = 3$, we get $g(3) = 1$.',
      },
      {
        title: 'Feed that result into f(x)',
        content:
          'Now plug $1$ into $f(x) = \\frac{1}{x} + x$:\n$$f(1) = \\frac{1}{1} + 1 = 1 + 1 = 2$$',
      },
    ],
    tags: ['composite-functions', 'logarithms'],
  },
  {
    id: 'p64-q06',
    examQuestionNumber: 'Paper 64 • Q6',
    sessionId: 's01',
    sourcePaper: 'paper64',
    title: 'Composite Function (h ∘ g)(0) with Rational Functions',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Let $h(x) = \\frac{1}{x + 8}$ and $g(x) = \\frac{x}{x - 7}$. Evaluate $(h \\circ g)(0)$ and enter the missing denominator:\n\n$$(h \\circ g)(0) = \\frac{1}{\\square}$$',
    wiseFlowFormatHint: 'Positive integer (1/ is pre-printed)',
    finalAnswer: '$\\frac{1}{8}$ (box: `8`)',
    steps: [
      {
        title: 'Start with the inside function g(0)',
        content:
          '$(h \\circ g)(0) = h\\bigl(g(0)\\bigr)$. Plug $x = 0$ into $g(x) = \\frac{x}{x - 7}$:\n$$g(0) = \\frac{0}{0 - 7} = \\frac{0}{-7} = 0$$\n*(Zero in the top of a fraction is completely legal and equals $0$!)*',
      },
      {
        title: 'Plug g(0) = 0 into the outside function h',
        content:
          'Now compute $h(0)$ using $h(x) = \\frac{1}{x + 8}$:\n$$h(0) = \\frac{1}{0 + 8} = \\frac{1}{8}$$\nSince `1/` is already printed, enter `8`.',
      },
    ],
    tags: ['composite-functions', 'rational-functions'],
  },
  {
    id: 'p64-q07',
    examQuestionNumber: 'Paper 64 • Q7',
    sessionId: 's02',
    sourcePaper: 'paper64',
    title: 'Convert Decimal 68 to Binary',
    difficulty: 'Core',
    images: [],
    prompt:
      'Convert the decimal number $68_{10}$ to binary. Write only the binary digits (`0`s and `1`s).',
    wiseFlowFormatHint: 'Binary string (0s and 1s, no subscript)',
    finalAnswer: '$1000100_2$ (`1000100`)',
    steps: [
      {
        title: 'List powers of 2 up to 68',
        content:
          'The powers of $2$ are:\n- $2^6 = 64$\n- $2^5 = 32$\n- $2^4 = 16$\n- $2^3 = 8$\n- $2^2 = 4$\n- $2^1 = 2$\n- $2^0 = 1$',
      },
      {
        title: 'Pick the largest powers that add up to 68',
        content:
          'Start with $68$:\n- Does $64$ fit? Yes! ($1$ in $2^6$). Leftover: $68 - 64 = 4$.\n- Does $32, 16, 8$ fit into $4$? No (`0, 0, 0`).\n- Does $4$ fit? Yes! ($1$ in $2^2$). Leftover: $4 - 4 = 0$.\n- Remaining spots ($2, 1$): `0, 0`.',
      },
      {
        title: 'Read the bits from left (2⁶) to right (2⁰)',
        content:
          '$$68 = 1(64) + 0(32) + 0(16) + 0(8) + 1(4) + 0(2) + 0(1) = 1000100_2$$',
      },
    ],
    tags: ['binary', 'conversion'],
  },
  {
    id: 'p64-q08a',
    examQuestionNumber: 'Paper 64 • Q8a',
    sessionId: 's02',
    sourcePaper: 'paper64',
    title: '15-Bit Binary to Hexadecimal (Pad Leading Zero)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Convert the binary number $101010111010100_2$ to hexadecimal (using capital letters A–F).',
    wiseFlowFormatHint: 'Capital hex digits A–F',
    finalAnswer: '$\\text{55D4}_{16}$ (`55D4`)',
    steps: [
      {
        title: 'Count the bits and pad with a leading 0 on the LEFT',
        content:
          'Count carefully: `101010111010100` has **15** bits (NOT 16!).\nAlways group by 4 **starting from the right**. Since the leftmost group only has 3 bits (`101`), put one extra `0` in front on the left (`0101`) so every group has 4 bits:\n$$0101 \\;\\mid\\; 0101 \\;\\mid\\; 1101 \\;\\mid\\; 0100$$',
      },
      {
        title: 'Turn each 4-bit chunk (weights 8, 4, 2, 1) into 1 hex digit',
        content:
          '- `0101` $= 0(8) + 1(4) + 0(2) + 1(1) = 5$\n- `0101` $= 4 + 1 = 5$\n- `1101` $= 8 + 4 + 0 + 1 = 13$. Since `A=10, B=11, C=12, D=13`, that is **D**.\n- `0100` $= 4$',
      },
      {
        title: 'Combine left to right',
        content: 'Putting the four digits together gives `55D4`.',
      },
    ],
    tags: ['binary', 'hexadecimal', 'conversion'],
  },
  {
    id: 'p64-q08b',
    examQuestionNumber: 'Paper 64 • Q8b',
    sessionId: 's02',
    sourcePaper: 'paper64',
    title: 'Hexadecimal Expansion Fill-in (1308₁₆)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Fill in the missing values in the expression below so that it converts the hexadecimal number $1308_{16}$ to the decimal number $4872_{10}$:\n\n$$3\\times 16^{\\square} + \\square\\times 16^3 + \\square\\times 16^0 + \\square\\times 16^1$$',
    wiseFlowFormatHint: 'Four integers (note: terms are scrambled out of order)',
    finalAnswer: 'Boxes: `2`, `1`, `8`, `0`',
    steps: [
      {
        title: 'Write 1308₁₆ in standard right-to-left order first',
        content:
          'From right ($16^0$) to left ($16^3$), the digits of `1308` belong with:\n- `8` $\\to 16^0$\n- `0` $\\to 16^1$\n- `3` $\\to 16^2$\n- `1` $\\to 16^3$\nSo the standard expansion is $1\\times 16^3 + 3\\times 16^2 + 0\\times 16^1 + 8\\times 16^0$.',
      },
      {
        title: 'Match each scrambled slot carefully',
        content:
          '- $3 \\times 16^{\\square}$: digit `3` belongs with $16^2$ $\\implies$ Box 1 = `2`\n- $\\square \\times 16^3$: the $16^3$ digit is `1` $\\implies$ Box 2 = `1`\n- $\\square \\times 16^0$: the $16^0$ digit is `8` $\\implies$ Box 3 = `8`\n- $\\square \\times 16^1$: the $16^1$ digit is `0` $\\implies$ Box 4 = `0`',
      },
      {
        title: 'Verify the sum equals 4872',
        content: '$3(256) + 1(4096) + 8(1) + 0(16) = 768 + 4096 + 8 + 0 = 4872$.',
      },
    ],
    tags: ['hexadecimal', 'positional-notation'],
  },
  {
    id: 'p64-q10',
    examQuestionNumber: 'Paper 64 • Q10',
    sessionId: 's02',
    sourcePaper: 'paper64',
    title: 'Binary × Hexadecimal Product in Decimal',
    difficulty: 'Core',
    images: [],
    prompt:
      'What is $111_2 \\times E_{16}$ in decimal? Write your answer as an integer between $0$ and $99$.',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$98$',
    steps: [
      {
        title: 'Convert both numbers to decimal first',
        content:
          '- $111_2$ uses place values `4, 2, 1`: $1(4) + 1(2) + 1(1) = 7$.\n- In hex, `A=10, B=11, C=12, D=13, E=14`, so $E_{16} = 14$.',
      },
      {
        title: 'Multiply in decimal',
        content: '$7 \\times 14 = 7(10 + 4) = 70 + 28 = 98$.',
      },
    ],
    tags: ['binary', 'hexadecimal', 'arithmetic'],
  },
  {
    id: 'p64-q11a',
    examQuestionNumber: 'Paper 64 • Q11a',
    sessionId: 's04',
    sourcePaper: 'paper64',
    title: 'Fair Die Rolled 3 Times ("At Least One Odd")',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A fair 6-sided die is rolled $3$ times. What is the probability of rolling **at least one** odd number? State your answer as an integer between $0$ and $99$ supplying two decimal precision, correctly rounded (`0.[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after pre-printed 0.',
    finalAnswer: '$0.88$ (exact $\\frac{7}{8} = 0.875$, enter `88`)',
    steps: [
      {
        title: 'Flip "at least one odd" using the Complement Rule',
        content:
          'Counting 1 odd, 2 odds, or 3 odds directly takes extra work. Instead, use the golden shortcut:\n$$P(\\text{at least one odd}) = 1 - P(\\text{ALL } 3 \\text{ rolls are even})$$',
      },
      {
        title: 'Compute the chance that all 3 independent rolls are even',
        content:
          'On a fair 6-sided die, three faces are even (`2, 4, 6`) out of six, so $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$.\nSince all 3 rolls are independent:\n$$P(\\text{all } 3 \\text{ even}) = \\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{2} = \\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8} = 0.125$$',
      },
      {
        title: 'Subtract from 1 and round to 2 decimal places',
        content:
          '$$P(\\text{at least one odd}) = 1 - 0.125 = 0.875$$\nRounding `0.875` to two decimal places gives `0.88`. Since `0.` is pre-printed, enter `88`.',
      },
    ],
    tags: ['complement-rule', 'dice', 'probability'],
  },
  {
    id: 'p64-q11b',
    examQuestionNumber: 'Paper 64 • Q11b',
    sessionId: 's04',
    sourcePaper: 'paper64',
    title: '11-Digit Code Probability as Power of 10',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A verification code is chosen uniformly at random from all $11$-digit numbers (using digits $0$–$9$, where repeats and leading zeros are allowed). Exactly $100\\text{ million}$ ($10^8$) of these $11$-digit numbers are valid.\n\nWrite the probability that a randomly chosen $11$-digit number is valid in the form $10^{-\\square}$ by entering the missing positive integer exponent.',
    wiseFlowFormatHint: 'Positive integer exponent after 10^-',
    finalAnswer: '$10^{-3}$ (exponent box: `3`)',
    steps: [
      {
        title: 'Count ALL possible 11-digit codes',
        content:
          'Each of the $11$ digit slots has $10$ choices (`0` through `9`), so by the Multiplication Rule:\n$$\\text{Total codes} = 10 \\times 10 \\times \\dots \\times 10 = 10^{11}$$',
      },
      {
        title: 'Divide valid codes by total codes using exponent rules',
        content:
          'There are $100\\text{ million} = 100 \\times 10^6 = 10^8$ valid codes:\n$$P(\\text{valid}) = \\frac{10^8}{10^{11}} = 10^{8 - 11} = 10^{-3}$$\nBecause the minus sign in $10^{-\\square}$ is already printed, enter `3`.',
      },
    ],
    tags: ['counting', 'probability', 'exponents'],
  },
  {
    id: 'p64-q13',
    examQuestionNumber: 'Paper 64 • Q13',
    sessionId: 's05',
    sourcePaper: 'paper64',
    title: '3×3 Contingency Table, Conditional Probabilities & Independence',
    difficulty: 'Hard',
    images: [],
    prompt:
      'A survey of $478$ students asked for their top priority (`Grades`, `Learning`, or `Social`) and their living area (`Rural`, `Suburban`, or `Urban`). You are given the following clues:\n- $149$ students live in a **Rural** area, and $50$ of them prioritize **Learning**.\n- $247$ students prioritize **Grades**, and $103$ of them live in an **Urban** area.\n- $141$ students prioritize **Learning**, and $42$ of them live in a **Suburban** area.\n- $178$ students live in an **Urban** area.\n- $30$ more **Suburban** students prioritize **Grades** than **Rural** students who prioritize **Grades**.\n\na. Fill out the complete $3\\times 3$ contingency table (with row and column totals).\nb. Find $P(\\text{Suburban} \\cap \\text{Social})$ (round to 2 decimal places).\nc. Find $P(\\text{Suburban} \\mid \\text{Social})$ (round to 2 decimal places).\nd. Find $P(\\text{Social} \\mid \\text{Suburban})$ (round to 2 decimal places).\ne. Are prioritizing **Grades** and living in a **Rural** area independent events?\n- **A.** No — they are not independent, because $P(\\text{Grades} \\mid \\text{Rural}) = \\frac{57}{149} \\neq P(\\text{Grades}) = \\frac{247}{478}$.\n- **B.** Yes — they are independent, because $P(\\text{Grades} \\cap \\text{Rural}) > 0$.\n- **C.** Yes — they are independent, because $P(\\text{Grades} \\mid \\text{Rural}) = P(\\text{Grades})$.\n- **D.** No — they are not independent, because Grades and Rural are mutually exclusive.',
    wiseFlowFormatHint:
      '9 table counts + 3 probabilities to 2 decimals (0.05, 0.24, 0.15) + MCQ Option A',
    finalAnswer:
      '(a) Grades `[57, 87, 103]`, Learning `[50, 42, 49]`, Social `[42, 22, 26]`; (b) $0.05$; (c) $0.24$; (d) $0.15$; (e) **Option A**',
    steps: [
      {
        title: 'Part (a): Find the missing column and row totals first',
        content:
          '- **Suburban total:** $478 - 149 - 178 = 151$.\n- **Social total:** $478 - 247 - 141 = 90$.',
      },
      {
        title: 'Part (a): Solve the Grades row using the "30 more" clue',
        content:
          'Together, Rural Grades ($R$) and Suburban Grades ($S$) make up the non-Urban part of the $247$ Grades students:\n$$R + S = 247 - 103 = 144$$\nSince $S = R + 30$, plug that in: $R + (R + 30) = 144 \\implies 2R = 114 \\implies R = 57$ and $S = 57 + 30 = 87$.',
      },
      {
        title: 'Part (a): Fill the Learning and Social rows by subtraction',
        content:
          '- **Urban Learning:** $141 - 50 - 42 = 49$.\n- **Social row** (column total minus Grades minus Learning): Rural $= 149 - 57 - 50 = 42$, Suburban $= 151 - 87 - 42 = 22$, Urban $= 178 - 103 - 49 = 26$.\n\n| Priority / Area | Rural | Suburban | Urban | Total |\n|---|---|---|---|---|\n| **Grades** | 57 | 87 | 103 | 247 |\n| **Learning** | 50 | 42 | 49 | 141 |\n| **Social** | 42 | 22 | 26 | 90 |\n| **Total** | 149 | 151 | 178 | 478 |',
      },
      {
        title: 'Parts (b), (c), (d): Read the right denominators carefully!',
        content:
          '- **(b) Joint probability** $P(\\text{Suburban} \\cap \\text{Social})$: divide by **everyone** ($478$): $\\frac{22}{478} \\approx 0.0460 \\to \\mathbf{0.05}$.\n- **(c) Conditional** $P(\\text{Suburban} \\mid \\text{Social})$: zoom ONLY into the **Social row** ($90$): $\\frac{22}{90} \\approx 0.2444 \\to \\mathbf{0.24}$.\n- **(d) Conditional** $P(\\text{Social} \\mid \\text{Suburban})$: zoom ONLY into the **Suburban column** ($151$): $\\frac{22}{151} \\approx 0.1457 \\to \\mathbf{0.15}$.',
      },
      {
        title: 'Part (e): Test statistical independence',
        content:
          'Two events are independent ONLY if knowing one does NOT change the chance of the other ($P(\\text{Grades} \\mid \\text{Rural}) = P(\\text{Grades})$).\nHere $P(\\text{Grades} \\mid \\text{Rural}) = \\frac{57}{149} \\approx 0.383$, whereas overall $P(\\text{Grades}) = \\frac{247}{478} \\approx 0.517$. Since $0.383 \\neq 0.517$, they are **NOT independent** $\\implies$ **Option A**.',
      },
    ],
    tags: ['contingency-table', 'conditional-probability', 'independence'],
  },
  {
    id: 'p64-q14',
    examQuestionNumber: 'Paper 64 • Q14',
    sessionId: 's05',
    sourcePaper: 'paper64',
    title: "Total Probability & Bayes' Theorem",
    difficulty: 'Medium',
    images: [],
    prompt:
      'Suppose events $A$ and $B$ satisfy $P(B \\mid A) = 0.3$, $P(A) = 0.9$, and $P(B \\mid A^c) = 0.5$.\n\na. Compute $P(B)$ (exact 2-decimal number).\nb. Compute $P(A \\mid B)$ (round to 4 decimal places using a dot `.`).',
    wiseFlowFormatHint: 'Decimals with dot separator (0.32 and 0.8438)',
    finalAnswer: '(a) $P(B) = 0.32$; (b) $P(A \\mid B) = 0.8438$ (exact $\\frac{27}{32} = 0.84375$)',
    steps: [
      {
        title: 'Part (a): Split into A and Aᶜ using the Law of Total Probability',
        content:
          'First find $P(A^c) = 1 - P(A) = 1 - 0.9 = 0.1$. Now add the two ways $B$ can happen:\n$$P(B) = P(B \\mid A)P(A) + P(B \\mid A^c)P(A^c) = (0.3)(0.9) + (0.5)(0.1) = 0.27 + 0.05 = 0.32$$\n*(Picture 100 trials: 90 are in $A$, of which $30\\%$ = 27 are in $B$; 10 are in $A^c$, of which $50\\%$ = 5 are in $B$. Total in $B$ = $27 + 5 = 32$ out of $100$ = $0.32$!)*',
      },
      {
        title: "Part (b): Flip the conditional using Bayes' Theorem",
        content:
          'Out of the $0.32$ share inside $B$, the slice that came from $A$ is $P(A \\cap B) = 0.27$:\n$$P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)} = \\frac{0.27}{0.32} = \\frac{27}{32} = 0.84375$$\nRounded to 4 decimal places, the 5th digit `5` rounds `0.84375` up to `0.8438`.',
      },
    ],
    tags: ['total-probability', 'bayes'],
  },
  {
    id: 'p64-q15',
    examQuestionNumber: 'Paper 64 • Q15',
    sessionId: 's05',
    sourcePaper: 'paper64',
    title: 'Two Dice: First Odd & Doubles (Intersection and Union)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'You roll two fair 6-sided dice. Let $A$ be the event that the **first** die shows an odd number, and let $B$ be the event that both dice show the **same** number (doubles).\n\n1. Find $P(A \\cap B)$, rounded to two decimal places in WiseFlow format `0,0[ ]`.\n2. Find $P(A \\cup B)$, rounded to two decimal places in WiseFlow format `0,[ ]`.',
    wiseFlowFormatHint: 'Two decimals: 0.08 (enter 8 in 0,0[]) and 0.58 (enter 58 in 0,[])',
    finalAnswer: '$P(A \\cap B) = 0.08$ (box `8` in `0,0[]`), $P(A \\cup B) = 0.58$ (box `58` in `0,[]`)',
    steps: [
      {
        title: 'List the 36 outcomes and count A and B',
        content:
          'Rolling two dice gives $6 \\times 6 = 36$ equally likely pairs.\n- **Event $A$ (1st die is 1, 3, or 5):** $3 \\times 6 = 18$ pairs.\n- **Event $B$ (doubles):** $\\{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\\}$ = $6$ pairs.',
      },
      {
        title: 'Find P(A ∩ B) — first is odd AND both are the same',
        content:
          'Which doubles start with an odd number? Only **3 pairs**: $(1,1), (3,3), (5,5)$.\n$$P(A \\cap B) = \\frac{3}{36} = \\frac{1}{12} \\approx 0.0833$$\nRounded to 2 decimals: `0.08` (in `0,0[ ]`, enter `8`).',
      },
      {
        title: 'Find P(A ∪ B) using Inclusion–Exclusion (do not double count!)',
        content:
          '$$|A \\cup B| = |A| + |B| - |A \\cap B| = 18 + 6 - 3 = 21$$\n$$P(A \\cup B) = \\frac{21}{36} = \\frac{7}{12} \\approx 0.5833$$\nRounded to 2 decimals: `0.58` (in `0,[ ]`, enter `58`).',
      },
    ],
    tags: ['dice', 'inclusion-exclusion', 'probability'],
  },
  {
    id: 'p64-q16',
    examQuestionNumber: 'Paper 64 • Q16',
    sessionId: 's03',
    sourcePaper: 'paper64',
    title: 'Set Difference with Modulo Condition',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $A = \\{a \\in \\mathbb{N} \\mid 0 < a \\le 120\\}$ and $B = \\{b \\in \\mathbb{N} \\mid b \\equiv 0 \\pmod{2}\\}$. How many elements are in the set $A - B$?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$60$',
    steps: [
      {
        title: 'Translate both sets into plain English',
        content:
          '- $A = \\{1, 2, 3, \\dots, 120\\}$ contains all $120$ counting numbers from $1$ up to $120$.\n- $b \\equiv 0 \\pmod{2}$ means *"when you divide $b$ by $2$, the remainder is $0$"* — that is just the set of **even** numbers $\\{0, 2, 4, 6, \\dots\\}$.',
      },
      {
        title: 'Remove B from A and count what remains',
        content:
          '$A - B$ means *"start with $\\{1, 2, \\dots, 120\\}$ and throw away every even number"*. What is left? All the **odd** numbers from $1$ to $119$:\n$$A - B = \\{1, 3, 5, \\dots, 119\\}$$\nSince half of $120$ consecutive integers are odd, $|A - B| = \\frac{120}{2} = 60$.',
      },
    ],
    tags: ['set-difference', 'modulo', 'cardinality'],
  },
  {
    id: 'p64-q17',
    examQuestionNumber: 'Paper 64 • Q17',
    sessionId: 's03',
    sourcePaper: 'paper64',
    title: 'Three-Set Intersection Size',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the three sets:\n- $A = \\{n \\in \\mathbb{Z} \\mid n \\text{ is even}\\}$\n- $B = \\{n \\in \\mathbb{N} \\mid n < 22\\}$\n- $C = \\{n \\in \\mathbb{N} \\mid n > 5\\}$\n\nHow many elements are in $A \\cap B \\cap C$?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$8$',
    steps: [
      {
        title: 'Combine the three rules using AND (∩)',
        content:
          'An integer $n$ belongs to $A \\cap B \\cap C$ only if it passes **all three** checks:\n1. $n \\in C$: $n > 5$ (starts at $6$)\n2. $n \\in B$: $n < 22$ (stops at $21$)\n3. $n \\in A$: $n$ is even',
      },
      {
        title: 'List the qualifying numbers and count them',
        content:
          'The even integers strictly between $5$ and $22$ are:\n$$\\{6, 8, 10, 12, 14, 16, 18, 20\\}$$\nCount them carefully: there are **8** elements.',
      },
    ],
    tags: ['set-intersection', 'cardinality'],
  },
  {
    id: 'p64-q18',
    examQuestionNumber: 'Paper 64 • Q18',
    sessionId: 's03',
    sourcePaper: 'paper64',
    title: 'Three-Circle Venn Diagram: |(C − B) ∪ A|',
    difficulty: 'Medium',
    images: [],
    visual: 'q13-three-venn',
    prompt:
      'The Venn diagram below shows the sets $A$, $B$, and $C$. How many elements are in the set $(C - B) \\cup A$?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$9$ (elements: $\\{a, b, e, g, h, j, l, m, n\\}$)',
    steps: [
      {
        title: 'Step 1: Find C − B (inside C, outside B)',
        content:
          'Start with circle $C$ (`g, h, i, j, k, l, m, n`) and cross out everything that also sits inside circle $B$ (`g, h, i, k`).\nThat leaves: $C - B = \\{j, l, m, n\\}$.',
      },
      {
        title: 'Step 2: Take the union with circle A (∪ A)',
        content:
          'Circle $A$ contains $\\{a, b, e, g, h, j\\}$. Combine $(C - B)$ and $A$ without double-counting `j`:\n$$(C - B) \\cup A = \\{a, b, e, g, h, j, l, m, n\\}$$\nCount them: **9** elements!',
      },
    ],
    tags: ['venn-diagram', 'set-operations'],
  },
  {
    id: 'p64-q19',
    examQuestionNumber: 'Paper 64 • Q19',
    sessionId: 's03',
    sourcePaper: 'paper64',
    title: 'Three-Circle Venn Diagram: |B ∩ (A ∪ C)|',
    difficulty: 'Medium',
    images: [],
    visual: 'q13-three-venn',
    prompt:
      'The Venn diagram below shows the sets $A$, $B$, and $C$. How many elements are in the set $B \\cap (A \\cup C)$?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$5$ (elements: $\\{b, g, h, i, k\\}$)',
    steps: [
      {
        title: 'Translate B ∩ (A ∪ C) into plain English',
        content:
          'This asks: *"Look inside circle $B$. Which elements ALSO sit inside circle $A$ or circle $C$?"*\n*(Equivalently, take all of circle $B$ and ignore the "B-only" outer part `c, d, f`!)*',
      },
      {
        title: 'List and count the overlapping elements in B',
        content:
          '- Inside $B \\cap A$ only: `b`\n- Inside $B \\cap A \\cap C$: `g, h`\n- Inside $B \\cap C$ only: `i, k`\nTotal set: $\\{b, g, h, i, k\\}$ $\\implies$ **5** elements!',
      },
    ],
    tags: ['venn-diagram', 'set-operations'],
  },
  {
    id: 'p64-q20',
    examQuestionNumber: 'Paper 64 • Q20',
    sessionId: 's03',
    sourcePaper: 'paper64',
    title: 'Membership Table with ∩-Before-∪ Precedence',
    difficulty: 'Hard',
    images: [],
    prompt:
      'Let $A$, $B$, and $C$ be sets, and consider the set:\n$$(A \\cup B) \\cap C \\cup (A \\cup \\bar{B}) \\cap C$$\nRemember that intersection ($\\cap$) has higher precedence than union ($\\cup$). Fill in the membership table below (`0` = not in set, `1` = in set), read the last column top-to-bottom as an 8-bit binary number, and convert it to decimal:\n\n| $A$ | $B$ | $C$ | Result |\n|---|---|---|---|\n| 0 | 0 | 0 | |\n| 0 | 0 | 1 | |\n| 0 | 1 | 0 | |\n| 0 | 1 | 1 | |\n| 1 | 0 | 0 | |\n| 1 | 0 | 1 | |\n| 1 | 1 | 0 | |\n| 1 | 1 | 1 | |',
    wiseFlowFormatHint: 'Integer between 0 and 255',
    finalAnswer: '$85$ (binary `01010101`)',
    steps: [
      {
        title: 'Apply operator precedence (∩ binds tighter than ∪!)',
        content:
          'Just like multiplication goes before addition, $\\cap$ goes before $\\cup$:\n$$\\bigl((A \\cup B) \\cap C\\bigr) \\cup \\bigl((A \\cup \\bar{B}) \\cap C\\bigr)$$\nNotice BOTH sides are intersected with $C$! Whenever $C = 0$, both sides MUST be $0$, so the result is $0$.',
      },
      {
        title: 'Fill the 8 rows (or factor out ∩ C as a shortcut!)',
        content:
          'Whenever $C = 1$, either $B = 1$ (so the left side $(A \\cup B) \\cap C = 1$) OR $B = 0$ (so $\\bar{B} = 1$ and the right side $(A \\cup \\bar{B}) \\cap C = 1$)!\nAlgebraically: $\\bigl((A \\cup B) \\cup (A \\cup \\bar{B})\\bigr) \\cap C = (A \\cup B \\cup \\bar{B}) \\cap C = U \\cap C = C$.\n\n| $A$ | $B$ | $C$ | $(A \\cup B) \\cap C$ | $(A \\cup \\bar{B}) \\cap C$ | Result |\n|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 0 | **0** |\n| 0 | 0 | 1 | 0 | 1 | **1** |\n| 0 | 1 | 0 | 0 | 0 | **0** |\n| 0 | 1 | 1 | 1 | 0 | **1** |\n| 1 | 0 | 0 | 0 | 0 | **0** |\n| 1 | 0 | 1 | 1 | 1 | **1** |\n| 1 | 1 | 0 | 0 | 0 | **0** |\n| 1 | 1 | 1 | 1 | 1 | **1** |',
      },
      {
        title: 'Read top-to-bottom as binary and convert to decimal',
        content:
          'Reading down gives `01010101₂`:\n$$0(128) + 1(64) + 0(32) + 1(16) + 0(8) + 1(4) + 0(2) + 1(1) = 64 + 16 + 4 + 1 = 85$$',
      },
    ],
    tags: ['membership-table', 'set-identities', 'binary'],
  },
  {
    id: 'p64-q21',
    examQuestionNumber: 'Paper 64 • Q21',
    sessionId: 's09',
    sourcePaper: 'paper64',
    title: 'Invertible Matrix Theorem (6 True/False Implications)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $A$ be a square $n \\times n$ matrix. Decide whether each of the following $6$ implications is **True** or **False**:\n\n1. If $A$ is row-equivalent to the identity matrix $I_n$, then $A$ is invertible.\n2. If $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution $\\mathbf{x} = \\mathbf{0}$, then the rows of $A$ are linearly dependent.\n3. If $A$ has a pivot position in every row, then $A\\mathbf{x} = \\mathbf{b}$ is consistent for every $\\mathbf{b} \\in \\mathbb{R}^n$.\n4. If $A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$, then $A$ is not invertible.\n5. If the columns of $A$ span $\\mathbb{R}^n$, then $A\\mathbf{x} = \\mathbf{b}$ has at least one solution for every $\\mathbf{b} \\in \\mathbb{R}^n$.\n6. If $A$ is invertible, then the columns of $A$ are linearly independent.',
    wiseFlowFormatHint: 'Six True/False selections (e.g. T, F, T, F, T, T)',
    finalAnswer:
      '1: **True**, 2: **False**, 3: **True**, 4: **False**, 5: **True**, 6: **True**',
    steps: [
      {
        title: 'Remember the big idea of the Invertible Matrix Theorem (IMT)',
        content:
          'For a **square** $n \\times n$ matrix $A$, all "healthy/full-rank" properties are locked together—either **all** of them are true (so $A$ is invertible), or **all** of them are false (so $A$ is singular).',
      },
      {
        title: 'Check Statements 1, 2, and 3',
        content:
          '- **1 (True):** Row-equivalent to $I_n$ is on the IMT list $\\implies A$ is invertible.\n- **2 (False):** $A\\mathbf{x} = \\mathbf{0}$ having only the trivial solution means the columns *and* rows are linearly **independent** (not dependent!).\n- **3 (True):** A pivot in every row means no `[0 ... 0 | nonzero]` row can ever appear, so $A\\mathbf{x} = \\mathbf{b}$ is always consistent.',
      },
      {
        title: 'Check Statements 4, 5, and 6',
        content:
          '- **4 (False):** Having a unique solution for every $\\mathbf{b}$ means $A$ **IS** invertible (with $\\mathbf{x} = A^{-1}\\mathbf{b}$), not "not invertible"!\n- **5 (True):** Spanning $\\mathbb{R}^n$ literally means every $\\mathbf{b} \\in \\mathbb{R}^n$ can be built as a linear combination of the columns, so at least one solution always exists.\n- **6 (True):** Invertible $\\implies$ columns are linearly independent (by IMT).',
      },
    ],
    tags: ['invertible-matrix-theorem', 'pivots', 'linear-independence'],
  },
  {
    id: 'p64-q22',
    examQuestionNumber: 'Paper 64 • Q22',
    sessionId: 's07',
    sourcePaper: 'paper64',
    title: 'Classify 6 Augmented Matrices (Unique, Infinite, or Inconsistent)',
    difficulty: 'Core',
    images: [],
    prompt:
      'Each augmented matrix below is already in echelon form (representing a system in $x_1, x_2, x_3$). Classify each system **M1** through **M6** as having a **Unique solution**, **Infinitely many solutions**, or **Inconsistent** (no solution):\n\n**M1:**\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & -2 & 3 \\\\ 0 & 1 & 4 & -1 \\\\ 0 & 0 & 1 & 5 \\end{array}\\right]$$\n\n**M2:**\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 3 & 2 \\\\ 0 & 1 & 5 & 7 \\\\ 0 & 0 & 0 & 6 \\end{array}\\right]$$\n\n**M3:**\n$$\\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 4 \\\\ 0 & 1 & 3 & -2 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$\n\n**M4:**\n$$\\left[\\begin{array}{ccc|c} 1 & -2 & 0 & 1 \\\\ 0 & 1 & 4 & -3 \\\\ 0 & 0 & 0 & 0 \\end{array}\\right]$$\n\n**M5:**\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & -1 & 5 \\\\ 0 & 1 & 2 & -4 \\\\ 0 & 0 & 1 & 3 \\end{array}\\right]$$\n\n**M6:**\n$$\\left[\\begin{array}{ccc|c} 1 & -2 & 3 & 4 \\\\ 0 & 1 & 5 & -1 \\\\ 0 & 0 & 0 & 6 \\end{array}\\right]$$',
    wiseFlowFormatHint:
      'Six classifications (Unique, Inconsistent, Infinite, Infinite, Unique, Inconsistent)',
    finalAnswer:
      'M1: **Unique**, M2: **Inconsistent**, M3: **Infinitely many**, M4: **Infinitely many**, M5: **Unique**, M6: **Inconsistent**',
    steps: [
      {
        title: 'Look at the bottom row first — it gives the whole story!',
        content:
          '- Bottom row `[0 0 0 | nonzero]` means $0 = \\text{nonzero}$ (impossible!) $\\implies$ **Inconsistent**.\n- No contradiction AND a pivot in every variable column (3 pivots for 3 variables) $\\implies$ **Unique solution**.\n- No contradiction AND an all-zero bottom row `[0 0 0 | 0]` (missing a pivot in $x_3$, so $x_3$ is free) $\\implies$ **Infinitely many solutions**.',
      },
      {
        title: 'Classify M1 through M6',
        content:
          '- **M1:** Pivots in cols 1, 2, 3 (`1, 1, 1`), bottom row says $x_3 = 5$ $\\implies$ **Unique solution**.\n- **M2:** Bottom row says $0 = 6$ $\\implies$ **Inconsistent**.\n- **M3:** Bottom row is `[0 0 0 | 0]`, leaving $x_3$ free $\\implies$ **Infinitely many solutions**.\n- **M4:** Bottom row is `[0 0 0 | 0]`, leaving $x_3$ free $\\implies$ **Infinitely many solutions**.\n- **M5:** Pivots in cols 1, 2, 3 (`1, 1, 1`), bottom row says $x_3 = 3$ $\\implies$ **Unique solution**.\n- **M6:** Bottom row says $0 = 6$ $\\implies$ **Inconsistent**.',
      },
    ],
    tags: ['echelon-form', 'consistency', 'free-variables'],
  },
  {
    id: 'p64-q23',
    examQuestionNumber: 'Paper 64 • Q23',
    sessionId: 's10',
    sourcePaper: 'paper64',
    title: 'Derivative of 4/x at x = 2',
    difficulty: 'Core',
    images: [],
    prompt:
      'Given the function $f(x) = \\frac{4}{x}$, find the derivative $f\'(x)$ and calculate $f\'(2)$. Note the minus sign is pre-printed:\n\n$$f\'(2) = -\\square$$',
    wiseFlowFormatHint: 'Positive integer (minus sign is pre-printed)',
    finalAnswer: '$-1$ (box after minus: `1`)',
    steps: [
      {
        title: 'Rewrite 4/x as a negative power so you can use the Power Rule',
        content:
          'Remember $\\frac{1}{x} = x^{-1}$, so:\n$$f(x) = 4x^{-1}$$',
      },
      {
        title: 'Apply the Power Rule and plug in x = 2',
        content:
          'Bring down the $-1$ and subtract $1$ from the exponent ($-1 - 1 = -2$):\n$$f\'(x) = 4(-1)x^{-2} = -\\frac{4}{x^2}$$\nAt $x = 2$: $f\'(2) = -\\frac{4}{2^2} = -\\frac{4}{4} = -1$. Since the minus sign is pre-printed, enter `1`.',
      },
    ],
    tags: ['power-rule', 'derivatives'],
  },
  {
    id: 'p64-q24',
    examQuestionNumber: 'Paper 64 • Q24',
    sessionId: 's10',
    sourcePaper: 'paper64',
    title: 'Split Fraction Before Differentiating at x = 2',
    difficulty: 'Core',
    images: [],
    prompt:
      'Given the function\n$$f(x) = \\frac{x^3 + 4}{x}$$\nfind the derivative $f\'(x)$ and evaluate $f\'(2)$. State your answer as an integer.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$3$',
    steps: [
      {
        title: 'Split the fraction into two easy terms (avoid Quotient Rule!)',
        content:
          'Because the denominator is just a single term $x$, split the top over $x$:\n$$f(x) = \\frac{x^3}{x} + \\frac{4}{x} = x^2 + 4x^{-1}$$',
      },
      {
        title: 'Differentiate term by term and plug in x = 2',
        content:
          '$$f\'(x) = 2x - 4x^{-2} = 2x - \\frac{4}{x^2}$$\nPlug in $x = 2$:\n$$f\'(2) = 2(2) - \\frac{4}{2^2} = 4 - \\frac{4}{4} = 4 - 1 = 3$$',
      },
    ],
    tags: ['power-rule', 'derivatives', 'algebra-simplification'],
  },
  {
    id: 'p64-q25',
    examQuestionNumber: 'Paper 64 • Q25',
    sessionId: 's10',
    sourcePaper: 'paper64',
    title: 'Square Root Chain Rule Derivative at x = 4',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Given the function $f(x) = \\sqrt{4x + 9}$, find the derivative $f\'(x)$ and calculate $f\'(4)$. Enter the missing numerator:\n\n$$f\'(4) = \\frac{\\square}{5}$$',
    wiseFlowFormatHint: 'Integer numerator over pre-printed denominator 5',
    finalAnswer: '$\\frac{2}{5}$ (numerator box: `2`)',
    steps: [
      {
        title: 'Rewrite the square root as a 1/2 power',
        content: '$f(x) = (4x + 9)^{1/2}$.',
      },
      {
        title: 'Apply the Chain Rule (outside derivative × inside derivative)',
        content:
          '- Outside derivative of $(\\text{inside})^{1/2}$: $\\frac{1}{2}(\\text{inside})^{-1/2} = \\frac{1}{2\\sqrt{4x + 9}}$.\n- Inside derivative of $(4x + 9)$: $4$.\nMultiply them together:\n$$f\'(x) = \\frac{1}{2\\sqrt{4x + 9}} \\cdot 4 = \\frac{2}{\\sqrt{4x + 9}}$$',
      },
      {
        title: 'Plug in x = 4',
        content:
          '$$f\'(4) = \\frac{2}{\\sqrt{4(4) + 9}} = \\frac{2}{\\sqrt{25}} = \\frac{2}{5}$$\nSince denominator `5` is pre-printed, enter `2`.',
      },
    ],
    tags: ['chain-rule', 'radicals', 'derivatives'],
  },
  {
    id: 'p64-q26',
    examQuestionNumber: 'Paper 64 • Q26',
    sessionId: 's11',
    sourcePaper: 'paper64',
    title: 'Evaluate Gradient ∇f(3, 1) of 2xy²',
    difficulty: 'Core',
    images: [],
    prompt:
      'Let $f(x, y) = 2xy^2$. Evaluate the gradient $\\nabla f(3, 1)$:\n\n$$\\nabla f(3, 1) = (\\square,\\; \\square)$$',
    wiseFlowFormatHint: 'Two integers',
    finalAnswer: '$\\nabla f(3, 1) = (2, 12)$',
    steps: [
      {
        title: 'Find ∂f/∂x by pretending y is a frozen constant number',
        content:
          'In $f(x, y) = (2y^2)\\cdot x$, the whole factor $2y^2$ acts like a constant coefficient in front of $x$:\n$$\\frac{\\partial f}{\\partial x} = 2y^2$$',
      },
      {
        title: 'Find ∂f/∂y by pretending x is a frozen constant number',
        content:
          'In $f(x, y) = (2x)\\cdot y^2$, differentiate $y^2 \\to 2y$ while keeping $2x$ frozen:\n$$\\frac{\\partial f}{\\partial y} = 2x \\cdot 2y = 4xy$$',
      },
      {
        title: 'Plug in (x, y) = (3, 1)',
        content:
          '- First entry: $2(1)^2 = 2$.\n- Second entry: $4(3)(1) = 12$.\nSo $\\nabla f(3, 1) = (2, 12)$.',
      },
    ],
    tags: ['partial-derivatives', 'gradient'],
  },
  {
    id: 'p64-q27a',
    examQuestionNumber: 'Paper 64 • Q27a',
    sessionId: 's11',
    sourcePaper: 'paper64',
    title: 'Range of Two-Variable Rational-Radical Function',
    difficulty: 'Hard',
    images: [],
    prompt:
      'Consider the two-variable function\n$$f(x, y) = \\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$$\nDetermine the range of $f$ by filling in the lower endpoint:\n\n$$\\text{Range of } f:\\; [\\square,\\; \\infty)$$',
    wiseFlowFormatHint: 'Single positive integer',
    finalAnswer: '$[2, \\infty)$ (box: `2`)',
    steps: [
      {
        title: 'Find the min and max of the denominator √(81 − x² − 9y²)',
        content:
          'For the function to be real and defined, we need $81 - x^2 - 9y^2 > 0$.\nSince $x^2 \\ge 0$ and $9y^2 \\ge 0$, subtracting them can only shrink $81$. The **largest** value inside the root is $81$ (when $x = 0, y = 0$):\n$$0 < 81 - x^2 - 9y^2 \\le 81 \\implies 0 < \\sqrt{81 - x^2 - 9y^2} \\le 9$$',
      },
      {
        title: 'Remember: BIGGEST denominator gives SMALLEST fraction!',
        content:
          '- When the denominator reaches its maximum ($9$ at $(0, 0)$), $f$ hits its **minimum** value: $\\frac{18}{9} = 2$.\n- As $(x, y)$ gets closer to the ellipse $x^2 + 9y^2 = 81$, the denominator shrinks toward $0^+$, so $\\frac{18}{\\text{tiny positive}}$ grows without bound toward $+\\infty$.\nTherefore, the range is $[2, \\infty)$ (`2`).',
      },
    ],
    tags: ['multivariable', 'range', 'domain'],
  },
  {
    id: 'p64-q27b',
    examQuestionNumber: 'Paper 64 • Q27b',
    sessionId: 's09',
    sourcePaper: 'paper64',
    title: 'Determinant of X in Matrix Equation AX = BC (SymPy)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the matrices defined in Python using SymPy:\n```python\nfrom sympy import Matrix\nA = Matrix([[2, 0], [1, 3]])\nB = Matrix([[4, 1], [0, 2]])\nC = Matrix([[3, 0], [2, 1]])\n```\nSuppose a $2 \\times 2$ matrix $X$ satisfies $AX = BC$. Determine $\\det(X)$.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$4$',
    steps: [
      {
        title: 'Use the Determinant Product Rule (no matrix inverse needed!)',
        content:
          'Because $\\det(PQ) = \\det(P)\\det(Q)$, taking the determinant of both sides of $AX = BC$ gives:\n$$\\det(A)\\cdot \\det(X) = \\det(B)\\cdot \\det(C)$$',
      },
      {
        title: 'Compute each 2×2 determinant using ad − bc',
        content:
          '- $\\det(A) = (2)(3) - (0)(1) = 6$\n- $\\det(B) = (4)(2) - (1)(0) = 8$\n- $\\det(C) = (3)(1) - (0)(2) = 3$',
      },
      {
        title: 'Solve for det(X)',
        content:
          '$$6 \\cdot \\det(X) = 8 \\times 3 = 24 \\implies \\det(X) = \\frac{24}{6} = 4$$',
      },
    ],
    tags: ['determinant', 'matrix-equations', 'sympy'],
  },
  {
    id: 'p64-q29',
    examQuestionNumber: 'Paper 64 • Q29',
    sessionId: 's08',
    sourcePaper: 'paper64',
    title: 'Parameter k for Three Vectors to Span ℝ³',
    difficulty: 'Hard',
    images: [],
    prompt:
      'Consider the three vectors in $\\mathbb{R}^3$:\n$$\\mathbf{u} = \\begin{bmatrix} 1 \\\\ 3 \\\\ 0 \\end{bmatrix}, \\quad \\mathbf{v} = \\begin{bmatrix} 0 \\\\ -6 \\\\ -2 \\end{bmatrix}, \\quad \\mathbf{w} = \\begin{bmatrix} -2 \\\\ 3 \\\\ k - 2 \\end{bmatrix}$$\nThe set $\\{\\mathbf{u}, \\mathbf{v}, \\mathbf{w}\\}$ spans $\\mathbb{R}^3$ for all real values $k \\neq \\square$. Find the missing integer.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$k \\neq 5$ (box: `5`)',
    steps: [
      {
        title: 'Pack u, v, w as columns of a 3×3 matrix',
        content:
          'Three vectors in $\\mathbb{R}^3$ span all of $\\mathbb{R}^3$ if and only if the matrix $[\\mathbf{u}\\; \\mathbf{v}\\; \\mathbf{w}]$ has a pivot in **all 3 rows** (equivalently, $\\det \\neq 0$):\n$$M = \\begin{bmatrix} 1 & 0 & -2 \\\\ 3 & -6 & 3 \\\\ 0 & -2 & k - 2 \\end{bmatrix}$$',
      },
      {
        title: 'Row reduce to echelon form',
        content:
          '1. Zero out the `3` in Row 2 using $R_2 \\to R_2 - 3R_1$:\n   `[3, -6, 3] - [3, 0, -6] = [0, -6, 9]`.\n2. Clear the `-2` in Row 3 using $R_3 \\to 3R_3 - R_2$:\n   `[0, -6, 3(k - 2)] - [0, -6, 9] = [0, 0, 3k - 6 - 9] = [0, 0, 3k - 15]`.\nMatrix is now:\n$$\\begin{bmatrix} 1 & 0 & -2 \\\\ 0 & -6 & 9 \\\\ 0 & 0 & 3k - 15 \\end{bmatrix}$$',
      },
      {
        title: 'Require the 3rd pivot to be nonzero',
        content:
          'To get a pivot in Row 3, we need $3k - 15 \\neq 0 \\implies 3k \\neq 15 \\implies k \\neq 5$.\n*(Quick check with determinant: $\\det(M) = 1\\bigl(-6(k-2) + 6\\bigr) - 2(-6) = -6k + 30 \\neq 0 \\implies k \\neq 5$.)*',
      },
    ],
    tags: ['span', 'pivots', 'determinant'],
  },
  {
    id: 'p64-q30',
    examQuestionNumber: 'Paper 64 • Q30',
    sessionId: 's09',
    sourcePaper: 'paper64',
    title: 'Parameter a Making a 3×3 SymPy Matrix Singular',
    difficulty: 'Hard',
    images: [],
    prompt:
      'Consider the matrix $B$ defined in Python using SymPy:\n```python\nfrom sympy import Matrix, symbols\na = symbols(\'a\')\nB = Matrix([[1, 2, 1], [2, 1, a], [0, 4, a + 1]])\n```\nFor which value of $a$ is $B$ singular (not invertible)? State your answer as an irreducible fraction:\n\n$$a = \\frac{\\square}{\\square}$$',
    wiseFlowFormatHint: 'Irreducible fraction (boxes: 5, 7)',
    finalAnswer: '$a = \\frac{5}{7}$ (boxes: `5`, `7`)',
    steps: [
      {
        title: 'Remember: a square matrix is singular iff det(B) = 0',
        content:
          'To find when $B$ cannot be inverted, compute $\\det(B)$ in terms of $a$ and set it equal to $0$.',
      },
      {
        title: 'Expand det(B) along Column 1 (uses the 0 in Row 3!)',
        content:
          '$$B = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 1 & a \\\\ 0 & 4 & a+1 \\end{bmatrix}$$\nExpanding along Row 1 (or Column 1):\n$$\\det(B) = 1\\bigl(1(a+1) - 4a\\bigr) - 2\\bigl(2(a+1) - 0\\bigr) + 1\\bigl(2(4) - 0\\bigr)$$\nSimplify carefully:\n$$\\det(B) = (a + 1 - 4a) - (4a + 4) + 8 = (1 - 3a) - 4a - 4 + 8 = 5 - 7a$$',
      },
      {
        title: 'Set det(B) = 0 and solve for a',
        content:
          '$$5 - 7a = 0 \\implies 7a = 5 \\implies a = \\frac{5}{7}$$\nEnter `5` in the numerator box and `7` in the denominator box.',
      },
    ],
    tags: ['determinant', 'singular-matrix', 'sympy'],
  },
  {
    id: 'p64-q31',
    examQuestionNumber: 'Paper 64 • Q31',
    sessionId: 's06',
    sourcePaper: 'paper64',
    title: 'Empirical Rule & Shape Check for Normal Distribution',
    difficulty: 'Medium',
    images: [],
    prompt:
      'Consider the following $15$ measurements:\n\n`100, 102, 98, 101, 99, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114`\n\nCompute the sample mean $\\bar{x}$, sample standard deviation $s$, and the percentage of points in $[\\bar{x} - s,\\; \\bar{x} + s]$. Does this dataset appear to follow a normal distribution?\n- **A.** Yes — the mean is around $106$ and there are no extreme outliers.\n- **B.** Yes — approximately $68\\%$ of the values lie within $1$ standard deviation of the mean.\n- **C.** No — only $53.3\\%$ of values lie within $\\bar{x} \\pm s$ (versus $68.3\\%$ for normal), and a gap at $103$–$104$ shows a flat / multimodal distribution rather than a smooth Gaussian bell curve.\n- **D.** No — normal distributions can never contain integer measurements.',
    wiseFlowFormatHint: 'MCQ choice (Option C)',
    finalAnswer:
      '**Option C** ($\\bar{x} \\approx 106.33$, $s \\approx 5.30$, $8/15 = 53.3\\%$ within $1\\,s$ vs $68.3\\%$)',
    steps: [
      {
        title: 'Sort the data and look for gaps or clusters',
        content:
          'Sorted: `98, 99, 100, 101, 102` | *(missing 103, 104!)* | `105, 106, 107, 108, 109, 110, 111, 112, 113, 114`.\nNotice two separate parts: a flat cluster from `98–102`, a complete gap at `103–104`, and an evenly spaced flat block from `105–114` (not clustered around one central peak!).',
      },
      {
        title: 'Compute mean and sample standard deviation s',
        content:
          '- $\\bar{x} = \\frac{1595}{15} \\approx 106.33$\n- $s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{14}} \\approx 5.30$\nSo the 1-SD interval is $[106.33 - 5.30,\\; 106.33 + 5.30] = [101.03,\\; 111.63]$.',
      },
      {
        title: 'Compare to the Empirical Rule (68.3% benchmark)',
        content:
          'Count values inside $[101.03, 111.63]$: `102, 105, 106, 107, 108, 109, 110, 111` — that is **$8$ out of $15$** $= 53.3\\%$, way below the $68.3\\%$ expected from a bell curve. Combined with the gap at $103$–$104$, the answer is **Option C**.',
      },
    ],
    tags: ['empirical-rule', 'normal-distribution', 'standard-deviation'],
  },
  {
    id: 'p64-q32',
    examQuestionNumber: 'Paper 64 • Q32',
    sessionId: 's06',
    sourcePaper: 'paper64',
    title: 'Coefficient of Variation (Git Commits, 4 Decimals)',
    difficulty: 'Medium',
    images: [],
    prompt:
      'A developer records the number of Git commits per week over $15$ weeks:\n\n`0, 1, 2, 2, 3, 3, 3, 4, 5, 5, 6, 8, 8, 10, 15`\n\nCompute the **coefficient of variation** $CV = \\frac{s}{\\bar{x}} \\times 100\\%$ using the sample standard deviation ($n - 1$ denominator, `ddof=1`). Round your answer (as a percentage number) to **4 decimal places**.',
    wiseFlowFormatHint: 'Decimal rounded to 4 places (78.5584)',
    finalAnswer: '$78.5584\\%$ (`78.5584`)',
    steps: [
      {
        title: 'Step 1: Find the sample mean x̄',
        content:
          'Add all $15$ numbers: $0+1+2+2+3+3+3+4+5+5+6+8+8+10+15 = 75$.\n$$\\bar{x} = \\frac{75}{15} = 5$$',
      },
      {
        title: 'Step 2: Find the sample standard deviation s (divide by n − 1 = 14)',
        content:
          'Subtract the mean $5$ from every number, square each difference, and add:\n$$(-5)^2 + (-4)^2 + 2(-3)^2 + 3(-2)^2 + (-1)^2 + 2(0)^2 + 1^2 + 2(3)^2 + 5^2 + 10^2 = 25 + 16 + 18 + 12 + 1 + 0 + 1 + 18 + 25 + 100 = 216$$\nDivide by $n - 1 = 14$ and take the square root:\n$$s = \\sqrt{\\frac{216}{14}} = \\sqrt{\\frac{108}{7}} \\approx 3.927922$$',
      },
      {
        title: 'Step 3: Divide by x̄ and multiply by 100%',
        content:
          '$$CV = \\frac{s}{\\bar{x}} \\times 100\\% = \\frac{3.927922}{5} \\times 100\\% = 78.55844\\% \\approx 78.5584\\%$$',
      },
    ],
    tags: ['coefficient-of-variation', 'standard-deviation', 'mean'],
  },
  {
    id: 'p64-q33',
    examQuestionNumber: 'Paper 64 • Q33',
    sessionId: 's06',
    sourcePaper: 'paper64',
    title: 'Mean vs Median with Heavy Right-Skew Outliers',
    difficulty: 'Core',
    images: [],
    prompt:
      'The response times (in ms) of $20$ API requests (already sorted) are:\n\n`45, 50, 52, 55, 58, 60, 62, 65, 68, 70, 72, 75, 80, 85, 90, 100, 120, 200, 500, 1200`\n\nCompute the **mean** $\\bar{x}$ and the **median** (up to 2 decimal places, dot separator).',
    wiseFlowFormatHint: 'Two numbers: Mean (155.35) and Median (71.00 or 71)',
    finalAnswer: 'Mean $= 155.35$, Median $= 71.00$ (`71`)',
    steps: [
      {
        title: 'Compute the mean (add all 20 values and divide by 20)',
        content:
          'Sum $= 45+50+52+55+58+60+62+65+68+70+72+75+80+85+90+100+120+200+500+1200 = 3107$.\n$$\\bar{x} = \\frac{3107}{20} = 155.35$$',
      },
      {
        title: 'Compute the median (average the 10th and 11th numbers)',
        content:
          'Because $n = 20$ is even and the list is already sorted, take the middle two values (positions $10$ and $11$, which are `70` and `72`):\n$$\\text{Median} = \\frac{70 + 72}{2} = 71.00$$\n*(Notice why the mean $155.35$ is more than double the median $71$: the two massive outliers `500` and `1200` pull the mean way up, while the median stays right in the typical range!)*',
      },
    ],
    tags: ['mean', 'median', 'outliers'],
  },
];
