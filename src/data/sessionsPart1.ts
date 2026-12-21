import { SessionData } from '../types';

export const SESSIONS_PART_1: SessionData[] = [
  {
    id: 's01',
    number: '01',
    week: 'Week 36',
    title: 'Functions',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/01_Functions/',
    overview:
      'Think of a **function** like a vending machine: you put an input $x$ in, and it ALWAYS gives you **one** predictable output $f(x)$ out. Never two different outputs for the same input! In this session, you learn which inputs are legal (**domain**, including factoring quadratic denominators), what outputs can come out (**range**, including rational shifts and inverse swaps), how to chain two machines together (**composition** & composite domains), algebraic fraction shortcuts, and how **logarithms** undo exponents.',
    keyConcepts: [
      '**Domain** = all legal inputs $x$ (no dividing by 0, no negative under $\\sqrt{\\phantom{x}}$, no $\\le 0$ inside logs; factor quadratics like $x^2-9x+18=(x-3)(x-6)$)',
      '**Range of $a/(bx+c)+d$** = $\\mathbb{R} \\setminus \\{d\\}$ because a non-zero fraction can never equal $0$',
      '**Inverse ($f^{-1}$)** swaps inputs and outputs: **$\\text{Range}(f^{-1}) = \\text{Domain}(f)$** and **$\\text{Domain}(f^{-1}) = \\text{Range}(f)$**',
      '**One-to-one (Injective)** = different inputs never share the same output; **Onto (Surjective)** = every target output gets hit',
      '**Composite $(h \\circ g)(x) = h(g(x))$** = inner machine $g$ first, then outer $h$; domain checks **both** $g(x)$ valid AND $h(g(x))$ valid',
      '**Algebraic fractions & Logarithms**: $\\frac{1}{a-b}+\\frac{1}{a+b} = \\frac{2a}{a^2-b^2}$, and $\\log(a^k) = k\\log a$',
    ],
    learningObjectives: [
      'Spot illegal inputs (dividing by zero—including factoring quadratics like $x^2-9x+18$—negative square roots, $\\le 0$ inside logs).',
      'Find the range of $a/(bx+c)+d$ and use $\\text{Range}(f^{-1}) = \\text{Domain}(f)$ without computing $f^{-1}$.',
      'Chain two functions inside-out and find the full domain of $(h \\circ g)(x)$ by checking both inner and outer rules.',
      'Combine fractions like $\\frac{1}{a-b} + \\frac{1}{a+b}$ and apply $\\log_b(x) = y \\iff b^y = x$ and $\\log(a^k) = k\\log a$.',
    ],
    definitions: [
      {
        title: 'Function, Domain, Co-domain & Range (The Vending Machine)',
        content:
          'Write $f: A \\to B$. Here $A$ is the **domain** (allowed input buttons), $B$ is the **co-domain** (output menu), and the **range** is the set of outputs $f(a)$ that actually come out. For $f(x) = \\frac{a}{bx+c} + d$ ($a \\neq 0$), the fraction can never equal $0$, so the range is $\\mathbb{R} \\setminus \\{d\\}$.',
      },
      {
        title: 'One-to-One, Onto & The Inverse Domain/Range Swap',
        content:
          '- **One-to-one (injective):** No two different inputs give the same output.\n- **Onto (surjective):** Nothing on the output menu $B$ is left unused.\n- **Invertible:** Has an undo button $f^{-1}$, which swaps domain and range: **$\\text{Range}(f^{-1}) = \\text{Domain}(f)$** and **$\\text{Domain}(f^{-1}) = \\text{Range}(f)$**.',
      },
      {
        title: 'Logarithm = Missing Exponent',
        content:
          'Don’t let the word "logarithm" scare you! $\\log_b(x) = y$ means **$b^y = x$**. Example: $\\log_7(49) = 2$ because $7^2 = 49$. In this course: $\\log x$ means base $10$ ($\\log_{10} x$), and $\\ln x$ means base $e \\approx 2.718$ ($\\log_e x$).',
      },
    ],
    theorems: [
      {
        title: 'Composite Functions & Two-Checkpoint Domain Rule',
        content:
          'In $(h \\circ g)(x) = h(g(x))$, always work **inside out** ($g$ first, then $h$). For $x$ to be in the domain of $h \\circ g$, BOTH must hold: (1) $x$ is in $\\text{Domain}(g)$, AND (2) $g(x)$ is in $\\text{Domain}(h)$.',
      },
      {
        title: 'The 3 Logarithm Shortcuts & Fraction Addition',
        content:
          '- $\\log_b(xy) = \\log_b x + \\log_b y$, $\\quad\\log_b(x/y) = \\log_b x - \\log_b y$, $\\quad\\log_b(x^r) = r\\log_b x$\n- **Common denominator trick:** $\\frac{1}{a-b} + \\frac{1}{a+b} = \\frac{(a+b)+(a-b)}{(a-b)(a+b)} = \\frac{2a}{a^2 - b^2}$.',
      },
    ],
    formulas: [
      {
        id: 'f-s01-1',
        sessionId: 's01',
        title: 'Composite Function (Inside-Out) & Domain',
        latex: '(h \\circ g)(x) = h(g(x)), \\quad x \\in \\text{Dom}(h \\circ g) \\iff x \\in \\text{Dom}(g) \\text{ and } g(x) \\in \\text{Dom}(h)',
        note: 'First check what breaks g(x), then check what makes g(x) break h!',
        highYield: true,
      },
      {
        id: 'f-s01-2',
        sessionId: 's01',
        title: 'Power ↔ Logarithm Switch',
        latex: '\\log_b(x) = y \\iff b^y = x \\quad (b > 0, b \\neq 1, x > 0)',
        note: 'Read log_b(x) as "what power of b makes x?".',
        highYield: true,
      },
      {
        id: 'f-s01-3',
        sessionId: 's01',
        title: 'Logarithm Product, Quotient & Power Rules',
        latex: '\\log_b(xy) = \\log_b x + \\log_b y, \\quad \\log_b\\!\\left(\\frac{x}{y}\\right) = \\log_b x - \\log_b y, \\quad \\log_b(x^r) = r\\log_b x',
        note: 'Pull exponents out front: log(11^66) = 66 * log(11).',
        highYield: true,
      },
      {
        id: 'f-s01-4',
        sessionId: 's01',
        title: 'Change of Base Formula (Calculator Trick)',
        latex: '\\log_a(x) = \\frac{\\log_b(x)}{\\log_b(a)} = \\frac{\\ln x}{\\ln a}',
        note: 'If your calculator only has log10 or ln, divide ln(x) by ln(base).',
        highYield: true,
      },
      {
        id: 'f-s01-5',
        sessionId: 's01',
        title: 'Inverse Domain/Range Swap & Undo Check',
        latex: '\\text{Range}(f^{-1}) = \\text{Domain}(f), \\qquad \\text{Domain}(f^{-1}) = \\text{Range}(f)',
        note: 'No need to solve for f^{-1}(x) just to find Range(f^{-1})!',
        highYield: true,
      },
      {
        id: 'f-s01-6',
        sessionId: 's01',
        title: 'Rational Shift Range',
        latex: 'g(x) = \\frac{a}{bx + c} + d \\; (a \\neq 0) \\implies \\text{Domain} = \\mathbb{R} \\setminus \\left\\{-\\frac{c}{b}\\right\\}, \\; \\text{Range} = \\mathbb{R} \\setminus \\{d\\}',
        note: 'Fraction never equals 0, so output never equals d.',
        highYield: true,
      },
      {
        id: 'f-s01-7',
        sessionId: 's01',
        title: 'Difference of Squares & Fraction Sum',
        latex: '\\frac{1}{a - b} + \\frac{1}{a + b} = \\frac{(a + b) + (a - b)}{a^2 - b^2} = \\frac{2a}{a^2 - b^2}',
        note: 'Common denominator is (a-b)(a+b) = a^2 - b^2.',
      },
    ],
    pitfalls: [
      '**Domain checklist (3 things that break real math):** (1) **Denominators cannot be $0$** — factor quadratics like $x^2 - 9x + 18 = (x-3)(x-6)$ and remember $x^2 - 9 = 0$ has TWO solutions ($\\pm 3$)! (2) **Inside $\\sqrt{\\phantom{x}}$ must be $\\ge 0$**. (3) **Inside $\\log$ / $\\ln$ must be $> 0$**.',
      '**Composite domain trap:** When finding the domain of $h(g(x))$, you MUST exclude numbers that break the inner $g(x)$ **AND** numbers that make $g(x)$ break the outer $h$!',
      '**Range vs Domain mix-up:** $\\text{Range}(f^{-1}) = \\text{Domain}(f)$ (the $x$ that breaks the denominator of $f$), while $\\text{Range}(f)$ skips the horizontal shift $+d$.',
      'In WiseFlow, if `±` is already printed in front of an answer box, type ONLY the positive number!',
    ],
  },
  {
    id: 's02',
    number: '02',
    week: 'Week 37',
    title: 'Numeral Systems',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/02_Numeral_Systems/',
    overview:
      'Normal numbers are **base 10** (columns worth $1, 10, 100\\dots$). Computers only have electrical switches (`0` OFF, `1` ON), so they use **base 2 (binary)** with place values $1, 2, 4, 8, 16, 32, 64\\dots$, and group 4 bits into **base 16 (hexadecimal)** for readability. Here you learn converting both ways (Decimal $\\leftrightarrow$ Binary $\\leftrightarrow$ Hex), left-padding odd-length bitstrings, carrying at `16` in hex, mixed-base addition, and counting fixed-suffix binary strings.',
    keyConcepts: [
      '**Positional value**: every digit multiplies $\\text{base}^{\\text{position}}$, counting $0, 1, 2, \\dots$ from **right to left**',
      '**Decimal $\\to$ Binary**: subtract largest powers of 2 OR divide repeatedly by 2 and read remainders **bottom-to-top**',
      '**Binary $\\to$ Hex (4-bit nibbles)**: chop 4 bits from **right to left**; pad leading `0`s on the **left** if the bit length isn’t divisible by 4 (e.g. 15 bits $\\to$ 16 bits)',
      '**Hex Addition & Carrying**: carry `1` whenever a column sum reaches **$16$** (e.g. $A + 7 = 17 = 16 + 1 \\to$ write `1`, carry `1`)',
      '**Mixed-Base Arithmetic** (`2A_16 + 11010_2`): convert both operands to a common base (decimal or binary) before adding',
      '**Counting Fixed-Pattern Strings**: locking $k$ out of $n$ bits leaves $n - k$ free bits $\\implies 2^{n-k}$ strings',
    ],
    learningObjectives: [
      'Convert binary/hex to decimal and convert decimal back to binary step-by-step.',
      'Pad odd-length binary strings (like 15-bit) with leading `0`s on the left to convert cleanly to hex.',
      'Add hex numbers with carrying at 16 and solve mixed-base additions like `2A_16 + 11010_2`.',
      'Count binary strings of length $n$ with a fixed $k$-bit prefix or suffix using $2^{n-k}$.',
    ],
    definitions: [
      {
        title: 'Place Value (How Every Base Works)',
        content:
          'In base 10, $342 = 3\\cdot 10^2 + 4\\cdot 10^1 + 2\\cdot 10^0$. In base $b$, swap $10$ for $b$! Always start numbering the exponent at **$0$ on the far right**.',
      },
      {
        title: 'Hexadecimal Letters (A–F) & Carrying at 16',
        content:
          '**A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**. When adding in hex, if two digits add to $16$ or more (like $A + 7 = 17$), subtract $16$ to get the written digit (`1`) and carry **`+1`** to the next column left!',
      },
      {
        title: 'Shannon Entropy (Surprise / Information)',
        content:
          '$H(X) = -\\sum p(x_i)\\log_2 p(x_i)$ bits. A fair coin has $H = 1$ bit (maximum surprise for 2 choices). A weighted coin that almost always lands heads has lower entropy.',
      },
    ],
    theorems: [
      {
        title: '4-Bit Nibble Trick & Leading-Zero Padding',
        content:
          'Because $16 = 2^4$, every group of **4 binary digits** converts straight to 1 hex digit. Always group from **right to left**! If the leftmost chunk is short (for instance, a 15-bit number leaves 3 bits on the far left), pad `0`s on the **left** (`101` $\\to$ `0101`).',
      },
      {
        title: 'Mixed-Base Rule & Fixed-Suffix Strings',
        content:
          '- **Mixed-base arithmetic:** Convert both numbers to decimal (or both to binary), operate, then convert to the target base.\n- **Fixed-pattern bitstrings:** An $n$-bit string with $k$ locked bits (e.g. ending in `000`) has $n - k$ free bits, giving $2^{n-k}$ strings.',
      },
    ],
    formulas: [
      {
        id: 'f-s02-1',
        sessionId: 's02',
        title: 'Place-Value Expansion (Any Base b)',
        latex: '(d_k \\cdots d_1 d_0)_b = \\sum_{i=0}^{k} d_i \\cdot b^i',
        note: 'Start at i = 0 on the far right (b^0 = 1).',
        highYield: true,
      },
      {
        id: 'f-s02-2',
        sessionId: 's02',
        title: 'Hexadecimal Digit Values',
        latex: 'A=10,\\; B=11,\\; C=12,\\; D=13,\\; E=14,\\; F=15',
        note: 'In hex addition, carry 1 whenever a column reaches 16.',
        highYield: true,
      },
      {
        id: 'f-s02-3',
        sessionId: 's02',
        title: 'Binary Fractions (After the Dot)',
        latex: '0.b_1 b_2 b_3\\ldots_2 = b_1\\cdot \\frac{1}{2} + b_2\\cdot \\frac{1}{4} + b_3\\cdot \\frac{1}{8} + \\cdots',
        note: 'Each step right cuts the value in half (0.5, 0.25, 0.125...).',
      },
      {
        id: 'f-s02-4',
        sessionId: 's02',
        title: 'Shannon Entropy',
        latex: 'H(X) = -\\sum_{i=1}^{n} p(x_i)\\log_2 p(x_i) \\;\\text{bits}',
        note: 'Base-2 log gives the answer in bits.',
      },
      {
        id: 'f-s02-5',
        sessionId: 's02',
        title: 'Binary Strings With Fixed Suffix/Prefix',
        latex: '\\#(\\text{n-bit strings with k locked bits}) = 2^{n - k}',
        note: 'Example: 7-bit strings ending in 000 -> 2^(7-3) = 2^4 = 16.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Group from the RIGHT & pad on the LEFT!** For 15-bit `101010111010100`, grouping from the right gives `101 | 0101 | 1101 | 0100` $\\to$ pad left `0` to `0101` $= \\text{55D4}_{16}$. Padding on the right changes the value!',
      '**Hex carry trap:** In `12A + 37`, $A + 7 = 17$ is NOT `7` carry 1 (that’s base 10!). Since $17 = 16 + 1$, write **`1`** and carry **`1`** to get `161₁₆`!',
      '**Shuffled expansion trap (e.g. Paper 39 Q5/Q6, Paper 64 Q8b):** Exam questions scramble powers of $16$ or skip `0` terms. Match every digit to its exact exponent!',
    ],
  },
  {
    id: 's03',
    number: '03',
    week: 'Week 38',
    title: 'Set Theory',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/03_Set_Theory/',
    overview:
      'A **set** is a bag of unique items—order doesn’t matter and **duplicates are not allowed**. You’ll learn how to read set-builder rules (including modulo conditions like $b \\equiv 0 \\pmod 2$), combine bags (**union** $\\cup$), find overlaps (**intersection** $\\cap$), remove items (**difference** $-$), negate sets ($B^c$ or overbar $\\bar{B}$), pair up items (**Cartesian product** $\\times$), and evaluate membership tables respecting **$\\cap$-before-$\\cup$ precedence**.',
    keyConcepts: [
      '**Set rules**: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$, no duplicates allowed, $|A|$ = count of items in $A$',
      '**Modulo set-builder**: $b \\equiv 0 \\pmod 2$ means *"remainder $0$ when divided by $2$"* (even numbers!)',
      '**Operations & Overbar**: $\\cup$ (OR), $\\cap$ (AND), $A - B$ (in $A$, NOT in $B$), $B^c$ or $\\bar{B}$ (complement: NOT in $B$)',
      '**Precedence in Membership Tables**: $\\cap$ (AND) binds tighter than $\\cup$ (OR)—evaluate $\\cap$ BEFORE $\\cup$!',
      '**Power set $\\mathcal{P}(A)$**: $2^{|A|}$ subsets; **Cartesian product ($A \\times B$)**: $|A| \\times |B|$ ordered pairs',
    ],
    learningObjectives: [
      'Translate modulo and inequality set-builder definitions (like $b \\equiv 0 \\pmod 2$ or $n > 5$) into concrete lists.',
      'Read 2- and 3-circle Venn diagrams accurately (including nested circles and expressions like $|(C-B)\\cup A|$).',
      'Use $|A \\cup B| = |A| + |B| - |A \\cap B|$ so you never double-count the overlap.',
      'Evaluate membership tables with $\\bar{B}$ complements and $\\cap$-before-$\\cup$ precedence, and read the column as binary.',
    ],
    definitions: [
      {
        title: 'Number Sets & Modulo Conditions',
        content:
          '- $\\mathbb{N}$ = natural numbers ($0, 1, 2, \\dots$; watch for $0 < a$ when $0$ is excluded!)\n- $\\mathbb{Z}$ = all integers ($\\dots, -2, -1, 0, 1, 2, \\dots$)\n- $b \\equiv 0 \\pmod 2$ means **divisible by 2 (even)**; $b \\equiv 1 \\pmod 2$ means **odd**.',
      },
      {
        title: 'Core Set Operations & Complement Notations',
        content:
          '- **Union $A \\cup B$:** In $A$ or $B$ (or both)\n- **Intersection $A \\cap B$:** In BOTH $A$ and $B$\n- **Difference $A \\setminus B$ ($A - B$):** In $A$, NOT in $B$\n- **Complement $B^c$ or $\\bar{B}$:** Everything in the universe $U$ that is NOT in $B$\n- **Symmetric difference $A \\oplus B$:** In one or the other, NOT both',
      },
      {
        title: 'Cartesian Product $A \\times B$',
        content:
          'Every possible ordered pair $(a, b)$ with first item from $A$ and second item from $B$: $|A \\times B| = |A| \\cdot |B|$.',
      },
    ],
    theorems: [
      {
        title: 'Operator Precedence: ∩ Binds Tighter Than ∪!',
        content:
          'Just as multiplication happens before addition in arithmetic, **$\\cap$ (intersection) is evaluated BEFORE $\\cup$ (union)** unless parentheses group otherwise. Thus $(A \\cup B) \\cap C \\cup (A \\cup \\bar{B}) \\cap C$ means $[(A \\cup B) \\cap C] \\cup [(A \\cup \\bar{B}) \\cap C]$.',
      },
      {
        title: 'De Morgan’s Laws & No Double-Counting',
        content:
          '- **De Morgan:** $(A \\cup B)^c = A^c \\cap B^c$ and $(A \\cap B)^c = A^c \\cup B^c$ (complement flips $\\cup \\leftrightarrow \\cap$).\n- **Inclusion–Exclusion:** $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
      },
    ],
    formulas: [
      {
        id: 'f-s03-1',
        sessionId: 's03',
        title: 'Union Size (No Double-Counting)',
        latex: '|A \\cup B| = |A| + |B| - |A \\cap B|',
        note: 'Add both sets, then subtract the overlap once.',
        highYield: true,
      },
      {
        id: 'f-s03-2',
        sessionId: 's03',
        title: 'Number of Subsets (Power Set)',
        latex: '|\\mathcal{P}(A)| = 2^{|A|}',
        note: 'Each item has 2 choices (in or out), so 2 × 2 × ... × 2.',
        highYield: true,
      },
      {
        id: 'f-s03-3',
        sessionId: 's03',
        title: 'Cartesian Product Size',
        latex: '|A \\times B| = |A| \\cdot |B|',
        note: 'Multiply the sizes of the two sets.',
        highYield: true,
      },
      {
        id: 'f-s03-4',
        sessionId: 's03',
        title: 'De Morgan’s Laws',
        latex: '\\overline{A \\cup B} = \\bar{A} \\cap \\bar{B}, \\qquad \\overline{A \\cap B} = \\bar{A} \\cup \\bar{B}',
        note: 'Same as (A U B)^c = A^c ∩ B^c using overbar notation.',
        highYield: true,
      },
      {
        id: 'f-s03-5',
        sessionId: 's03',
        title: 'Difference & Symmetric Difference',
        latex: 'A \\setminus B = A \\cap \\bar{B}, \\qquad A \\oplus B = (A \\setminus B) \\cup (B \\setminus A)',
        note: 'In membership tables: A - B is 1 only when A=1 and B=0.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Precedence trap (Paper 64 Q20):** Always compute **$\\cap$ BEFORE $\\cup$** when parentheses don’t cover the whole expression!',
      '**Strict `<` / `>` vs `≤` / `≥` trap:** Check whether endpoints are included! In $0 < a \\le 120$, $0$ is excluded (`1..120`); in $5 < n < 22$ even, $6$ and $20$ are included (`6..20`).',
      '**Nested Venn diagrams (Paper 39 Q12):** If circle $B$ sits *inside* circle $A$, every element of $B$ is ALSO inside $A$!',
      '**Membership tables:** Read the final column **top-to-bottom** as a binary number (first row = leftmost/highest bit).',
    ],
  },
  {
    id: 's04',
    number: '04',
    week: 'Week 39',
    title: 'Combinatorics and Probability Theory',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/04_Combinatorics_and_Probability_Theory/',
    overview:
      '**Combinatorics** is smart counting—multiplying choices instead of listing millions of possibilities, including **mixed-role committees** that combine ordered titles with unordered seats. **Probability** turns those counts into a number between `0` and `1`, from power-of-10 ratios and two-dice outcomes to repeated **"at least one"** trials.',
    keyConcepts: [
      '**Multiplication Rule**: step 1 ($n_1$ choices) $\\times$ step 2 ($n_2$ choices)',
      '**Order matters (Permutation)** vs **Order doesn’t matter (Combination)**',
      '**Mixed-Role Committees**: fill named titles sequentially ($15\\cdot 14\\cdot 13$), then multiply by $\\binom{\\text{remaining}}{k}$ for identical members',
      '**Power-of-10 Probabilities**: $100\\text{ million} = 10^8$, $11$ digits $= 10^{11} \\implies 10^8 / 10^{11} = 10^{-3}$',
      '**Repeated "At Least One" Shortcut**: $P(\\text{at least one in } n \\text{ trials}) = 1 - P(\\text{none})^n$',
    ],
    learningObjectives: [
      'Pick the right counting formula—and combine permutations with combinations for mixed-role committees.',
      'Compute two-dice probabilities (like two different numbers: $30/36$) and power-of-10 code probabilities.',
      'Use $1 - P(\\text{none})$ both for unequal multi-stage tests and for repeated independent trials like $1 - (1/2)^3$.',
    ],
    definitions: [
      {
        title: 'The 2-Question Counting Cheat Code',
        content:
          'Whenever a question asks *"How many ways?"*, ask:\n1. **Can items repeat?**\n2. **Does order matter?**\n- Repeat + Order matters (5-digit PIN): **$n^r$**\n- No repeat + Order matters (Chair, Vice-Chair, Secretary): **$P(n,r) = \\frac{n!}{(n-r)!}$**\n- No repeat + Order ignored (2 identical members): **$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$**',
      },
      {
        title: 'Mixed-Role Committees & Powers of 10',
        content:
          '- **Mixed committee:** Pick named roles in order ($15\\cdot 14\\cdot 13$), then choose $2$ remaining indistinguishable members with $\\binom{12}{2}$.\n- **Powers of 10:** $10^3 = 1{,}000$, $10^6 = 1\\text{ million}$, $10^8 = 100\\text{ million}$, $10^9 = 1\\text{ billion}$.',
      },
    ],
    theorems: [
      {
        title: 'The "At Least One" Trick (Single & Repeated Trials)',
        content:
          'Never add probabilities to get "at least one"! Instead, subtract the single opposite case (ALL fail / ALL opposite) from $1$:\n- Two tests: $1 - (1 - p_1)(1 - p_2)$\n- $n$ repeated identical trials (e.g. 3 dice rolls): $1 - (P(\\text{opposite}))^n$.',
      },
    ],
    formulas: [
      {
        id: 'f-s04-1',
        sessionId: 's04',
        title: 'Permutations (Order Matters, No Repeats)',
        latex: 'P(n, r) = \\frac{n!}{(n - r)!}',
        note: 'Multiply down r times: n × (n-1) × ...',
        highYield: true,
      },
      {
        id: 'f-s04-2',
        sessionId: 's04',
        title: 'Combinations (Order Ignored, No Repeats)',
        latex: '\\binom{n}{r} = \\frac{n!}{r!(n - r)!}',
        note: 'Same as P(n,r) divided by r! to ignore order.',
        highYield: true,
      },
      {
        id: 'f-s04-3',
        sessionId: 's04',
        title: 'Ordered With Repeats (PINs / Digit Codes)',
        latex: 'n^r \\qquad \\text{and} \\qquad \\frac{10^a}{10^b} = 10^{a-b}',
        note: 'n choices per slot, r slots (e.g. 10^11 for 11 digits).',
        highYield: true,
      },
      {
        id: 'f-s04-4',
        sessionId: 's04',
        title: 'Unordered With Repeats (Stars & Bars)',
        latex: '\\binom{n + r - 1}{r}',
        note: 'Choosing r items from n types when repeats are allowed and order is ignored.',
      },
      {
        id: 'f-s04-5',
        sessionId: 's04',
        title: 'Addition, Complement & Repeated "At Least One"',
        latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(\\ge 1 \\text{ in } n) = 1 - q^n',
        note: 'For 3 dice rolls, at least one odd = 1 - (1/2)^3 = 7/8.',
        highYield: true,
      },
      {
        id: 'f-s04-6',
        sessionId: 's04',
        title: 'Binomial Theorem',
        latex: '(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k',
      },
    ],
    pitfalls: [
      '**Never just add probabilities for "at least one"!** Use $1 - P(\\text{ALL fail})$.',
      '**Mixed-role committee trap (Paper 36 Q9):** Don’t use $\\binom{15}{5}$ (treats Chair = Member!) and don’t use $P(15,5)$ (treats Member 1 $\\neq$ Member 2!). Multiply $15\\cdot 14\\cdot 13 \\cdot \\binom{12}{2}$.',
      'Don’t round numbers in the middle of a multi-stage calculation (like 3 validation gates). Keep full decimals until the very end!',
    ],
  },
  {
    id: 's05',
    number: '05',
    week: 'Week 40',
    title: "Conditional Probabilities and Bayes' Theorem",
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/05_Conditional_Probabilities_and_Bayes_Theorem/',
    overview:
      '**Conditional probability** $P(A \\mid B)$ means: *"Suppose we ALREADY know $B$ happened—now what’s the chance of $A$?"* Whatever sits after the bar $\\mid$ becomes your new universe (the denominator!). You’ll learn to fill $3\\times 3$ contingency tables from word clues, check **statistical independence** ($P(A \\mid B) = P(A)$), combine dice events ($P(A\\cup B)$), and invert probabilities with **Bayes’ Theorem** using the intuitive **Table-of-1,000** method.',
    keyConcepts: [
      '**Vertical bar $\\mid$ means "given that"** — whatever is on the RIGHT side of $\\mid$ is your denominator',
      '**Multiplication Rule**: $P(A \\cap B) = P(B) \\cdot P(A \\mid B) = P(A) \\cdot P(B \\mid A)$',
      '**Statistical Independence test**: $A$ & $B$ are independent iff $P(A \\mid B) = P(A)$ (equivalently $P(A \\cap B) = P(A)P(B)$)',
      '**3×3 Contingency Tables**: fill missing cells like Sudoku using row/column totals before computing joint or conditional odds',
      '**Bayes’ Theorem (Table-of-1,000)**: turn percentages into counts out of 1,000 (e.g. spam vs valid `"free"` emails) to flip $P(+ \\mid \\text{Spam})$ into $P(\\text{Valid} \\mid +)$',
    ],
    learningObjectives: [
      'Build a complete $3\\times 3$ contingency table from clues and distinguish $P(A\\cap B)$, $P(A\\mid B)$, and $P(B\\mid A)$.',
      'Test statistical independence by comparing $P(A \\mid B)$ directly against overall $P(A)$.',
      'Solve missing-conditional problems using the 100-student $2\\times 2$ count grid.',
      'Solve Bayes’ Theorem problems (like spam filtering) cleanly using the Table-of-1,000 method.',
    ],
    definitions: [
      {
        title: 'Conditional Probability (Zooming In)',
        content:
          '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$. Filter the table down to ONLY the row or column for $B$, then divide the overlap cell by $B$’s subtotal (NOT the grand total!).',
      },
      {
        title: 'Independent vs. Disjoint (Never Mix These Up!)',
        content:
          '- **Independent:** Knowing $B$ does NOT shift $A$’s odds: **$P(A \\mid B) = P(A)$** and $P(A \\cap B) = P(A)P(B)$.\n- **Disjoint (Mutually Exclusive):** Cannot happen together ($P(A \\cap B) = 0$), so $P(A \\cup B) = P(A) + P(B)$. (Two non-empty disjoint events are NEVER independent!)',
      },
    ],
    theorems: [
      {
        title: 'Law of Total Probability (Split & Add)',
        content:
          'Split the world into non-overlapping groups $B$ and $B^c$, multiply down each branch, and add:\n$P(A) = P(A \\mid B)P(B) + P(A \\mid B^c)P(B^c)$.',
      },
      {
        title: "Bayes' Theorem & Table-of-1,000 Method",
        content:
          'To flip $P(+ \\mid \\text{Group})$ into $P(\\text{Group} \\mid +)$ without memorizing messy fractions, imagine **1,000 items**, split them into groups, count how many trigger $+$ in each group, and take $\\frac{\\text{target group with }+}{\\text{ALL items with }+}$!',
      },
    ],
    formulas: [
      {
        id: 'f-s05-1',
        sessionId: 's05',
        title: 'Conditional Probability',
        latex: 'P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)} \\quad (P(B) > 0)',
        note: 'What comes AFTER the "|" goes in the denominator!',
        highYield: true,
      },
      {
        id: 'f-s05-2',
        sessionId: 's05',
        title: 'General Multiplication Rule',
        latex: 'P(A \\cap B) = P(B)\\,P(A \\mid B) = P(A)\\,P(B \\mid A)',
        note: 'Use this to turn a conditional probability back into an overlap P(A ∩ B).',
        highYield: true,
      },
      {
        id: 'f-s05-3',
        sessionId: 's05',
        title: 'Law of Total Probability',
        latex: 'P(A) = P(A \\mid B)P(B) + P(A \\mid B^c)P(B^c) = \\sum_{i=1}^{n} P(A \\mid B_i)P(B_i)',
        note: 'Weighted average across non-overlapping groups.',
        highYield: true,
      },
      {
        id: 'f-s05-4',
        sessionId: 's05',
        title: "Bayes' Theorem",
        latex: 'P(B_j \\mid A) = \\frac{P(A \\mid B_j) P(B_j)}{\\sum_i P(A \\mid B_i) P(B_i)}',
        note: 'Or count out of 1,000: (Group j with A) / (Total with A).',
        highYield: true,
      },
      {
        id: 'f-s05-5',
        sessionId: 's05',
        title: 'Statistical Independence Check',
        latex: 'A \\perp B \\iff P(A \\mid B) = P(A) \\iff P(A \\cap B) = P(A)\\,P(B)',
        note: 'If P(A | B) != P(A), the events are NOT independent!',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Wrong denominator trap:** $P(A \\mid B)$ divides by $B$’s subtotal, whereas $P(A \\cap B)$ divides by the **grand total**, and $P(B \\mid A)$ divides by $A$’s subtotal!',
      '**Flipping "no" vs "yes" trap:** If 40% have **no** health issues, then $100\\% - 40\\% = 60\\%$ **do** have health issues!',
      '**WiseFlow decimal prefix trap:** If the box says `0,0[ ]` and your answer is `0.036` or `0.05` or `0.06` or `0.08`, skip the `0.0` part and enter `36`, `5`, `6`, or `8`!',
    ],
  },
  {
    id: 's06',
    number: '06',
    week: 'Week 41',
    title: 'Descriptive Statistics',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/06_Descriptive_Statistics/',
    overview:
      'Descriptive statistics summarizes raw numbers into center (**mean**, **median**, **mode**) and spread (**variance**, **standard deviation**, **CV**, **quartiles** & **IQR**). You’ll also learn how outliers pull the mean far away from the median, how to split odd-$n$ lists cleanly for quartiles, how **Mild ($1.5\\cdot IQR$)** vs **Extreme ($3\\cdot IQR$)** outlier fences differ, why **Empirical Rule** requires a bell shape (not flat or multimodal!), and how Python’s `ddof=1` differs from `np.std(x)`.',
    keyConcepts: [
      '**Mean ($\\bar{x}$)** = sensitive to huge outliers; **Median** = middle sorted value, resistant to outliers!',
      '**Sample Variance ($s^2$)** & **Sample Standard Deviation ($s$)**: divide by **$n - 1$** (`ddof=1` in NumPy!), NOT $n$',
      '**Coefficient of Variation ($CV$)**: $(s / \\bar{x}) \\times 100\\%$ compares relative spread across different scales',
      '**Odd-$n$ Quartiles**: **exclude the single middle value** before splitting into lower and upper halves for $Q_1$ and $Q_3$',
      '**Mild ($1.5\\cdot IQR$) vs Extreme ($3\\cdot IQR$) Fences**: beyond $Q_3 + 1.5\\cdot IQR$ is Mild; beyond $Q_3 + 3\\cdot IQR$ is Extreme!',
      '**Empirical Rule & Shape**: ~68.3% inside $\\pm 1s$, ~95.4% inside $\\pm 2s$, ~99.7% inside $\\pm 3s$ — ONLY if data is single-peaked bell-shaped (NOT flat/multimodal/skewed!)',
    ],
    learningObjectives: [
      'Compute mean, median, sample variance $s^2$, sample standard deviation $s$, and $CV$ by hand (knowing the `ddof=1` trap).',
      'Find $Q_1$, $Q_3$, and $IQR$ for BOTH even-$n$ and odd-$n$ datasets (excluding the middle item when $n$ is odd).',
      'Classify outliers as Mild ($1.5\\cdot IQR$) or Extreme ($3\\cdot IQR$), and understand how outliers pull Mean vs Median.',
      'Check Empirical Rule percentages AND distribution shape to spot non-normal flat or multimodal data.',
    ],
    definitions: [
      {
        title: 'Mean vs. Median (Outlier Effect)',
        content:
          '- **Mean $\\bar{x}$:** Sum divided by $n$. One huge outlier (like `1200` among `45..200`) drags the mean dramatically upward.\n- **Median:** Exact middle of the **sorted** list. Ignores how big or small extreme tails are (**resistant**).',
      },
      {
        title: 'Quartiles & Mild vs. Extreme Fences (Book Method)',
        content:
          '1. **Sort** smallest to largest.\n2. Split into lower and upper halves (**if $n$ is odd, drop the middle value from both halves!**).\n3. $Q_1$ = median of lower half; $Q_3$ = median of upper half; $IQR = Q_3 - Q_1$.\n4. **Mild outlier:** outside $1.5\\cdot IQR$ from $Q_1, Q_3$ (but inside $3\\cdot IQR$).\n5. **Extreme outlier:** strictly past **$Q_1 - 3\\cdot IQR$** or **$Q_3 + 3\\cdot IQR$**!',
      },
    ],
    theorems: [
      {
        title: 'Empirical Rule & Shape Check (When Is Data Normal?)',
        content:
          'For a smooth bell-shaped (Gaussian) curve: ~**68.3%** falls in $\\bar{x} \\pm 1s$, ~**95.4%** in $\\bar{x} \\pm 2s$, ~**99.7%** in $\\bar{x} \\pm 3s$. Having Mean $\\approx$ Median is **not enough**: if values are flat/uniform or have a gap (multimodal), they are NOT normally distributed!',
      },
    ],
    formulas: [
      {
        id: 'f-s06-1',
        sessionId: 's06',
        title: 'Mean (Average)',
        latex: '\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i',
        note: 'Pulled toward extreme outliers; Median resists outliers.',
        highYield: true,
      },
      {
        id: 'f-s06-2',
        sessionId: 's06',
        title: 'Sample Variance & Sample Std Dev',
        latex: 's^2 = \\frac{1}{n - 1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2, \\qquad s = \\sqrt{s^2}',
        note: 'Always divide by (n - 1) for a sample! In NumPy: ddof=1.',
        highYield: true,
      },
      {
        id: 'f-s06-3',
        sessionId: 's06',
        title: 'Coefficient of Variation (Relative Spread)',
        latex: 'CV = \\frac{s}{\\bar{x}} \\times 100\\%',
        note: 'Uses sample std dev s (n - 1), expressed as a percentage.',
        highYield: true,
      },
      {
        id: 'f-s06-4',
        sessionId: 's06',
        title: 'Mild (1.5×IQR) & Extreme (3×IQR) Outlier Fences',
        latex: 'IQR = Q_3 - Q_1, \\quad \\text{Mild: } Q_3 + 1.5\\cdot IQR, \\quad \\text{Extreme: } Q_3 + 3\\cdot IQR',
        note: 'Same multipliers below Q_1: Q_1 - 1.5*IQR and Q_1 - 3*IQR.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Odd-$n$ quartile trap (Paper 36 Q28):** For 11 sorted numbers, **exclude the 6th (middle) number** before taking the median of the lower 5 and upper 5!',
      '**Mild vs Extreme trap:** Check $Q_3 + 3\\cdot IQR$ (not just $1.5\\cdot IQR$!) when asked whether an outlier is Mild or Extreme.',
      '**Empirical Rule trap (Paper 64 Q31):** Don’t just check Mean $\\approx$ Median—check if the data is actually bell-shaped and whether ~68.3% lands within $\\bar{x} \\pm 1s$!',
      '**Huge Python trap:** `np.std(x)` and `np.var(x)` divide by **$n$** (`ddof=0`) by default! Pass `ddof=1` for sample statistics.',
    ],
  },
];
