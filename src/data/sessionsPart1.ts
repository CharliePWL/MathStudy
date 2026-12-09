import { SessionData } from '../types';

export const SESSIONS_PART_1: SessionData[] = [
  {
    id: 's01',
    number: '01',
    week: 'Week 36',
    title: 'Functions',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/01_Functions/',
    day: 1,
    overview:
      'Think of a **function** like a vending machine: you put an input $x$ in, and it ALWAYS gives you **one** predictable output $f(x)$ out. Never two different outputs for the same input! In this session, you learn which inputs are legal (**domain**), what outputs can come out (**range**), how to chain two machines together (**composition**), how to run a machine backwards (**inverse**), and how **logarithms** undo exponents.',
    keyConcepts: [
      '**Domain** = all legal inputs $x$ (what won’t break the math, like dividing by 0)',
      '**Co-domain** = the target set of possible outputs; **Range** = the outputs that actually happen',
      '**One-to-one (Injective)** = different inputs never share the same output; **Onto (Surjective)** = every target output gets hit',
      '**Inverse ($f^{-1}$)** = the "undo" button (only exists if the function is both one-to-one and onto)',
      '**Composite $(f \\circ g)(x) = f(g(x))$** = plug $x$ into the inner machine $g$ first, then feed that result into $f$',
      '**Logarithms**: $\\log_b(x) = y$ literally asks: *"b to the power of WHAT gives x?"*',
    ],
    learningObjectives: [
      'Spot illegal inputs (dividing by zero, negative numbers under square roots, $\\le 0$ inside logs) to write the domain.',
      'Chain two functions together in the right order: inner first, outer second.',
      'Undo a function step-by-step to find its inverse $f^{-1}(x)$.',
      'Convert fluently between $b^y = x$ and $\\log_b(x) = y$ and solve basic log/exponential equations.',
    ],
    definitions: [
      {
        title: 'Function, Domain, Co-domain & Range (The Vending Machine)',
        content:
          'Write $f: A \\to B$. Here $A$ is the **domain** (the allowed input buttons), $B$ is the **co-domain** (the output menu), and the **range** is the set of outputs $f(a)$ that actually come out. Rule: every input $a \\in A$ produces **exactly one** output.',
      },
      {
        title: 'One-to-One, Onto & Invertible',
        content:
          '- **One-to-one (injective):** No two different inputs give the same output (if $f(a_1) = f(a_2)$, then $a_1 = a_2$).\n- **Onto (surjective):** Nothing on the output menu $B$ is left unused.\n- **Invertible:** A function only has an "undo" button $f^{-1}$ if it is BOTH one-to-one and onto.',
      },
      {
        title: 'Logarithm = Missing Exponent',
        content:
          'Don’t let the word "logarithm" scare you! $\\log_b(x) = y$ means **$b^y = x$**. Example: $\\log_2(8) = 3$ because $2^3 = 8$. In this course: $\\log x$ means base $10$ ($\\log_{10} x$), and $\\ln x$ means base $e \\approx 2.718$ ($\\log_e x$).',
      },
    ],
    theorems: [
      {
        title: 'Order Matters in Composition',
        content:
          'Putting on socks then shoes is NOT the same as shoes then socks! Likewise, $f(g(x))$ is usually NOT equal to $g(f(x))$. Always work from the **inside out**.',
      },
      {
        title: 'The 3 Logarithm Shortcuts',
        content:
          'Logs turn multiplying into adding, dividing into subtracting, and exponents into multiplying out front:\n- $\\log_b(xy) = \\log_b x + \\log_b y$\n- $\\log_b(x/y) = \\log_b x - \\log_b y$\n- $\\log_b(x^r) = r\\log_b x$',
      },
    ],
    formulas: [
      {
        id: 'f-s01-1',
        sessionId: 's01',
        title: 'Composite Function (Inside-Out)',
        latex: '(f \\circ g)(x) = f(g(x))',
        note: 'First plug x into g, then plug that answer into f.',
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
        note: 'Helps break apart messy expressions or pull x out of an exponent.',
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
        title: 'Inverse Undo Check',
        latex: 'f^{-1}(f(x)) = x \\quad \\text{and} \\quad f(f^{-1}(y)) = y',
        note: 'To find f^{-1}(x): write y = f(x), solve for x, then swap x and y.',
      },
      {
        id: 'f-s01-6',
        sessionId: 's01',
        title: 'Doubling / Growth Model',
        latex: 'f(t) = N_0 \\cdot 2^{t / T_d} \\quad \\text{or} \\quad f(t) = N_0 e^{kt}',
        note: 'N_0 = starting amount, T_d = time it takes to double.',
      },
    ],
    pitfalls: [
      '**Domain checklist (3 things that break real math):** (1) **Denominators cannot be $0$** — check EVERY fraction, and remember $x^2 - 9 = 0$ has TWO solutions ($+3$ and $-3$)! (2) **Inside a square root must be $\\ge 0$**. (3) **Inside a $\\log$ or $\\ln$ must be $> 0$**.',
      'When taking a square root of both sides, like $(x+1)^2 = e^2$, don’t forget BOTH $+$ and $-$ ($x + 1 = \\pm e$).',
      'To check if a function is onto (surjective), ask: "Can it actually reach EVERY number in the stated co-domain?" For example, $\\frac{x+1}{x-3}$ can never equal $1$, so into $\\mathbb{R}$ it is NOT onto.',
      'In WiseFlow, if `±` is already printed in front of an answer box, type ONLY the positive number!',
    ],
  },
  {
    id: 's02',
    number: '02',
    week: 'Week 37',
    title: 'Numeral Systems',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/02_Numeral_Systems/',
    day: 1,
    overview:
      'Normal numbers are **base 10** (each column is worth $1, 10, 100, 1000\\dots$ probably because humans have 10 fingers). Computers only have electrical switches (OFF = `0`, ON = `1`), so they use **base 2 (binary)** where columns are worth $1, 2, 4, 8, 16, 32\\dots$. Because long strings of 0s and 1s are hard for humans to read, programmers group bits into **base 8 (octal)** or **base 16 (hexadecimal)**.',
    keyConcepts: [
      '**Positional value**: every digit is multiplied by $\\text{base}^{\\text{position}}$, counting positions $0, 1, 2, \\dots$ from **right to left**',
      '**Binary (base 2)** uses digits `0, 1`; **Octal (base 8)** uses `0–7`; **Hexadecimal (base 16)** uses `0–9` then `A=10, B=11, C=12, D=13, E=14, F=15`',
      '**Fast Binary ↔ Hex shortcut**: 1 hex digit = exactly **4 binary bits** (group from right to left!)',
      '**Binary addition & multiplication**: works just like normal grade-school arithmetic, except you carry whenever a column reaches `2` instead of `10`',
      '**Shannon Entropy $H(X)$**: measures the average number of yes/no bits needed to describe a random outcome',
    ],
    learningObjectives: [
      'Read any binary, octal, or hex number into decimal by adding up each digit times its place value.',
      'Convert long binary strings straight to hexadecimal in seconds by splitting into 4-bit chunks.',
      'Add and multiply binary numbers by hand.',
      'Fill in missing coefficients or exponents in expanded-form questions without getting tripped up by shuffled terms.',
    ],
    definitions: [
      {
        title: 'Place Value (How Every Base Works)',
        content:
          'In base 10, $342 = 3\\cdot 10^2 + 4\\cdot 10^1 + 2\\cdot 10^0$. In base $b$, it works the exact same way—just swap $10$ for $b$! Always start numbering the exponent at **$0$ on the far right**.',
      },
      {
        title: 'Hexadecimal Letters (A–F)',
        content:
          'Base 16 needs 16 single-character symbols. After `0–9`, we use letters: **A = 10, B = 11, C = 12, D = 13, E = 14, F = 15**.',
      },
      {
        title: 'Shannon Entropy (Surprise / Information)',
        content:
          '$H(X) = -\\sum p(x_i)\\log_2 p(x_i)$ bits. A fair coin has $H = 1$ bit (maximum surprise for 2 choices). A weighted coin that almost always lands heads has lower entropy because it’s predictable.',
      },
    ],
    theorems: [
      {
        title: '4-Bit Nibble Trick (Binary ↔ Hex)',
        content:
          'Because $16 = 2^4$, every group of **4 binary digits** converts directly to 1 hex digit (and vice versa). Always group from **right to left**! If the leftmost group has fewer than 4 bits, pad zeros on the left.',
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
        note: 'Memorize: A is 10, C is 12, F is 15.',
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
    ],
    pitfalls: [
      '**Group from the RIGHT!** Splitting `10110` into 4-bit hex chunks from the left gives the wrong answer. From the right: `0001 | 0110` = `16₁₆`.',
      '**Shuffled expansion trap (Q5 & Q6):** Exam questions sometimes scramble the order of terms (e.g., $16^0$, then $16^1$, then $16^3$, then $16^2$) or skip terms whose digit is `0`. Always match each digit to the exact power printed!',
      'A 9-bit number starts at $2^8$ on the left, NOT $2^9$, because the rightmost bit is $2^0$.',
    ],
  },
  {
    id: 's03',
    number: '03',
    week: 'Week 38',
    title: 'Set Theory',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/03_Set_Theory/',
    day: 2,
    overview:
      'A **set** is simply a bag of unique items—order doesn’t matter, and **duplicates are not allowed**. Think of sets like tags or database filter groups. You’ll learn how to combine bags (**union** $\\cup$), find overlaps (**intersection** $\\cap$), remove items (**difference** $-$), pair up items from two bags (**Cartesian product** $\\times$), and convert membership tables into binary numbers.',
    keyConcepts: [
      '**Set rules**: $\\{1, 2, 3\\} = \\{3, 1, 2\\}$ (order ignored), no duplicates allowed, $|A|$ = how many items are in $A$',
      '**Subset ($A \\subseteq B$)**: everything in $A$ is also in $B$; **Proper subset ($A \\subset B$)**: $A \\subseteq B$ and $B$ has extra stuff',
      '**Union ($A \\cup B$)**: in $A$ OR $B$ (combine both bags); **Intersection ($A \\cap B$)**: in BOTH $A$ AND $B$ (the overlap)',
      '**Difference ($A - B$ or $A \\setminus B$)**: start with $A$, throw away anything that’s in $B$',
      '**Power set $\\mathcal{P}(A)$**: the set of all possible subsets ($2^{|A|}$ subsets total)',
      '**Cartesian product ($A \\times B$)**: all ordered pairs $(a, b)$ — size is $|A| \\times |B|$',
    ],
    learningObjectives: [
      'Read Venn diagrams (even when one circle sits completely inside another!) and count elements accurately.',
      'Use $|A \\cup B| = |A| + |B| - |A \\cap B|$ so you never double-count the overlap.',
      'Fill out a 0/1 membership table for a set formula and read the result column as a binary number.',
      'Simplify set expressions using De Morgan’s laws.',
    ],
    definitions: [
      {
        title: 'Number Sets You’ll See in Prompts',
        content:
          '- $\\mathbb{N}$ = natural numbers ($0, 1, 2, \\dots$)\n- $\\mathbb{Z}$ = all whole numbers ($\\dots, -2, -1, 0, 1, 2, \\dots$)\n- $\\mathbb{Q}$ = fractions $p/q$\n- $\\mathbb{R}$ = all real numbers on the number line',
      },
      {
        title: 'Core Set Operations (Plain English)',
        content:
          '- **Union $A \\cup B$:** "In $A$ or $B$ (or both)"\n- **Intersection $A \\cap B$:** "In BOTH $A$ and $B$"\n- **Difference $A \\setminus B$ (or $A - B$):** "In $A$, NOT in $B$"\n- **Complement $A^c$:** "Everything in the universe $U$ that is NOT in $A$"\n- **Symmetric difference $A \\oplus B$:** "In one or the other, NOT both" (like XOR)',
      },
      {
        title: 'Cartesian Product $A \\times B$',
        content:
          'Every possible pair $(a, b)$ with first item from $A$ and second item from $B$ (like pairing 3 shirts with 4 pants = $3 \\times 4 = 12$ outfits).',
      },
    ],
    theorems: [
      {
        title: 'De Morgan’s Laws (Flipping the Sign)',
        content:
          'When you put a complement $^c$ outside parentheses, it distributes inside and **flips $\\cup$ to $\\cap$** (and $\\cap$ to $\\cup$):\n$(A \\cup B)^c = A^c \\cap B^c$ and $(A \\cap B)^c = A^c \\cup B^c$.',
      },
      {
        title: 'No Double-Counting (Inclusion–Exclusion)',
        content:
          'If you just add $|A| + |B|$, you counted the overlap $A \\cap B$ twice! Subtract $|A \\cap B|$ once: $|A \\cup B| = |A| + |B| - |A \\cap B|$.',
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
        latex: '(A \\cup B)^c = A^c \\cap B^c, \\qquad (A \\cap B)^c = A^c \\cup B^c',
        note: 'Not(A or B) = (Not A) and (Not B).',
        highYield: true,
      },
      {
        id: 'f-s03-5',
        sessionId: 's03',
        title: 'Difference & Symmetric Difference',
        latex: 'A \\setminus B = A \\cap B^c, \\qquad A \\oplus B = (A \\setminus B) \\cup (B \\setminus A)',
        note: 'In membership tables: A - B is 1 only when A=1 and B=0.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Nested Venn diagrams (Q12):** If circle $B$ sits *inside* circle $A$, then every number inside $B$ is ALSO inside $A$! Don’t forget to count $B$’s elements as part of $|A|$.',
      '**Membership tables (Q9/10):** Read the final column **top-to-bottom** as a binary number (first row = leftmost bit, last row = rightmost bit). Double-check what $1 - 1 = 0$ and $0 - 1 = 0$ mean in set difference ($x$ in left set AND not in right set).',
      'Don’t mix up $|A \\times B|$ (multiply!) with $|A \\cup B|$ (add minus overlap).',
    ],
  },
  {
    id: 's04',
    number: '04',
    week: 'Week 39',
    title: 'Combinatorics and Probability Theory',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/04_Combinatorics_and_Probability_Theory/',
    day: 2,
    overview:
      '**Combinatorics** is just smart counting—instead of listing millions of passwords by hand, we multiply the choices at each step. **Probability** takes that count and turns it into a number between `0` (impossible) and `1` (100% certain): `favorable outcomes / total outcomes`.',
    keyConcepts: [
      '**Multiplication Rule**: if Step 1 has $n_1$ choices and Step 2 has $n_2$ choices, total ways = $n_1 \\times n_2$',
      '**Order matters (Permutation)** vs **Order doesn’t matter (Combination)**',
      '**With replacement** (can reuse digits, like PINs) vs **Without replacement** (cannot reuse, like dealing cards)',
      '**Probability Axioms**: always between $0$ and $1$; everything together adds up to $1$',
      '**"At least one" shortcut**: $P(\\text{at least one}) = 1 - P(\\text{none at all})$',
    ],
    learningObjectives: [
      'Pick the right counting formula by asking two simple questions: (1) Can items repeat? (2) Does order matter?',
      'Compute simple probabilities as fractions or decimals.',
      'Use the Complement Rule ($1 - P(\\text{all fail})$) to solve "at least one passes" problems effortlessly.',
    ],
    definitions: [
      {
        title: 'The 2-Question Counting Cheat Code',
        content:
          'Whenever a question asks *"How many ways?"*, ask:\n1. **Can items repeat?** (With replacement)\n2. **Does order matter?** (Is `1-2` different from `2-1`?)\n- Repeat + Order matters (like a 5-digit PIN): **$n^r$**\n- No repeat + Order matters (1st, 2nd, 3rd place): **$P(n,r) = \\frac{n!}{(n-r)!}$**\n- No repeat + Order ignored (a 5-card hand): **$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$**',
      },
      {
        title: 'What Is Probability?',
        content:
          'If every outcome is equally likely, $P(A) = \\frac{\\text{ways } A \\text{ happens}}{\\text{total possible ways}}$. Always between $0$ (0%) and $1$ (100%).',
      },
    ],
    theorems: [
      {
        title: 'The "At Least One" Trick (Saves Massive Time!)',
        content:
          'Finding the chance that *at least one* of two tests passes directly is messy (Test 1 passes, or Test 2 passes, or both!). Instead, flip it: the ONLY way you DON’T pass at least one is if **BOTH fail**! So $P(\\text{at least one passes}) = 1 - P(\\text{Test 1 fails})\\cdot P(\\text{Test 2 fails})$.',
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
        title: 'Ordered With Repeats (PINs / Passwords)',
        latex: 'n^r',
        note: 'n choices per slot, r slots (e.g. 10^5 for 5 digits).',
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
        title: 'Addition & Complement Rules',
        latex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A^c) = 1 - P(A)',
        note: 'For "at least one", use 1 - P(none).',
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
      '**Never just add probabilities for "at least one"!** If Test 1 has an 80% chance and Test 2 has a 70% chance, $0.8 + 0.7 = 1.5 > 1$, which is impossible! Use $1 - (1 - 0.8)(1 - 0.7) = 1 - 0.06 = 0.94$.',
      'Don’t round numbers in the middle of a multi-step calculation (like Q16/17). Keep all decimals until the very end, then round once.',
    ],
  },
  {
    id: 's05',
    number: '05',
    week: 'Week 40',
    title: "Conditional Probabilities and Bayes' Theorem",
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/05_Conditional_Probabilities_and_Bayes_Theorem/',
    day: 3,
    overview:
      '**Conditional probability** $P(A \\mid B)$ simply means: *"Suppose we ALREADY know $B$ happened—now what’s the chance of $A$?"* When you know $B$ happened, you shrink your world down to ONLY the cases where $B$ is true, and check what fraction of $B$ also has $A$.',
    keyConcepts: [
      '**Vertical bar $\\mid$ means "given that"** — whatever is on the RIGHT side of $\\mid$ is your new 100% universe (the denominator!)',
      '**Multiplication Rule**: $P(A \\text{ and } B) = P(B) \\times P(A \\mid B)$',
      '**Independent** means knowing $B$ happened doesn’t change the odds of $A$ at all ($P(A \\mid B) = P(A)$)',
      '**Law of Total Probability**: split the world into non-overlapping groups (like doctor vs no-doctor), find the chance in each group, and add them up',
      '**Bayes’ Theorem**: flips $P(A \\mid B)$ around to find $P(B \\mid A)$',
    ],
    learningObjectives: [
      'Read conditional probability questions from a table by dividing by the right row/column subtotal (NOT the grand total!).',
      'Build a quick probability tree or 2-group sum for word problems.',
      'Find $P(A \\mid B^c)$ when you only know $P(A)$, $P(B)$, and $P(A \\mid B)$.',
    ],
    definitions: [
      {
        title: 'Conditional Probability (Zooming In)',
        content:
          '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$. Think of it like filtering a spreadsheet: filter down to ONLY rows where $B$ is True, then calculate what fraction of those rows also have $A$ True.',
      },
      {
        title: 'Independent vs Disjoint (Common Confusion!)',
        content:
          '- **Independent:** One event doesn’t affect the other ($P(A \\cap B) = P(A)P(B)$), like two separate coin flips.\n- **Disjoint:** They CANNOT happen at the same time ($P(A \\cap B) = 0$), like rolling both a 2 and a 5 on one die.',
      },
    ],
    theorems: [
      {
        title: 'Law of Total Probability (Split & Add)',
        content:
          'If everyone in a country is either in Group $B$ or Group $B^c$, then the overall chance of $A$ is just:\n$P(A) = (\\text{share in } B)\\cdot P(A \\mid B) + (\\text{share in } B^c)\\cdot P(A \\mid B^c)$.',
      },
      {
        title: "Bayes' Theorem (Flipping Given & Unknown)",
        content:
          'When you know how often a test is positive *if* you are sick, $P(+ \\mid \\text{Sick})$, Bayes flips it to tell you how likely you are sick *given* a positive test: $P(\\text{Sick} \\mid +) = \\frac{P(+ \\mid \\text{Sick})P(\\text{Sick})}{P(+)}$.',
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
        note: 'Numerator = (chance for group j); Denominator = total chance of A.',
        highYield: true,
      },
      {
        id: 'f-s05-5',
        sessionId: 's05',
        title: 'At Least One Among Independent Events',
        latex: 'P(A_1 \\cup \\cdots \\cup A_n) = 1 - \\prod_{i=1}^{n}(1 - P(A_i))',
        note: '1 minus the probability that every single one fails.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Wrong denominator trap (Q18):** When asked *"probability of toxin GIVEN no DNA defects"*, divide by **137** (the No-DNA-defects total), NOT 300!',
      '**Flipping "no" vs "yes" trap (Q15):** Read carefully! If 25% have **no** health issues, then $100\\% - 25\\% = 75\\%$ **do** have health issues.',
      '**WiseFlow decimal prefix trap:** If the box says `0,0[ ]` with "three decimal precision", and your answer is `0.036`, the `0.0` is already printed—type `36`!',
    ],
  },
  {
    id: 's06',
    number: '06',
    week: 'Week 41',
    title: 'Descriptive Statistics',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/06_Descriptive_Statistics/',
    day: 3,
    overview:
      'Descriptive statistics summarizes a pile of raw numbers into a few clear facts: **Where is the middle?** (mean, median, mode) and **How spread out are the numbers?** (range, variance, standard deviation, quartiles). You’ll also learn how to spot weird extreme numbers (**outliers**) and avoid a super common Python/NumPy trap (`ddof=1`).',
    keyConcepts: [
      '**Mean ($\\bar{x}$)** = ordinary average; **Median** = exact middle number after sorting; **Mode** = most frequent value',
      '**Sample Variance ($s^2$)** & **Sample Standard Deviation ($s = \\sqrt{s^2}$)**: measure average spread—divide by **$n - 1$**, NOT $n$!',
      '**Coefficient of Variation ($CV$)**: $s / \\bar{x}$ as a % — lets you compare spread even when averages are totally different (e.g. 200 ms vs 50 ms)',
      '**Quartiles ($Q_1, Q_3$) & $IQR = Q_3 - Q_1$**: sort data first, split into lower half and upper half',
      '**Outlier Fences**: anything below $Q_1 - 1.5\\cdot IQR$ or above $Q_3 + 1.5\\cdot IQR$ is an outlier',
    ],
    learningObjectives: [
      'Compute mean, median, sample variance $s^2$, sample standard deviation $s$, and $CV$ cleanly by hand.',
      'Sort data and find $Q_1$, $Q_3$, $IQR$, and outliers using the course textbook rule.',
      'Remember why `np.std(x)` / `np.var(x)` differ from hand calculations unless you pass `ddof=1`.',
    ],
    definitions: [
      {
        title: 'Mean vs Median (Why Both Exist)',
        content:
          '- **Mean $\\bar{x}$:** Add everything up and divide by how many numbers ($n$). Easily dragged up/down by one giant outlier.\n- **Median:** Line the numbers up smallest-to-largest and pick the middle one (if $n$ is even, average the two middle ones). Ignores outliers!',
      },
      {
        title: 'Why Sample Variance Divides by n - 1',
        content:
          'When you only look at a small sample (like 5 response times) instead of every response time ever, the sample tends to look slightly less spread out than reality. Dividing by $n - 1$ instead of $n$ fixes that bias.',
      },
      {
        title: 'How to Find Q₁, Q₃, and Outliers (Book Method)',
        content:
          '1. **Sort** the numbers smallest to largest.\n2. Split into a **lower half** and an **upper half** (if $n$ is odd, drop the single middle number from both halves).\n3. $Q_1$ = median of lower half; $Q_3$ = median of upper half.\n4. $IQR = Q_3 - Q_1$. Any point $< Q_1 - 1.5\\cdot IQR$ or $> Q_3 + 1.5\\cdot IQR$ is an **outlier**.',
      },
    ],
    theorems: [
      {
        title: 'Empirical Rule (Bell-Curve Rule of Thumb)',
        content:
          'If data looks like a symmetric bell curve: ~**68.3%** falls within $\\bar{x} \\pm 1s$, ~**95.4%** within $\\bar{x} \\pm 2s$, and ~**99.7%** within $\\bar{x} \\pm 3s$.',
      },
    ],
    formulas: [
      {
        id: 'f-s06-1',
        sessionId: 's06',
        title: 'Mean (Average)',
        latex: '\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i',
        note: 'Sum all values, divide by n.',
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
        note: 'Std dev divided by mean, expressed as a percentage.',
        highYield: true,
      },
      {
        id: 'f-s06-4',
        sessionId: 's06',
        title: 'IQR and Outlier Fences',
        latex: 'IQR = Q_3 - Q_1, \\qquad \\text{Fences: } [Q_1 - 1.5\\cdot IQR,\\; Q_3 + 1.5\\cdot IQR]',
        note: 'Numbers outside these fences are outliers.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Huge Exam Trap (Q30 & Q32):** By default, Python’s `np.std(b)` and `np.var(b)` divide by **$n$** (`ddof=0`), NOT $n - 1$! To match sample variance/std dev by hand, you need `ddof=1`.',
      '**Never forget to SORT first** before finding the median, $Q_1$, or $Q_3$!',
      'Variance $s^2$ is in squared units; standard deviation $s = \\sqrt{s^2}$ takes the square root back to normal units.',
    ],
  },
];
