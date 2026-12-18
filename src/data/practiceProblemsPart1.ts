import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS_PART_1: PracticeProblem[] = [
  // ================= DAY 1: SESSIONS 01 & 02 =================
  {
    id: 'q01',
    examQuestionNumber: '1 of 33',
    sessionId: 's01',
    day: 1,
    title: 'Exponential to Logarithmic Form',
    difficulty: 'Core',
    images: [
      { filename: 'b60a02b9-0496-438f-8a1f-861747caa13b.jpg', label: 'Q1 Screenshot' },
    ],
    prompt:
      'Write the exponential equation $2^6 = 64$ in logarithmic form. State your answer as three integers between $0$ and $99$:\n\n$$\\square = \\log_{\\square}(\\square)$$',
    wiseFlowFormatHint: 'Three integers between 0 and 99',
    finalAnswer: '$6 = \\log_{2}(64)$ (boxes: `6`, `2`, `64`)',
    steps: [
      {
        title: 'Translate "logarithm" into plain English',
        content:
          'A logarithm is just a question about **exponents**. Saying $\\text{exponent} = \\log_{\\text{base}}(\\text{result})$ means the exact same thing as $\\text{base}^{\\text{exponent}} = \\text{result}$.',
      },
      {
        title: 'Match the three pieces in $2^6 = 64$',
        content:
          '- **Base** (the bottom number being multiplied) = $2$\n- **Exponent** (the small raised power) = $6$\n- **Result** (what you get) = $64$',
      },
      {
        title: 'Drop each piece into the boxes',
        content:
          'The exponent goes on the left (`6`), the base goes in the little subscript (`2`), and the result goes inside (`64`): $6 = \\log_2(64)$.',
      },
    ],
    tags: ['logarithms', 'exponential-form'],
  },
  {
    id: 'q02',
    examQuestionNumber: '2 of 33',
    sessionId: 's01',
    day: 1,
    title: 'Find Missing Constant from Log Graph',
    difficulty: 'Medium',
    images: [
      { filename: 'f0bab995-fafd-4a36-b737-8f817e244974.jpg', label: 'Q2 Graph Screenshot' },
    ],
    visual: 'q02-log-graph',
    prompt:
      'Consider the function $f$ shown in the graph below. Use the graph to determine the missing integer value in the expression for $f$:\n\n$$f(x) = \\log\\!\\left(\\frac{2x + 1}{\\square}\\right)$$',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$9$',
    steps: [
      {
        title: 'Spot where the red curve crosses y = 0 (the horizontal x-axis)',
        content:
          'Look closely at the horizontal $x$-axis ($y = 0$). The red curve crosses straight through the grid point **$(4, 0)$**—meaning when $x = 4$, the output $f(4) = 0$.',
      },
      {
        title: 'Remember the golden rule: log(1) = 0',
        content:
          'For ANY logarithm, $\\log(1) = 0$ (because $10^0 = 1$). That means the fraction inside $\\log(\\dots)$ MUST equal **$1$** when $x = 4$!',
      },
      {
        title: 'Solve for the missing denominator',
        content:
          'Plug $x = 4$ into the fraction and set it equal to $1$:\n$$\\frac{2(4) + 1}{\\square} = 1 \\implies \\frac{8 + 1}{\\square} = 1 \\implies \\frac{9}{\\square} = 1 \\implies \\square = 9$$',
      },
      {
        title: 'Sanity check with the vertical y-axis (x = 0)',
        content:
          'Plug $x = 0$ into $f(x) = \\log_{10}\\!\\left(\\frac{2x+1}{9}\\right)$: you get $\\log_{10}(1/9) \\approx -0.954$. Look at the graph—the curve crosses the $y$-axis *just* above $-1$! Everything matches.',
      },
    ],
    tags: ['logarithms', 'graph-reading'],
  },
  {
    id: 'q03',
    examQuestionNumber: '3 of 33',
    sessionId: 's01',
    day: 1,
    title: 'Solve Radical Function Equation',
    difficulty: 'Core',
    images: [
      { filename: '179a61a9-028c-4833-9319-8caaf2b708c9.jpg', label: 'Q3 Screenshot' },
    ],
    prompt:
      'Let $f$ be the function $f(x) = \\dfrac{\\sqrt{x+4}}{2} + 7$. Find $x$ such that $f(x) = 10$. State your answer as a positive integer.',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$x = 32$',
    steps: [
      {
        title: 'Set the formula equal to 10',
        content:
          'We want to find the input $x$ that makes the output $10$, so write:\n$$\\frac{\\sqrt{x+4}}{2} + 7 = 10$$',
      },
      {
        title: 'Peel away the outside numbers step by step',
        content:
          '1. Subtract $7$ from both sides: $\\frac{\\sqrt{x+4}}{2} = 10 - 7 = 3$.\n2. Multiply both sides by $2$ to clear the fraction: $\\sqrt{x+4} = 3 \\times 2 = 6$.',
      },
      {
        title: 'Undo the square root by squaring both sides',
        content:
          'Square both sides: $x + 4 = 6^2 = 36$.\nSubtract $4$: $x = 36 - 4 = 32$.\nQuick check: $\\frac{\\sqrt{32+4}}{2} + 7 = \\frac{6}{2} + 7 = 3 + 7 = 10$. Correct!',
      },
    ],
    tags: ['equations', 'radicals'],
  },
  {
    id: 'q04',
    examQuestionNumber: '4 of 33',
    sessionId: 's01',
    day: 1,
    title: 'Domain of Rational Function Sum',
    difficulty: 'Medium',
    images: [
      { filename: 'ebc5db79-e20b-45aa-8fd0-d93aead94640.jpg', label: 'Q4 Screenshot' },
    ],
    prompt:
      'Let\n$$f(x) = \\frac{7}{x^2 - 9} + \\frac{5}{x - 4} - \\frac{2}{x^2 - 1}$$\nWhich numbers are not included in the domain of $f$? Write your answer as three integers between $0$ and $99$. Note $\\pm$ has been pre-printed for the first two values. Only write the absolute value **in ascending order**:\n\n$$\\text{Domain of } f:\\; \\mathbb{R} \\setminus \\{\\pm \\square,\\; \\pm \\square,\\; \\square\\}$$',
    wiseFlowFormatHint: 'Three positive integers in ascending order for the ± and single slots',
    finalAnswer: '$\\mathbb{R} \\setminus \\{\\pm 1,\\; \\pm 3,\\; 4\\}$ (boxes: `1`, `3`, `4`)',
    steps: [
      {
        title: 'Remember the #1 rule of fractions: NEVER divide by zero!',
        content:
          'A number $x$ is banned from the domain if plugging it in makes **any** of the three bottoms (denominators) equal to $0$.',
      },
      {
        title: 'Find what makes each denominator zero',
        content:
          '- **1st denominator:** $x^2 - 9 = 0 \\implies x^2 = 9$. Both $+3$ and $-3$ squared equal $9$, so $x = \\pm 3$.\n- **2nd denominator:** $x - 4 = 0 \\implies x = 4$ (only $+4$).\n- **3rd denominator:** $x^2 - 1 = 0 \\implies x^2 = 1 \\implies x = \\pm 1$.',
      },
      {
        title: 'Put them in the WiseFlow boxes in ascending order',
        content:
          'The two $\\pm$ boxes go smallest-to-largest: `1` then `3`. The single box gets `4`.',
      },
    ],
    tags: ['domain', 'rational-functions'],
  },
  {
    id: 'q05',
    examQuestionNumber: '5 of 33',
    sessionId: 's02',
    day: 1,
    title: 'Binary Expansion Fill-in (101010110)',
    difficulty: 'Core',
    images: [
      { filename: 'f5812a8f-c557-40df-880d-2bc589f8b907.jpg', label: 'Q5 Screenshot' },
    ],
    prompt:
      'Fill in the missing values in the below expression such that it converts the binary number $101010110_2$ to the decimal number $342_{10}$. Write your answer as four integers between $0$ and $99$:\n\n$$1\\times 2^8 + \\square\\times 2^7 + 1\\times 2^6 + \\square\\times 2^4 + 1\\times 2^2 + \\square\\times 2^1 + \\square\\times 2^0$$',
    wiseFlowFormatHint: 'Four integers (bits 0 or 1)',
    finalAnswer: 'Boxes: `0`, `1`, `1`, `0`',
    steps: [
      {
        title: 'Label each bit from RIGHT ($2^0$) to LEFT ($2^8$)',
        content:
          'Write the 9 bits of `101010110` and label each position starting from $0$ on the right:\n- $2^8$: `1` (already filled in)\n- $2^7$: `0` (Box 1)\n- $2^6$: `1` (already filled in)\n- $2^5$: `0` (skipped in the question because $0\\times 2^5 = 0$)\n- $2^4$: `1` (Box 2)\n- $2^3$: `0` (skipped)\n- $2^2$: `1` (already filled in)\n- $2^1$: `1` (Box 3)\n- $2^0$: `0` (Box 4)',
      },
      {
        title: 'Verify they add up to 342',
        content: '$256 + 64 + 16 + 4 + 2 = 342$. Boxes: `0`, `1`, `1`, `0`.',
      },
    ],
    tags: ['binary', 'positional-notation'],
  },
  {
    id: 'q06',
    examQuestionNumber: '6 of 33',
    sessionId: 's02',
    day: 1,
    title: 'Hexadecimal Expansion Fill-in (1687₁₆)',
    difficulty: 'Core',
    images: [
      { filename: '3eac4245-0b3b-4d5b-b783-ae0ce06c5f9d.jpg', label: 'Q6 Screenshot' },
    ],
    prompt:
      'Fill in the missing values in the below expression such that it converts the hexadecimal number $1687_{16}$ to the decimal number $5767_{10}$. Write your answer as three integers between $0$ and $99$:\n\n$$7\\times 16^{\\square} + \\square\\times 16^1 + 1\\times 16^3 + \\square\\times 16^2$$',
    wiseFlowFormatHint: 'Three integers (watch out: terms are out of order!)',
    finalAnswer: 'Boxes: `0`, `8`, `6`',
    steps: [
      {
        title: 'Write 1687₁₆ in normal order first',
        content:
          'Counting powers from $0$ on the right: `7` is in the $16^0$ spot, `8` is in the $16^1$ spot, `6` is in the $16^2$ spot, and `1` is in the $16^3$ spot:\n$$1\\times 16^3 + 6\\times 16^2 + 8\\times 16^1 + 7\\times 16^0$$',
      },
      {
        title: 'Carefully match the scrambled boxes',
        content:
          'The question scrambled the order! Match each box to its power of $16$:\n- $7 \\times 16^{\\square}$: `7` belongs with $16^0$, so Box 1 = `0`\n- $\\square \\times 16^1$: the $16^1$ digit is `8`, so Box 2 = `8`\n- $\\square \\times 16^2$: the $16^2$ digit is `6`, so Box 3 = `6`',
      },
      {
        title: 'Check the arithmetic',
        content: '$1(4096) + 6(256) + 8(16) + 7(1) = 4096 + 1536 + 128 + 7 = 5767$.',
      },
    ],
    tags: ['hexadecimal', 'positional-notation'],
  },
  {
    id: 'q07',
    examQuestionNumber: '7 of 33',
    sessionId: 's02',
    day: 1,
    title: 'Binary × Hexadecimal Product in Decimal',
    difficulty: 'Core',
    images: [
      { filename: 'a0a94a68-98e9-42df-811f-ee1e9ee990d8.jpg', label: 'Q7 Screenshot' },
    ],
    prompt:
      'What is $110_2 \\times A_{16}$ in decimal? Write your answer as an integer between $0$ and $99$.',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$60$',
    steps: [
      {
        title: 'Convert each number into normal decimal first',
        content:
          '- $110_2$ in binary has place values $4, 2, 1$: $1(4) + 1(2) + 0(1) = 6$.\n- $A_{16}$ in hex is the first letter after `9`, so $A_{16} = 10$.',
      },
      {
        title: 'Multiply in decimal',
        content: '$6 \\times 10 = 60$.',
      },
    ],
    tags: ['binary', 'hexadecimal', 'arithmetic'],
  },
  {
    id: 'q08a',
    examQuestionNumber: '8 of 33 (Variant A)',
    sessionId: 's02',
    day: 1,
    title: 'Binary Multiplication to Decimal',
    difficulty: 'Core',
    images: [
      { filename: '6c208e7d-74db-43df-8310-01fa7204ae85.jpg', label: 'Q8 Variant A Screenshot' },
    ],
    prompt:
      'What is $1101_2 \\cdot 111_2$ in decimal? Write your answer as an integer between $0$ and $99$.',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$91$',
    steps: [
      {
        title: 'Since the final answer is in decimal, convert both factors first!',
        content:
          '- $1101_2 = 1(8) + 1(4) + 0(2) + 1(1) = 13$.\n- $111_2 = 1(4) + 1(2) + 1(1) = 7$.',
      },
      {
        title: 'Multiply the decimal numbers',
        content:
          '$13 \\times 7 = 91$.\n*(Bonus check in binary: $1101_2 \\times 111_2 = 110100_2 + 11010_2 + 1101_2 = 1011011_2 = 64+16+8+2+1 = 91$.)*',
      },
    ],
    tags: ['binary', 'multiplication'],
  },
  {
    id: 'q08b',
    examQuestionNumber: '8 of 33 (Variant B)',
    sessionId: 's02',
    day: 1,
    title: '16-Bit Binary to Hexadecimal',
    difficulty: 'Core',
    images: [
      { filename: '0096e491-9775-4505-867b-8829c3bb25bc.jpg', label: 'Q8 Variant B Screenshot' },
    ],
    prompt:
      'Convert the binary number $1101101111110101_2$ to hexadecimal. Write your answer as a hexadecimal number (using capital letters for the hexadecimal digits A–F).',
    wiseFlowFormatHint: 'Capital hex digits A–F',
    finalAnswer: '$\\text{DBF5}_{16}$ (`DBF5`)',
    steps: [
      {
        title: 'Split into groups of 4 bits (starting from the right)',
        content:
          'There are 16 bits, which splits evenly into four 4-bit chunks (each chunk has place values `8, 4, 2, 1`):\n$$1101 \\;\\mid\\; 1011 \\;\\mid\\; 1111 \\;\\mid\\; 0101$$',
      },
      {
        title: 'Turn each 4-bit chunk into 1 hex symbol',
        content:
          '- `1101` $= 8 + 4 + 0 + 1 = 13$. Since `A=10, B=11, C=12, D=13`, that’s **D**.\n- `1011` $= 8 + 0 + 2 + 1 = 11 =$ **B**.\n- `1111` $= 8 + 4 + 2 + 1 = 15 =$ **F**.\n- `0101` $= 0 + 4 + 0 + 1 = 5 =$ **5**.',
      },
      {
        title: 'Read left to right',
        content: 'Put them together: `DBF5`.',
      },
    ],
    tags: ['binary', 'hexadecimal', 'conversion'],
  },

  // ================= DAY 2: SESSIONS 03 & 04 =================
  {
    id: 'q09',
    examQuestionNumber: '9–10 of 33',
    sessionId: 's03',
    day: 2,
    title: 'Membership Table to Binary & Decimal',
    difficulty: 'Hard',
    images: [
      { filename: '53a73cfc-8928-487c-877b-db64214698a9.jpg', label: 'Q9 (Full Danish+English)' },
      { filename: '75c48bf9-09da-489e-92f6-adea8a89a1a4.jpg', label: 'Q10 (English Close-up)' },
    ],
    prompt:
      'Let $A$, $B$ and $C$ be sets, and consider the set $(A \\cup B) - (A^c \\cup C)$.\n\nCopy the membership table below and fill in the missing values in the last column (`0` = not in set, `1` = in set). Then read those 8 bits from top to bottom as a binary number and convert it to decimal (an integer between $0$ and $99$):\n\n| $A$ | $B$ | $C$ | $(A \\cup B) - (A^c \\cup C)$ |\n|---|---|---|---|\n| 0 | 0 | 0 | |\n| 0 | 0 | 1 | |\n| 0 | 1 | 0 | |\n| 0 | 1 | 1 | |\n| 1 | 0 | 0 | |\n| 1 | 0 | 1 | |\n| 1 | 1 | 0 | |\n| 1 | 1 | 1 | |',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$10$ (binary `00001010`)',
    steps: [
      {
        title: 'Translate each symbol into a 0/1 rule',
        content:
          '`1` means "in the set" and `0` means "not in the set".\n- $A \\cup B$ is `1` if **either** $A=1$ or $B=1$.\n- $A^c$ **flips** $A$ (`0` becomes `1`, `1` becomes `0`).\n- **Left $-$ Right** is `1` **ONLY** when Left is `1` AND Right is `0` (if Right is `1`, it subtracts the element out!).',
      },
      {
        title: 'Fill the helper columns row by row',
        content:
          '| $A$ | $B$ | $C$ | $A \\cup B$ | $A^c$ | $A^c \\cup C$ | $(A \\cup B) - (A^c \\cup C)$ |\n|---|---|---|---|---|---|---|\n| 0 | 0 | 0 | 0 | 1 | 1 | **0** |\n| 0 | 0 | 1 | 0 | 1 | 1 | **0** |\n| 0 | 1 | 0 | 1 | 1 | 1 | **0** |\n| 0 | 1 | 1 | 1 | 1 | 1 | **0** |\n| 1 | 0 | 0 | 1 | 0 | 0 | **1** |\n| 1 | 0 | 1 | 1 | 0 | 1 | **0** |\n| 1 | 1 | 0 | 1 | 0 | 0 | **1** |\n| 1 | 1 | 1 | 1 | 0 | 1 | **0** |',
      },
      {
        title: 'Read top-to-bottom as binary and convert to decimal',
        content:
          'Reading the last column straight down gives the binary number `00001010₂` (or simply `1010₂`).\nUsing place values `8, 4, 2, 1`: $1(8) + 0(4) + 1(2) + 0(1) = \\mathbf{10}$.',
      },
    ],
    tags: ['membership-table', 'set-identities', 'binary'],
  },
  {
    id: 'q11',
    examQuestionNumber: '11 of 33',
    sessionId: 's03',
    day: 2,
    title: 'Union Cardinality from Contingency Table',
    difficulty: 'Core',
    images: [
      { filename: '48d95a19-83e6-4d40-9709-06bc2fdd1eff.jpg', label: 'Q11 Top View' },
      { filename: 'ac2c5557-ae1a-4aea-b942-6e7b28550c14.jpg', label: 'Q11 Scrolled English View' },
    ],
    prompt:
      '300 fish are examined for DNA defects. The table below shows the result:\n\n| DNA defects found \\ Environmental toxin found | Toxin: Yes | Toxin: No | Total |\n|---|---|---|---|\n| **DNA defects: Yes** | 156 | 7 | 163 |\n| **DNA defects: No** | 5 | 132 | 137 |\n| **Total** | 161 | 139 | 300 |\n\nLet $A$ be the event that environmental toxin is found in a fish, and let $B$ be the event that DNA defects are found in a fish. What is the number of elements in the set $A \\cup B$?',
    wiseFlowFormatHint: 'Positive integer',
    finalAnswer: '$168$',
    steps: [
      {
        title: 'Translate $A \\cup B$ into plain English',
        content:
          '$A \\cup B$ means: *"How many fish have environmental toxin OR DNA defects (or both)?"*',
      },
      {
        title: 'Two super-easy ways to count this from the table',
        content:
          '**Method 1 (Add the 3 "Yes" cells):**\n- Both Yes: $156$\n- DNA Yes, Toxin No: $7$\n- Toxin Yes, DNA No: $5$\nTotal $= 156 + 7 + 5 = 168$.\n\n**Method 2 (Inclusion–Exclusion Formula):**\n$|A| = 161$, $|B| = 163$, overlap $|A \\cap B| = 156 \\implies 161 + 163 - 156 = 168$.',
      },
    ],
    tags: ['inclusion-exclusion', 'cardinality'],
  },
  {
    id: 'q12',
    examQuestionNumber: '12 of 33',
    sessionId: 's03',
    day: 2,
    title: 'Cartesian Product Size from Nested Venn Diagram',
    difficulty: 'Medium',
    images: [
      { filename: '1475e016-d5e1-48b6-a747-6e838030ab69.jpg', label: 'Q12 Venn Diagram Screenshot' },
    ],
    visual: 'q12-nested-venn',
    prompt:
      'The Venn diagram below shows the elements in the sets $A$, $B$ and $C$. Find the number of elements in the Cartesian product $A \\times (B \\cup C)$. Write your answer as an integer between $0$ and $99$.',
    wiseFlowFormatHint: 'Integer between 0 and 99',
    finalAnswer: '$98$',
    steps: [
      {
        title: 'Count everything inside circle A (watch out: circle B is inside A!)',
        content:
          'Look closely at the diagram: circle $B$ sits **completely inside** circle $A$! That means `1, 2, 3, 4` are inside BOTH $B$ and $A$.\nCounting both the `4` numbers in $B$ and the `10` numbers in the outer ring (`5..14`) gives **$14$** elements in $A$: $|A| = 14$.',
      },
      {
        title: 'Count everything in B ∪ C',
        content:
          '$B \\cup C$ means everything inside circle $B$ OR circle $C$:\n- Circle $B$ has `4` numbers (`1, 2, 3, 4`).\n- Circle $C$ has `3` numbers (`15, 16, 17`).\nSince $B$ and $C$ don’t overlap at all, $|B \\cup C| = 4 + 3 = 7$.',
      },
      {
        title: 'Multiply for the Cartesian product',
        content:
          'The Cartesian product pairs every number in $A$ with every number in $(B \\cup C)$, so multiply their sizes:\n$$|A \\times (B \\cup C)| = |A| \\times |B \\cup C| = 14 \\times 7 = 98$$',
      },
    ],
    tags: ['cartesian-product', 'venn-diagram', 'cardinality'],
  },
  {
    id: 'q13',
    examQuestionNumber: '13 of 33',
    sessionId: 's03',
    day: 2,
    title: 'Three-Circle Venn Diagram Set Difference',
    difficulty: 'Core',
    images: [
      { filename: '0b447c77-cd7e-40b9-9d27-dfc417ab50bc.jpg', label: 'Q13 Full Venn Diagram (Danish)' },
      { filename: 'f9aef18b-3483-4496-b091-829d47a3f75e.jpg', label: 'Q13 Full Venn Diagram (English)' },
      { filename: '55a80c95-3ff0-458b-bffd-bb2674512305.jpg', label: 'Q13 Scrolled Question Prompt' },
    ],
    visual: 'q13-three-venn',
    prompt:
      'The Venn diagram below shows the sets $A$, $B$ and $C$. How many elements are there in the set $(A \\cup B) - C$?',
    wiseFlowFormatHint: 'Integer',
    finalAnswer: '$6$',
    steps: [
      {
        title: 'Picture (A ∪ B) − C visually',
        content:
          '1. First, gather everything inside circle $A$ OR circle $B$ ($A \\cup B$).\n2. Next, subtract circle $C$ ($- C$)—meaning cross out every single letter that touches inside circle $C$!',
      },
      {
        title: 'List and count what stays outside circle C',
        content:
          'Letters `g, h, i, j, k, l, m, n` are all inside circle $C$, so they get removed. Look at the top part of circles $A$ and $B$ outside $C$: only **`a, e, b, c, d, f`** remain — count them: **6** elements!',
      },
    ],
    tags: ['venn-diagram', 'set-difference'],
  },
  {
    id: 'q14a',
    examQuestionNumber: '14 of 33 (Variant A)',
    sessionId: 's04',
    day: 2,
    title: '5-Digit Library Password Counting',
    difficulty: 'Core',
    images: [
      { filename: 'b52b872f-a591-4349-9612-8be327680797.jpg', label: 'Q14 Variant A Screenshot' },
    ],
    prompt:
      'A library requires its users to create a 5-digit password using the numbers from $0$–$9$. Each number can appear more than once. What is the number of possible passwords?',
    wiseFlowFormatHint: 'Integer',
    finalAnswer: '$100{,}000$ ($10^5$)',
    steps: [
      {
        title: 'Count how many choices exist for each of the 5 slots',
        content:
          'From `0` to `9`, there are **10** possible digits (`0, 1, 2, 3, 4, 5, 6, 7, 8, 9`). Because digits can repeat, EVERY one of the 5 slots has 10 choices.',
      },
      {
        title: 'Multiply the choices together (Multiplication Rule)',
        content: '$$10 \\times 10 \\times 10 \\times 10 \\times 10 = 10^5 = 100{,}000$$',
      },
    ],
    tags: ['counting', 'multiplication-rule'],
  },
  {
    id: 'q16',
    examQuestionNumber: '16–17 of 33',
    sessionId: 's04',
    day: 2,
    title: 'Three Independent Validations ("At Least One" Trick)',
    difficulty: 'Hard',
    images: [
      { filename: 'ef40e72a-ecfd-4e41-b57c-c2d5982769b2.jpg', label: 'Q16 Screenshot' },
      { filename: 'cacb729c-d545-4840-90a8-49f157525b77.jpg', label: 'Q17 Screenshot (with answer box)' },
    ],
    prompt:
      'A production item needs to pass three validations in order to be approved. The three validations are independent. Each validation consists of two tests where **at least one** test must be passed in order to pass the validation. The two tests are independent.\n\n- In the 1st validation: $P(T_1) = 0.8$, $P(T_2) = 0.7$.\n- In the 2nd validation: $P(T_1) = 0.9$, $P(T_2) = 0.95$.\n- In the 3rd validation: $P(T_1) = 0.55$, $P(T_2) = 0.65$.\n\nWhat is the probability that all three validations are passed? State your answer as an integer between $0$ and $99$ supplying two decimal precision, correctly rounded off (`0.[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 representing two decimals after 0.',
    finalAnswer: '$0.79$ (enter `79`)',
    steps: [
      {
        title: 'Use the "1 minus BOTH fail" shortcut for each validation',
        content:
          'To pass a validation, you just need **at least one** of its two tests to pass. That’s the opposite of **both failing**! And $P(\\text{fail}) = 1 - P(\\text{pass})$:\n- **Validation 1:** Fail probs are $(1 - 0.8) = 0.2$ and $(1 - 0.7) = 0.3$. Both fail $= 0.2 \\times 0.3 = 0.06$. So $P(V_1) = 1 - 0.06 = 0.94$.\n- **Validation 2:** Fail probs are $0.1$ and $0.05$. Both fail $= 0.1 \\times 0.05 = 0.005$. So $P(V_2) = 1 - 0.005 = 0.995$.\n- **Validation 3:** Fail probs are $0.45$ and $0.35$. Both fail $= 0.45 \\times 0.35 = 0.1575$. So $P(V_3) = 1 - 0.1575 = 0.8425$.',
      },
      {
        title: 'Multiply all three validation probabilities (ALL 3 must pass)',
        content:
          'Because the three validations are independent and we need V1 **AND** V2 **AND** V3:\n$$P(\\text{approved}) = 0.94 \\times 0.995 \\times 0.8425 = 0.78799025$$',
      },
      {
        title: 'Round to two decimal places',
        content:
          'Look at the 3rd digit after the dot (`7`): since $7 \\ge 5$, round `0.7879...` up to `0.79`. Because `0.` is pre-printed, type `79`.',
      },
    ],
    tags: ['independent-events', 'complement-rule'],
  },

  // ================= DAY 3: SESSIONS 05 & 06 =================
  {
    id: 'q14b',
    examQuestionNumber: '14 of 33 (Variant B)',
    sessionId: 's05',
    day: 3,
    title: 'Conditional Probability Given Complement Event',
    difficulty: 'Hard',
    images: [
      { filename: '11e0476e-1e7d-4c5c-9750-84b02ab0cb93.jpg', label: 'Q14 Variant B Screenshot' },
    ],
    prompt:
      'The probability of getting a 12 in MSE or PRO1 is the same and is in both cases $0.3$. The probability of getting a 12 in MSE given you got a 12 in PRO1 is $0.4$.\n\nWhat is the probability of getting a 12 in MSE given that you did not get a 12 in PRO1? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0.[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0."',
    finalAnswer: '$0.26$ (exact $\\frac{9}{35} \\approx 0.2571$, enter `26`)',
    steps: [
      {
        title: 'Imagine 100 students (makes percentages super concrete!)',
        content:
          'Let’s pretend there are **100** students total:\n- 30 students get a 12 in MSE ($P(M) = 0.30$).\n- 30 students get a 12 in PRO1 ($P(R) = 0.30$), which leaves **70 students** who do NOT get a 12 in PRO1 ($P(R^c) = 0.70$).',
      },
      {
        title: 'Fill the 100-student 2×2 box step by step',
        content:
          'We are told $40\\%$ of the **30** PRO1 students also got 12 in MSE: $0.4 \\times 30 = 12$ students got 12 in **both**.\nSince **30** students got 12 in MSE in total, the remaining $30 - 12 = 18$ MSE-12 students MUST be in the "Not 12 in PRO1" column!\n\n| | 12 in PRO1 | NOT 12 in PRO1 | Total |\n|---|---|---|---|\n| **12 in MSE** | 12 | **18** | 30 |\n| **NOT 12 in MSE** | 18 | 52 | 70 |\n| **Total** | 30 | **70** | 100 |',
      },
      {
        title: 'Divide by the 70 students who did not get 12 in PRO1',
        content:
          '$$P(\\text{MSE}=12 \\mid \\text{PRO1}\\neq 12) = \\frac{18}{70} = \\frac{9}{35} \\approx 0.2571$$ Rounded to 2 decimal places: `0.26`, so enter `26`.',
      },
    ],
    tags: ['conditional-probability', 'partition'],
  },
  {
    id: 'q15',
    examQuestionNumber: '15 of 33',
    sessionId: 's05',
    day: 3,
    title: 'Law of Total Probability (Health Issues)',
    difficulty: 'Medium',
    images: [
      { filename: '4cf0e49d-34e7-47b7-a442-c955a41edc04.jpg', label: 'Q15 Screenshot' },
    ],
    prompt:
      '70% of Danes go to the doctor regularly; 25% of those have no health issues during the following year. Of the remaining Danes, only 5% have no health issues during the following year.\n\nWhat is the probability a randomly chosen Dane will have health issues in the following year? State your answer as an integer between $0$ and $99$ supplying two decimal precision (`0.[ ]`).',
    wiseFlowFormatHint: 'Integer 0–99 after "0."',
    finalAnswer: '$0.81$ (enter `81`)',
    steps: [
      {
        title: 'Split Danes into two groups (watch the "NO health issues" wording!)',
        content:
          '- **Group 1 (Regular doctor):** $70\\%$ ($0.70$). Of these, $25\\%$ have **no** issues $\\implies 100\\% - 25\\% = 75\\%$ ($0.75$) **DO** have issues.\n- **Group 2 (Remaining Danes):** $30\\%$ ($0.30$). Of these, $5\\%$ have **no** issues $\\implies 100\\% - 5\\% = 95\\%$ ($0.95$) **DO** have issues.',
      },
      {
        title: 'Multiply each group’s size by its rate and add them up',
        content:
          '$$P(\\text{health issues}) = (0.70 \\times 0.75) + (0.30 \\times 0.95) = 0.525 + 0.285 = 0.81$$',
      },
      {
        title: 'Double-check by finding "NO issues" first',
        content:
          '$P(\\text{no issues}) = 0.70(0.25) + 0.30(0.05) = 0.175 + 0.015 = 0.19$. Then $1 - 0.19 = 0.81$. Enter `81`.',
      },
    ],
    tags: ['total-probability', 'complement'],
  },
  {
    id: 'q18',
    examQuestionNumber: '18 of 33',
    sessionId: 's05',
    day: 3,
    title: 'Conditional Probability from Fish Contingency Table',
    difficulty: 'Core',
    images: [
      { filename: '68767601-6d7a-4f0b-8d62-3707dd2ad4af.jpg', label: 'Q18 Top View (Table Headers)' },
      { filename: '32fb5a8d-ccf3-4155-949c-b73bb93fd098.jpg', label: 'Q18 Scrolled View (Answer Box)' },
    ],
    prompt:
      '300 fish are examined for DNA defects and environmental toxins. The table below shows the result:\n\n| DNA defects found \\ Environmental toxin found | Toxin: Yes | Toxin: No | Total |\n|---|---|---|---|\n| **DNA defects: Yes** | 156 | 7 | 163 |\n| **DNA defects: No** | 5 | 132 | 137 |\n| **Total** | 161 | 139 | 300 |\n\nWhat is the probability that environmental toxin is found in a fish given it does not have DNA defects? State your answer as an integer between $0$ and $99$ supplying three decimal precision, correctly rounded off (`0,0[ ]`).',
    wiseFlowFormatHint: 'Integer after 0,0 (three decimal places)',
    finalAnswer: '$0.036$ (exact $\\frac{5}{137} \\approx 0.0365$, enter `36`)',
    steps: [
      {
        title: 'Zoom in ONLY on the "given" row',
        content:
          'The question says *"given it does not have DNA defects"*. Ignore the 163 fish WITH DNA defects and look ONLY at Row 2 (`DNA defects = No`), which has **$137$** fish total.',
      },
      {
        title: 'Count how many in that row have the toxin',
        content:
          'Out of those $137$ fish, **$5$** have environmental toxin = `Yes`.',
      },
      {
        title: 'Divide and round to 3 decimal places',
        content:
          '$$\\frac{5}{137} \\approx 0.036496$$ Looking at the 4th decimal digit (`4 < 5`), this rounds to `0.036`. Since `0,0` is already printed, type `36`.',
      },
    ],
    tags: ['contingency-table', 'conditional-probability'],
  },
  {
    id: 'q30',
    examQuestionNumber: '30 of 33',
    sessionId: 's06',
    day: 3,
    title: 'Mean, Median, Sample Variance & NumPy ddof=1',
    difficulty: 'Medium',
    images: [
      { filename: 'dba8515b-9053-4ac2-9028-07805dadbef4.jpg', label: 'Q30 Top Context View' },
      { filename: '8cd55771-8660-441e-bada-dba6e5eb01d7.jpg', label: 'Q30 Full View' },
    ],
    prompt:
      'A CI system records the number of failed builds per day over six days:\n\n$$4,\\; 8,\\; 6,\\; 5,\\; 3,\\; 10$$\n\na. Compute the mean $\\bar{x}$, the median and the sample variance $s^2$ (at most one decimal, dot separator).\n\nb. The data are stored in `x = np.array([4, 8, 6, 5, 3, 10])`. Which call returns the sample variance $s^2$?\n- `np.std(x, ddof=1)`\n- `np.var(x, ddof=1)`\n- `np.mean(x - np.mean(x))`\n- `np.var(x)`',
    wiseFlowFormatHint: 'Decimals with dot separator; MCQ choice',
    finalAnswer: '$\\bar{x} = 6$, $\\text{Median} = 5.5$, $s^2 = 6.8$; Call: `np.var(x, ddof=1)`',
    steps: [
      {
        title: 'Mean (ordinary average)',
        content:
          'Add all $6$ numbers and divide by $6$:\n$$\\bar{x} = \\frac{4 + 8 + 6 + 5 + 3 + 10}{6} = \\frac{36}{6} = 6$$',
      },
      {
        title: 'Median (SORT first, then take the middle!)',
        content:
          'Sorted smallest to largest: `3, 4, 5, 6, 8, 10`.\nSince $6$ is even, there is no single middle number—average the 3rd and 4th numbers (`5` and `6`): $\\frac{5+6}{2} = 5.5$.',
      },
      {
        title: 'Sample variance $s^2$ (divide by $n - 1 = 5$)',
        content:
          '1. Find how far each number is from the mean $6$:\n   $3-6=-3$, $4-6=-2$, $5-6=-1$, $6-6=0$, $8-6=+2$, $10-6=+4$.\n2. Square each difference (makes all signs positive) and add:\n   $(-3)^2 + (-2)^2 + (-1)^2 + 0^2 + 2^2 + 4^2 = 9 + 4 + 1 + 0 + 4 + 16 = 34$.\n3. Divide by **$n - 1 = 6 - 1 = 5$**:\n   $$s^2 = \\frac{34}{5} = 6.8$$',
      },
      {
        title: 'Part (b): Pick the right NumPy function',
        content:
          '`std` is standard deviation, `var` is variance. By default `np.var(x)` divides by $n$, so we MUST pass `ddof=1` to divide by $n-1$: **`np.var(x, ddof=1)`**.',
      },
    ],
    tags: ['mean', 'median', 'sample-variance', 'numpy'],
  },
  {
    id: 'q31',
    examQuestionNumber: '31 of 33',
    sessionId: 's06',
    day: 3,
    title: 'Quartiles, Upper Fence & Outlier Detection',
    difficulty: 'Medium',
    images: [
      { filename: 'af27e461-1ded-4419-8c4b-6730a4aef3a7.jpg', label: 'Q31 Screenshot' },
    ],
    prompt:
      'The response times (in ms) of 10 API calls are:\n\n`155, 120, 190, 140, 390, 160, 135, 180, 150, 170`\n\nUse the method from the book: Sort the data. $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. An observation is an outlier if it lies below $Q_1 - 1.5\\cdot IQR$ or above $Q_3 + 1.5\\cdot IQR$.\n\nDetermine $Q_1$, $Q_3$, the upper fence $Q_3 + 1.5\\cdot IQR$, and the number of outliers.',
    wiseFlowFormatHint: 'Non-negative integers',
    finalAnswer: '$Q_1 = 140$, $Q_3 = 180$, Upper fence $= 240$, Outliers $= 1$',
    steps: [
      {
        title: 'Step 1: Sort all 10 numbers from smallest to largest',
        content:
          'Count carefully so none are missed (10 total):\n- Lower half (first 5): `120, 135, 140, 150, 155`\n- Upper half (last 5): `160, 170, 180, 190, 390`',
      },
      {
        title: 'Step 2: Find $Q_1$, $Q_3$, and $IQR$',
        content:
          '- $Q_1$ = middle of the 5 lower numbers = **140**.\n- $Q_3$ = middle of the 5 upper numbers = **180**.\n- $IQR = Q_3 - Q_1 = 180 - 140 = 40$.',
      },
      {
        title: 'Step 3: Build the outlier fences and count points outside',
        content:
          '- **Upper fence:** $Q_3 + 1.5\\cdot IQR = 180 + 1.5(40) = 180 + 60 = \\mathbf{240}$.\n- **Lower fence:** $Q_1 - 1.5\\cdot IQR = 140 - 60 = 80$.\nLook at our sorted list: is anything $< 80$? No (`120` is safe). Is anything $> 240$? Yes, only **`390`**! So there is **1** outlier.',
      },
    ],
    tags: ['quartiles', 'iqr', 'outliers'],
  },
  {
    id: 'q32',
    examQuestionNumber: '32 of 33',
    sessionId: 's06',
    day: 3,
    title: 'Sample Std Dev, Coefficient of Variation & NumPy ddof',
    difficulty: 'Hard',
    images: [
      { filename: '4a5a5a0c-f2f3-4804-afb7-d6ddddc8d31c.jpg', label: 'Q32 Part (a) Top View' },
      { filename: '27a07ca7-a708-426b-bf18-2d84d943286e.jpg', label: 'Q32 Part (b) Bottom View' },
    ],
    prompt:
      'Two microservices are monitored. For service A, $\\bar{x}_A = 200\\text{ ms}$ and sample standard deviation $s_A = 30\\text{ ms}$. For service B, five response times (in ms) were measured: `60, 40, 60, 40, 50`.\n\na. Determine $s_B$ and the coefficients of variation $CV_A$ and $CV_B$ in per cent (integers).\n\nb. A colleague computes $CV_B$ in Python with `np.std(b) / np.mean(b) * 100` and gets $\\approx 17.9$. What is the best explanation of the difference?',
    wiseFlowFormatHint: 'Integers for s_B, CV_A, CV_B; MCQ for part (b)',
    finalAnswer: '$s_B = 10\\text{ ms}$, $CV_A = 15\\%$, $CV_B = 20\\%$; (b) `By default, np.std divides by n instead of n - 1`',
    steps: [
      {
        title: 'Compute sample standard deviation $s_B$ by hand',
        content:
          '1. Mean of `60, 40, 60, 40, 50`: $\\bar{x}_B = \\frac{250}{5} = 50\\text{ ms}$.\n2. Differences from $50$: `+10, -10, +10, -10, 0`.\n3. Square & sum: $100 + 100 + 100 + 100 + 0 = 400$.\n4. Divide by **$n - 1 = 4$** and take the square root:\n   $$s_B = \\sqrt{\\frac{400}{4}} = \\sqrt{100} = 10\\text{ ms}$$',
      },
      {
        title: 'Compute Coefficients of Variation ($CV = \\frac{s}{\\bar{x}}\\times 100\\%$)',
        content:
          '- $CV_A = \\frac{30}{200} \\times 100\\% = 0.15 \\times 100\\% = 15\\%$.\n- $CV_B = \\frac{10}{50} \\times 100\\% = 0.20 \\times 100\\% = 20\\%$.\n*(Notice: even though service B has smaller raw spread 10 ms vs 30 ms, relative to its 50 ms mean it actually varies MORE!)*',
      },
      {
        title: 'Explain the Python difference (Part b)',
        content:
          'If Python divides by $n=5$ instead of $n-1=4$, it gets $\\sqrt{400/5} = \\sqrt{80} \\approx 8.944$, and $8.944/50 \\times 100 \\approx 17.9\\%$. So the answer is: **By default, `np.std` divides by $n$ instead of $n - 1$**.',
      },
    ],
    tags: ['standard-deviation', 'coefficient-of-variation', 'numpy'],
  },
];
