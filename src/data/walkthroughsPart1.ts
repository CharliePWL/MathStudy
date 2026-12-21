import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_1: Record<string, WalkthroughStep[]> = {
  s01: [
    {
      title: '1. What Is a Function? (Domain, Factoring Quadratics & What Breaks It)',
      explanation:
        'A **function** is really just a fancy word for a rule or a machine. You drop a number $x$ in the top, the machine does some math to it, and **one** single answer $f(x)$ pops out the bottom.\n\nTwo quick words you will hear a lot:\n- **Domain** just means: *"What numbers are safe to drop in without breaking the machine?"*\n- **Range** just means: *"What answers can actually come out?"*\n\nLet’s pause and think: what kind of math actually breaks a function? Only three everyday things:\n1. **Dividing by zero** (we can never have $0$ on the bottom of a fraction).\n2. **Square root of a negative number** (like $\\sqrt{-9}$, which isn’t a real number).\n3. **Logarithm of zero or a negative number** (like $\\log(0)$ or $\\ln(-2)$).\n\nSometimes the bottom of a fraction is a quadratic like $x^2 - 9x + 18$. To see what makes it $0$, **factor it** by asking: *"What two numbers multiply to $+18$ and add to $-9$?"* Since $(-3)(-6) = 18$ and $-3 + (-6) = -9$, it factors as $(x - 3)(x - 6) = 0$, giving $x = 3$ and $x = 6$!',
      visual: 'wt-function-machine',
      workedExample: {
        problem:
          'Find the domain of $g(x) = \\frac{1}{x - 5}$ and of $f(x) = \\frac{2^x}{x^2 - 9x + 18} + 8$.',
        solution:
          '1. Look at $g(x) = \\frac{1}{x - 5}$. No square root and no log—just a fraction! Set the bottom equal to $0$: $x - 5 = 0 \\implies x = 5$. So every real number works except $5$: $\\mathbb{R} \\setminus \\{5\\}$.\n2. Look at $f(x) = \\frac{2^x}{x^2 - 9x + 18} + 8$. The top $2^x$ and the $+ 8$ work for EVERY $x$, so only the bottom can break it! Factor the quadratic:\n$$x^2 - 9x + 18 = (x - 3)(x - 6) = 0 \\implies x = 3 \\text{ or } x = 6$$\nSo the domain is $\\mathbb{R} \\setminus \\{3, 6\\}$ (*"all real numbers except 3 and 6"*).',
      },
      whyItWorks:
        'Whenever a problem asks for the **domain**, scan for three things: fractions (bottom $\\neq 0$—factor quadratics or check $\\pm$ roots like $x^2 - 4 = 0 \\implies \\pm 2$), square roots (inside $\\ge 0$), and logs (inside $> 0$).',
    },
    {
      title: '2. Range of a/(bx + c) + d & The Inverse Swap Shortcut',
      explanation:
        'Finding the **range** (what outputs $y$ can come out) is super easy for shifted fractions like $g(x) = \\frac{a}{bx + c} + d$ once you spot one magic fact:\n\nIf the numerator $a$ is NOT zero, **a fraction $\\frac{a}{bx + c}$ can NEVER equal $0$!** (Zero divided by something is $0$, never a non-zero number divided by something.)\n\nBecause the fraction piece can never be $0$, adding $+d$ on the end means the whole output $g(x)$ can **NEVER equal $d$**! Every other number in $\\mathbb{R}$ IS reachable, so:\n$$\\text{Range}\\!\\left(\\frac{a}{bx + c} + d\\right) = \\mathbb{R} \\setminus \\{d\\}$$\n\nNow connect that to **inverses ($f^{-1}$)**! Think of $f^{-1}$ as an **undo button** that swaps inputs and outputs ($x \\leftrightarrow y$). That means:\n- **Domain of $f^{-1}$** $=$ **Range of $f$**\n- **Range of $f^{-1}$** $=$ **Domain of $f$**\n\nSo if an exam asks *"What is the range of $f^{-1}$?"*, you don’t even have to compute $f^{-1}(x)$—just find the **domain of $f$**!',
      visual: 'wt-rational-asymptote',
      workedExample: {
        problem:
          '(a) Find the range of $g(x) = \\frac{3}{-2x + 6} + 4$.\n(b) Find the range of $f^{-1}$ if $f(x) = \\frac{102}{6x - 24} + 76$.',
        solution:
          '- **(a)** The top of the fraction is $3 \\neq 0$, so $\\frac{3}{-2x + 6}$ can never equal $0$. Adding $+4$ means $g(x)$ can never equal $4$! Therefore, $\\text{Range}(g) = \\mathbb{R} \\setminus \\{4\\}$. (Meanwhile its domain skips $-2x+6=0 \\implies x = 3$.)\n- **(b)** Remember: **Range of $f^{-1}$ = Domain of $f$**! To find the domain of $f$, just check where the bottom equals $0$:\n$$6x - 24 = 0 \\implies 6x = 24 \\implies x = 4$$\nSince $\\text{Domain}(f) = \\mathbb{R} \\setminus \\{4\\}$, the range of $f^{-1}$ is immediately $\\mathbb{R} \\setminus \\{4\\}$!',
      },
      whyItWorks:
        'To compute $f^{-1}(x)$ the long way, write $y = f(x)$, solve for $x$, and swap $x$ and $y$ at the end. Every legal input $x$ of $f$ becomes a reachable output $y$ of $f^{-1}$, which is why $\\text{Range}(f^{-1}) = \\text{Domain}(f)$ always holds!',
    },
    {
      title: '3. Composite Functions (h ∘ g)(x) & Composite Domains',
      explanation:
        'What if we hook two machines up back-to-back? You drop $x$ into the inner machine first, take whatever comes out, and feed *that* result into the outer machine.\n\nIn math, $(h \\circ g)(x) = h(g(x))$. **Always work from the inside out:** $g$ goes **first**, and $h$ goes **second**.\n\nTo find the **domain of $(h \\circ g)(x)$**, an input $x$ must pass **TWO checkpoints**:\n1. **Inner checkpoint:** $x$ must be safe inside $g(x)$.\n2. **Outer checkpoint:** the output $g(x)$ must be safe inside $h(\\cdot)$!',
      workedExample: {
        problem:
          'Let $h(x) = \\frac{1}{x + 5}$ and $g(x) = \\frac{x}{x - 4}$.\n(a) Evaluate $(h \\circ g)(0)$.\n(b) Find the domain of $(h \\circ g)(x)$.',
        solution:
          '- **(a) Inside out at $x = 0$:**\n  1. Inner $g(0) = \\frac{0}{0 - 4} = 0$.\n  2. Outer $h(0) = \\frac{1}{0 + 5} = \\frac{1}{5}$.\n- **(b) Check BOTH checkpoints for the domain:**\n  1. **Inner $g(x) = \\frac{x}{x - 4}$:** bottom $\\neq 0 \\implies x - 4 \\neq 0 \\implies x \\neq 4$.\n  2. **Outer $h(g(x)) = \\frac{1}{g(x) + 5}$:** its bottom $g(x) + 5$ cannot equal $0$! Set it equal to $0$ to find the hidden bad input:\n     $$\\frac{x}{x - 4} + 5 = 0 \\implies \\frac{x}{x - 4} = -5 \\implies x = -5(x - 4) = -5x + 20$$\n     Add $5x$ to both sides: $6x = 20 \\implies x = \\frac{20}{6} = \\frac{10}{3}$.\n  So **two** numbers are banned: $\\text{Domain}(h \\circ g) = \\mathbb{R} \\setminus \\left\\{\\frac{10}{3},\\; 4\\right\\}$!',
      },
      whyItWorks:
        'A common mistake is simplifying $(h \\circ g)(x)$ algebraically and forgetting Checkpoint 1 ($x \\neq 4$)! Even if $(x - 4)$ cancels later, $g(4)$ broke BEFORE it ever reached $h$, so $4$ stays banned.',
    },
    {
      title: '4. Algebraic Fractions & Isolating x Cleanly',
      explanation:
        'Before logarithms or calculus, you often need two clean algebra moves:\n1. **Adding fractions with different bottoms:** Multiply top and bottom of each fraction so both share the same common denominator! A classic pair is $(a - b)$ and $(a + b)$, whose product is $(a - b)(a + b) = a^2 - b^2$.\n2. **Isolating $x$ in linear equations:** Move all $x$-terms to one side and plain numbers to the other by doing the exact opposite operation to both sides.',
      workedExample: {
        problem:
          '(a) Combine $\\frac{1}{a - b} + \\frac{1}{a + b}$ into one fraction.\n(b) Solve $4x - 3 = 6x - 9$.',
        solution:
          '- **(a)** Multiply the first fraction by $\\frac{a + b}{a + b}$ and the second by $\\frac{a - b}{a - b}$ so both sit over $(a - b)(a + b) = a^2 - b^2$:\n$$\\frac{a + b}{(a - b)(a + b)} + \\frac{a - b}{(a - b)(a + b)} = \\frac{(a + b) + (a - b)}{a^2 - b^2} = \\frac{2a}{a^2 - b^2} = \\frac{a}{a^2 - b^2} \\cdot 2$$\nNotice how $+b$ and $-b$ cancel right out!\n- **(b)** Subtract $4x$ from both sides: $-3 = 2x - 9$. Add $9$ to both sides: $6 = 2x$. Divide by $2$: **$x = 3$**.',
      },
    },
    {
      title: '5. Logarithms & The Power Rule log(a^k) = k·log(a)',
      explanation:
        'Let’s clear up the #1 mystery in algebra: a **logarithm** is literally just asking for a **missing exponent**!\n\nCompare these two questions:\n- Exponent question: *"$7$ to the $2$nd power equals what?"* $\\to$ $7^2 = 49$.\n- Logarithm question: *"$7$ to the WHAT power gives you $49$?"* $\\to$ $\\log_7(49) = 2$.\n\nWhenever you see $\\log_{\\text{base}}(\\text{number}) = \\text{exponent}$, read it out loud as: ***"The base raised to what exponent gives me this number?"***\n\nTwo shorthand notations:\n- Plain $\\log(x)$ (with no tiny number) means base $10$ ($\\log_{10} x$).\n- $\\ln(x)$ means base $e \\approx 2.718$ ($\\log_e x$).\n\nAnd here is the **Power Rule** shortcut: **$\\log(a^k) = k \\cdot \\log(a)$**—any exponent sitting inside a log can jump right out in front as a multiplier! Why? Because $\\log(a^3) = \\log(a\\cdot a\\cdot a) = \\log a + \\log a + \\log a = 3\\log a$.',
      workedExample: {
        problem:
          '(a) Rewrite $\\log\\!\\left(11^{66}\\right)$ using the power rule.\n(b) If the graph of $f(x) = \\log\\!\\left(\\frac{3x + 2}{\\square}\\right)$ crosses the $x$-axis at $(2, 0)$, find $\\square$.',
        solution:
          '- **(a)** Slide the exponent $66$ out front: $\\log(11^{66}) = \\mathbf{66}\\cdot \\log(11)$.\n- **(b)** Crossing the $x$-axis at $(2, 0)$ means when $x = 2$, $f(2) = 0$. Since $\\log(1) = 0$, the fraction inside MUST equal $1$ when $x = 2$:\n$$\\frac{3(2) + 2}{\\square} = 1 \\implies \\frac{8}{\\square} = 1 \\implies \\square = 8$$',
      },
      whyItWorks:
        'Because a log is just an exponent, $\\log_b(1)$ is ALWAYS $0$ (anything to the $0$ power is $1$), and $\\log_b(b)$ is ALWAYS $1$.',
    },
  ],

  s02: [
    {
      title: '1. Why Computers Count in 0s and 1s (Place Value & Mixed Bases)',
      explanation:
        'Think back to elementary school when you learned what `342` means. Each column has a value that is $10$ times bigger than the column to its right (`100s | 10s | 1s`).\n\nComputers don’t have 10 fingers—they only have tiny electrical switches that are either **OFF (`0`)** or **ON (`1`)**. So instead of multiplying by $10$ each step left, **binary (base 2)** multiplies by $2$ each step left:\n\n| Binary Place | $2^4 = \\mathbf{16}$ | $2^3 = \\mathbf{8}$ | $2^2 = \\mathbf{4}$ | $2^1 = \\mathbf{2}$ | $2^0 = \\mathbf{1}$ |\n|---|---|---|---|---|---|\n| **Example `10110₂`** | `1` (ON $\\to 16$) | `0` (OFF) | `1` (ON $\\to 4$) | `1` (ON $\\to 2$) | `0` (OFF) |\n\nWhen an exam multiplies or compares numbers in different bases (like `111₂ × E₁₆`), simply convert **each piece into normal decimal** first, then do the arithmetic!',
      workedExample: {
        problem: 'Turn `10110₂` into decimal, and compute `111₂ × E₁₆` in decimal.',
        solution:
          '- For `10110₂`, add the ON switches (`16, 8, 4, 2, 1`): $16 + 4 + 2 = \\mathbf{22}$.\n- For `111₂ × E₁₆`: `111₂` $= 4 + 2 + 1 = 7$, and in hex `E` $= 14$. Multiply in decimal: $7 \\times 14 = \\mathbf{98}$!',
      },
    },
    {
      title: '2. Decimal → Binary Step-by-Step (Two Easy Methods)',
      explanation:
        'How do we turn a normal base-10 number like `68` into binary? You have **two reliable methods**—pick whichever feels cleaner:\n\n1. **Power-of-2 Subtraction (Fastest in your head):** List powers of 2 (`64, 32, 16, 8, 4, 2, 1`) from biggest to smallest and ask: *"Does this piece fit inside what I have left?"* Yes $\\to$ write `1` and subtract; No $\\to$ write `0`.\n2. **Repeated Division by 2 (Foolproof on paper):** Keep dividing the number by `2` and writing down the remainder (`0` if even, `1` if odd) until you hit `0`, then read the remainders **from bottom to top**!',
      workedExample: {
        problem: 'Convert $68_{10}$ into binary using both methods.',
        solution:
          '**Method 1 (Powers of 2):**\n- Does `64` fit in `68`? **Yes!** Write `1`, $68 - 64 = 4$ left.\n- Do `32`, `16`, or `8` fit in `4`? No, no, no $\\to$ write `0, 0, 0`.\n- Does `4` fit in `4`? **Yes!** Write `1`, $4 - 4 = 0$ left.\n- Do `2` or `1` fit in `0`? No, no $\\to$ write `0, 0`.\nPut the bits side by side: **`1000100₂`**!\n\n**Method 2 (Divide by 2, read remainders bottom-to-top):**\n- $68 \\div 2 = 34$ remainder `0` (bottom bit)\n- $34 \\div 2 = 17$ remainder `0`\n- $17 \\div 2 = 8$ remainder `1`\n- $8 \\div 2 = 4$ remainder `0`\n- $4 \\div 2 = 2$ remainder `0`\n- $2 \\div 2 = 1$ remainder `0`\n- $1 \\div 2 = 0$ remainder `1` (top bit)\nRead bottom-to-top: **`1000100₂`**!',
      },
    },
    {
      title: '3. Hexadecimal (Base 16) & Padding Odd-Length Binary with Leading 0s',
      explanation:
        'Programmers bundle **4 binary digits** together into **1 hexadecimal (base 16) digit** using weights **`8, 4, 2, 1`**, with `A=10, B=11, C=12, D=13, E=14, F=15`.\n\n**The #1 trap on exams:** What if a binary string isn’t a multiple of 4 bits long—say, it has **15 bits**? ALWAYS group 4 bits from **RIGHT to LEFT**, and if the far-left group is short, **pad `0`s on the LEFT** until it has 4 bits! (Adding zeros on the left never changes a number, just like `0042 = 42`—never pad on the right!)',
      workedExample: {
        problem: 'Convert the 15-bit binary number `101010111010100₂` to hexadecimal.',
        solution:
          '1. Slice into groups of 4 starting from the **RIGHT**:\n   `101 | 0101 | 1101 | 0100`\n2. Notice the leftmost group `101` only has 3 bits! Pad **one leading `0`** on the left so it becomes `0101`:\n   `0101 | 0101 | 1101 | 0100`\n3. Convert each 4-bit chunk using `8, 4, 2, 1`:\n   - `0101` $= 4 + 1 = \\mathbf{5}$\n   - `0101` $= 4 + 1 = \\mathbf{5}$\n   - `1101` $= 8 + 4 + 1 = 13 = \\mathbf{D}$\n   - `0100` $= 4 = \\mathbf{4}$\nPut them together: **`55D4₁₆`**!',
      },
      whyItWorks:
        'If you accidentally grouped from the left (`1010 | 1011 | 1010 | 100`), the last group would get corrupted! Always anchor at the ones place on the far right.',
    },
    {
      title: '4. Hex Carrying, Mixed-Base Addition & Counting Fixed-Suffix Strings',
      explanation:
        'Three more fast skills tested on Paper 36 & 64:\n- **Hex addition & carrying:** Add right-to-left just like base 10, EXCEPT you carry whenever a column reaches **$16$** (not $10$)! For example, $A + 7 = 10 + 7 = 17 = 16 + 1 \\implies$ write **`1`** and carry **`1`** to the 16s column!\n- **Mixed-base addition (`2A₁₆ + 11010₂`):** Never add two different bases directly! Convert both into decimal (or both into binary), add them, and convert to the requested output base.\n- **Counting binary strings with fixed bits:** How many $n$-bit binary strings end (or start) with a fixed $k$-bit pattern (like ending in `000`)? Those $k$ spots only have $1$ choice each, while the remaining $n - k$ free bits each have $2$ choices (`0` or `1`) $\\implies$ **$2^{n - k}$** strings!',
      workedExample: {
        problem:
          '(a) Add `12A₁₆ + 37₁₆` in hex.\n(b) Compute `2A₁₆ + 11010₂` in binary.\n(c) How many 7-bit binary strings end in `000`?',
        solution:
          '- **(a) Hex carry:** Line up `12A + 037`:\n  - Ones col: `A + 7 = 10 + 7 = 17 = 16 + 1` $\\to$ write `1`, carry **`1`**.\n  - 16s col: `2 + 3 + 1(carry) = 6`.\n  - 256s col: `1 + 0 = 1`.\n  Result: **`161₁₆`**!\n- **(b) Mixed-base addition:**\n  - `2A₁₆` $= 2(16) + 10(1) = 42$.\n  - `11010₂` $= 16 + 8 + 2 = 26$.\n  - Sum $= 42 + 26 = 68 = 64 + 4 = \\mathbf{1000100_2}$!\n- **(c) Fixed suffix:** Draw 7 slots: `[_] [_] [_] [_] [0] [0] [0]`. The last 3 slots are locked (`000`), leaving $7 - 3 = 4$ free slots with $2$ choices each: $2^{7-3} = 2^4 = \\mathbf{16}$ strings!',
      },
    },
  ],

  s03: [
    {
      title: '1. What Is a Set? & Modulo Set-Builder Notation (mod 2)',
      explanation:
        'A **set** is literally just a bag of unique things written inside curly braces $\\{\\dots\\}$. Order doesn’t matter ($\{1, 2, 3\} = \\{3, 1, 2\\}$), and duplicates are ignored. Vertical bars $|A|$ mean *"how many items are inside set $A$?"*\n\nExam problems love writing sets using **set-builder rules** like:\n$$B = \\{b \\in \\mathbb{N} \\mid b \\equiv 0 \\pmod 2\\}$$\nDon’t panic at the `mod` symbol! **$b \\equiv 0 \\pmod 2$** simply asks: *"When you divide $b$ by $2$, is the remainder $0$?"* — which is just fancy math-speak for **"$b$ is even"** (`0, 2, 4, 6...`)! Likewise, $b \\equiv 1 \\pmod 2$ means odd (`1, 3, 5...`), and $b \\equiv 0 \\pmod 3$ means a multiple of 3.',
      workedExample: {
        problem:
          'Let $A = \\{a \\in \\mathbb{N} \\mid 0 < a \\le 120\\}$ and $B = \\{b \\in \\mathbb{N} \\mid b \\equiv 0 \\pmod 2\\}$. Find $|A - B|$. Also find $|C \\cap D \\cap E|$ where $C = \\{n \\in \\mathbb{Z} \\mid n \\text{ is even}\\}$, $D = \\{n \\in \\mathbb{N} \\mid n < 22\\}$, and $E = \\{n \\in \\mathbb{N} \\mid n > 5\\}$.',
        solution:
          '- **First part ($|A - B|$):** $A$ is all whole numbers from $1$ to $120$ ($|A| = 120$; note $0 < a$ skips $0$). $B$ is all even numbers. $A - B$ means *"start with $1..120$, and throw away every even number!"* Removing the $60$ evens leaves the $60$ odd numbers $\\implies |A - B| = \\mathbf{60}$.\n- **Second part ($|C \\cap D \\cap E|$):** A number must pass ALL three rules at once: even, strictly less than $22$, and strictly greater than $5$. List them carefully: $\\{6, 8, 10, 12, 14, 16, 18, 20\\}$ $\\implies$ count $= \\mathbf{8}$!',
      },
    },
    {
      title: '2. Combining, Overlapping, Subtracting & Overbar Complements',
      explanation:
        'Think of two bags, $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$. Here are the core operations:\n- **Union ($A \\cup B$):** Pour both bags together (in $A$ **OR** $B$): $\\{1, 2, 3, 4, 5\\}$.\n- **Intersection ($A \\cap B$):** Only what is in **BOTH** bags: $\\{3\\}$.\n- **Difference ($A - B$ or $A \\setminus B$):** Start with $A$, and kick out anything that also shows up in $B$: $\\{1, 2\\}$.\n- **Complement ($B^c$ or $\\bar{B}$):** Watch out for BOTH notations! Papers 36 and 64 often write an **overbar $\\bar{B}$** instead of $B^c$—both mean *"everything in the universe that is NOT in $B$!"*',
      visual: 'wt-set-ops',
      workedExample: {
        problem:
          'In a class, 20 people like Python, 15 like Java, and 8 like BOTH. How many students like at least one of the two?',
        solution:
          'If you just add $20 + 15 = 35$, you accidentally counted the $8$ people who like BOTH **twice**. Subtract the overlap once:\n$$20 + 15 - 8 = 27\\text{ students.}$$',
      },
    },
    {
      title: '3. Subsets, Power Sets & Pairing Up Items (Cartesian Product)',
      explanation:
        '- **Subset ($A \\subseteq B$):** Every item in $A$ is also inside $B$. In a Venn diagram, circle $A$ sits completely *inside* circle $B$!\n- **Power Set $\\mathcal{P}(A)$:** The set of every smaller subset you could build from $A$ (including empty $\\emptyset$ and $A$ itself). Each item has $2$ choices (`in` or `out`), so $|\\mathcal{P}(A)| = 2^{|A|}$.\n- **Cartesian Product ($A \\times B$):** Every ordered pair `(item from A, item from B)`. Size is $|A| \\times |B|$.',
      workedExample: {
        problem: 'If $A = \\{1, 2\\}$ and $B = \\{x, y, z\\}$, how many subsets does $A$ have, and how many pairs are in $A \\times B$?',
        solution:
          '- $A$ has $2$ items, so it has $2^2 = 4$ subsets: $\\emptyset$, $\\{1\\}$, $\\{2\\}$, and $\\{1, 2\\}$.\n- For $A \\times B$, multiply the sizes: $|A| \\times |B| = 2 \\times 3 = 6$ pairs.',
      },
    },
    {
      title: '4. Membership Tables & Operator Precedence (∩ Before ∪!)',
      explanation:
        'A membership table checks a set formula using `1` (**"in"**) and `0` (**"out"**):\n- $X \\cup Y$ is `1` if at least one is `1` (OR).\n- $X \\cap Y$ is `1` ONLY if **both** are `1` (AND).\n- $\\bar{X}$ or $X^c$ flips `1` $\\leftrightarrow$ `0` (NOT).\n- $X - Y$ is `1` ONLY when $X = 1$ and $Y = 0$.\n\n**CRITICAL PRECEDENCE RULE:** Just like $\\times$ happens BEFORE $+$ in `2 + 3 × 4`, **intersection ($\\cap$) binds tighter than union ($\\cup$)**! So when parentheses are missing in $(A \\cup B) \\cap C \\cup (A \\cup \\bar{B}) \\cap C$, you MUST group each $\\cap C$ block first:\n$$\\big[(A \\cup B) \\cap C\\big] \\;\\cup\\; \\big[(A \\cup \\bar{B}) \\cap C\\big]$$',
      workedExample: {
        problem:
          'Find the top-to-bottom binary output (and its decimal value) for $(A \\cup B) \\cap C \\cup (A \\cup \\bar{B}) \\cap C$ across standard 8-row order `(0,0,0)` through `(1,1,1)`.',
        solution:
          'First respect $\\cap$-before-$\\cup$! Notice BOTH big halves end with $\\cap C$:\n- Whenever $C = 0$, BOTH halves equal $0$, so the union is `0`.\n- Whenever $C = 1$, either $B = 1$ (so $A \\cup B = 1$, making the left half `1`) OR $B = 0$ (meaning $\\bar{B} = 1$, so $A \\cup \\bar{B} = 1$, making the right half `1`)! Therefore at least one half is ALWAYS `1` whenever $C = 1$!\n\nSo the entire expression simplifies to just **$C$**! In standard 8-row order `(000, 001, 010, 011, 100, 101, 110, 111)`, $C$ is **`0, 1, 0, 1, 0, 1, 0, 1`**, which converts from binary `01010101₂` $= 64 + 16 + 4 + 1 = \\mathbf{85}$!',
      },
      whyItWorks:
        'If you mistakenly evaluated left-to-right without doing $\\cap$ before $\\cup$, you would get the wrong truth column! Always treat $\\cap$ like multiplication and $\\cup$ like addition.',
    },
  ],

  s04: [
    {
      title: '1. Smart Counting (Multiplication Rule & Power-of-10 Odds)',
      explanation:
        'Imagine building a custom laptop: 5 memory sizes, 3 screens, 4 drives. Multiply choices at each step: $5 \\times 3 \\times 4 = 60$ laptops (**Multiplication Rule**).\n\nFor huge digit codes like phone numbers or 11-digit IDs, count in powers of $10$: each slot (`0–9`) has $10$ choices, so $11$ digits have $10^{11}$ possibilities. And remember big-number powers of $10$: $1\\text{ million} = 10^6$, so $100\\text{ million} = 100 \\times 10^6 = 10^8$. To divide powers of $10$, just subtract exponents: $\\frac{10^8}{10^{11}} = 10^{8 - 11} = 10^{-3}$!',
      workedExample: {
        problem:
          'An 11-digit ID uses digits `0–9` (repeats allowed). If $100\\text{ million}$ codes are valid, what is the probability a random 11-digit string is valid, written as $10^{-k}$?',
        solution:
          '- Total possible 11-digit codes $= 10^{11}$.\n- Valid codes $= 100\\text{ million} = 100 \\times 10^6 = 10^2 \\times 10^6 = 10^8$.\n- Probability $= \\frac{10^8}{10^{11}} = 10^{8 - 11} = 10^{-3}$ (so $k = 3$).',
      },
    },
    {
      title: '2. Permutations, Combinations & Mixed-Role Committees',
      explanation:
        'Ask two questions: **(1) Repeats allowed?** and **(2) Does order matter?**\n\n| Repeats allowed? | Order matters? | Formula | Example |\n|---|---|---|---|\n| **Yes** | **Yes** | $n^r$ | 4-digit PIN code (`10^4`) |\n| **No** | **Yes** (**Permutation**) | $P(n, r) = \\frac{n!}{(n - r)!}$ | Chair, Vice-Chair, Secretary |\n| **No** | **No** (**Combination**) | $\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$ | 2 identical committee members |\n\n**What if a committee mixes BOTH?** (e.g., named roles PLUS identical members): Fill the **named roles first** (multiply $n, n-1, n-2\\dots$), then use **$\\binom{\\text{remaining}}{k}$** for the identical seats!',
      workedExample: {
        problem:
          'From a club of 15 people, how many ways can you select a Chair, a Vice-Chair, a Secretary, AND 2 general committee members (with no special role)?',
        solution:
          '1. Pick the 3 **named roles** one by one (order matters because Chair $\\neq$ Secretary): $15 \\times 14 \\times 13 = 2{,}730$ ways.\n2. Now $15 - 3 = 12$ people remain. Pick 2 **identical general members** (order does NOT matter!): $\\binom{12}{2} = \\frac{12 \\times 11}{2 \\times 1} = 66$ ways.\n3. Multiply them together: $2{,}730 \\times 66 = \\mathbf{180{,}180}$ ways!',
      },
    },
    {
      title: '3. Probability Basics & Two Dice Showing Different Numbers',
      explanation:
        'Probability is simply $\\frac{\\text{favorable ways}}{\\text{total equally likely ways}}$, always between $0$ and $1$.\n\nWhen you roll **two fair 6-sided dice**, there are $6 \\times 6 = 36$ total ordered pairs `(die 1, die 2)`. Two super common questions:\n- **Two different numbers:** Die 1 can be any of $6$ numbers; Die 2 can be any of the remaining $5$ numbers $\\implies 6 \\times 5 = 30$ pairs $\\implies \\frac{30}{36} = \\frac{5}{6} \\approx 0.8333$. (Or $1 - \\frac{6\\text{ doubles}}{36} = \\frac{30}{36}$!)\n- **Independent feature choices:** Multiply each feature’s probability! (e.g. not blue out of 3 colors $= \\frac{2}{3}$, times not smallest out of 4 sizes $= \\frac{3}{4} \\implies \\frac{2}{3}\\cdot \\frac{3}{4} = \\frac{1}{2} = 0.50$).',
      workedExample: {
        problem: 'A fair 6-sided die is rolled twice. What is the probability the two rolls show different numbers?',
        solution:
          'There are $36$ total pairs, and $6$ doubles: $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$.\nSubtract the doubles: $36 - 6 = 30$ pairs have different numbers:\n$$P(\\text{different}) = \\frac{30}{36} = \\frac{5}{6} \\approx 0.8333$$',
      },
    },
    {
      title: '4. Repeated Trials & The "1 Minus None" Shortcut',
      explanation:
        'Whenever a problem asks for the probability that **at least one** thing happens—whether it’s *"at least one of two different tests passes"* or *"rolling a die 3 times and getting at least one odd number"*—never add probabilities! Instead, flip it:\n$$P(\\text{at least one}) = 1 - P(\\text{EVERY single one fails/is opposite})$$\n\nFor $n$ identical independent trials each with failure probability $q$, the chance all $n$ fail is simply **$q^n$**, so **$P(\\text{at least one}) = 1 - q^n$**!',
      workedExample: {
        problem:
          '(a) A fair die is rolled 3 times. What is the probability of getting **at least one odd** number?\n(b) Two independent tests have pass chances $0.8$ and $0.7$. Find $P(\\text{at least one passes})$.',
        solution:
          '- **(a)** The opposite of "at least one odd" is **ALL 3 rolls are even**. Each roll has $P(\\text{even}) = \\frac{3}{6} = \\frac{1}{2}$. For 3 independent rolls:\n  $$P(\\text{at least one odd}) = 1 - \\left(\\frac{1}{2}\\right)^3 = 1 - \\frac{1}{8} = \\frac{7}{8} = \\mathbf{0.875}$$\n- **(b)** Opposite is BOTH fail: $P(\\text{at least one}) = 1 - (1 - 0.8)(1 - 0.7) = 1 - (0.2)(0.3) = 1 - 0.06 = \\mathbf{0.94}$.',
      },
      whyItWorks:
        'Either zero successes happen, OR at least one success happens—there is no third possibility! Keep full decimals across multi-stage gates (like 3 validations multiplied together) and only round at the very end.',
    },
  ],

  s05: [
    {
      title: '1. What Does "Given That" ( | ) Mean? (Zooming Into a Row or Column)',
      explanation:
        'When you see $P(A \\mid B)$, read the vertical bar $\\mid$ as **"given that"**. So $P(A \\mid B)$ literally asks: ***"Suppose we ALREADY know $B$ happened. Now what is the probability of $A$?"***\n\nThink of filtering a spreadsheet down to ONLY the rows where $B$ is true. **$B$ becomes your brand-new denominator!**\n$$P(A \\mid B) = \\frac{P(A \\text{ and } B)}{P(B)} \\qquad \\text{and rearranged:} \\qquad P(A \\cap B) = P(B)\\cdot P(A \\mid B)$$',
      workedExample: {
        problem:
          'Suppose $P(A) = 0.5$ and $P(B \\mid A) = 0.3$. Find $P(A \\cap B)$. Also, in a 300-fish table where $139$ fish have NO toxin and $7$ of those have DNA defects, find $P(\\text{DNA defects} \\mid \\text{no toxin})$.',
        solution:
          '- Use the multiplication formula: $P(A \\cap B) = P(A)\\cdot P(B \\mid A) = 0.5 \\times 0.3 = \\mathbf{0.15}$.\n- For the fish table, we are **given** no toxin, so zoom ONLY into the $139$ no-toxin fish (NOT $300$!): $P(\\text{DNA} \\mid \\text{no toxin}) = \\frac{7}{139} \\approx \\mathbf{0.0504}$.',
      },
    },
    {
      title: '2. Turn Percentages into "100 People" (Finding Missing $P(A \\mid B^c)$)',
      explanation:
        'When a problem gives percentages like $P(A)$, $P(B)$, and $P(A \\mid B)$, and asks for $P(A \\mid B^c)$, **pretend there are 100 students** and fill in a $2\\times 2$ count grid—no messy algebra required!',
      workedExample: {
        problem:
          '30% of students get 12 in MSE, 30% get 12 in SDJ1, and 40% of SDJ1-12 students also get 12 in MSE. Find $P(\\text{MSE 12} \\mid \\text{NOT SDJ1 12})$.',
        solution:
          'Picture **100 students**:\n- $30$ got 12 in SDJ1, leaving **70** who did NOT.\n- $40\\%$ of those $30$ SDJ1-12 students ($0.4 \\times 30 = 12$) got 12 in **both**.\n- Since **30** total got 12 in MSE, $30 - 12 =$ **18** of them must sit in the "NOT SDJ1 12" column!\n\n| | SDJ1 = 12 | NOT SDJ1 = 12 | Total |\n|---|---|---|---|\n| **MSE = 12** | 12 | **18** | 30 |\n| **NOT MSE = 12** | 18 | 52 | 70 |\n| **Total** | 30 | **70** | 100 |\n\nOut of the `70` non-SDJ1 students, `18` got 12 in MSE $\\implies \\frac{18}{70} \\approx \\mathbf{0.2571}$.',
      },
    },
    {
      title: '3. Building 3×3 Contingency Tables From Clues & Testing Independence',
      explanation:
        'Sometimes an exam gives you scattered survey clues and asks you to finish a **$3\\times 3$ table** before computing probabilities. Treat it like a mini Sudoku:\n1. Put every given cell count and row/column total into the grid.\n2. Fill any row or column missing only **one** number by subtracting from its total (or use relational clues like *"Suburban = Rural + 30"*!).\n\nNext, how do you test **Statistical Independence**? Two events $A$ and $B$ are independent ONLY if knowing $B$ happened leaves the probability of $A$ **unchanged**:\n$$P(A \\mid B) = P(A) \\qquad (\\text{equivalently, } P(A \\cap B) = P(A)\\cdot P(B))$$\nIf $P(A \\mid B) \\neq P(A)$, they are **NOT independent**!',
      visual: 'wt-independence-bars',
      workedExample: {
        problem:
          'A survey of 478 students tracks Location (`Rural=149, Suburban, Urban=178`) vs Motivation (`Grades=247, Learning=141, Social`). Given: Rural Learning $= 50$, Urban Grades $= 103$, Suburban Learning $= 42$, and Suburban Grades $=$ Rural Grades $+ 30$.\n(a) Find Rural Grades, Suburban Grades, and Suburban Social.\n(b) Are Grades and Rural independent?',
        solution:
          '- **(a) Solve step-by-step like Sudoku:**\n  - Suburban total $= 478 - 149 - 178 = 151$. Social total $= 478 - 247 - 141 = 90$.\n  - In the Grades row: `Rural + (Rural + 30) + 103 = 247` $\\implies 2\\cdot\\text{Rural} = 114 \\implies$ **Rural Grades $= 57$**, **Suburban Grades $= 87$**!\n  - Now Suburban col has `87 + 42 + Social = 151` $\\implies$ **Suburban Social $= 22$**!\n- **(b) Test independence:**\n  - Overall $P(\\text{Grades}) = \\frac{247}{478} \\approx 51.7\\%$.\n  - Given Rural: $P(\\text{Grades} \\mid \\text{Rural}) = \\frac{57}{149} \\approx 38.3\\%$.\n  - Since $38.3\\% \\neq 51.7\\%$, **NO—they are NOT independent!**',
      },
    },
    {
      title: '4. Total Probability & Bayes’ Theorem (The Table-of-1,000 Spam Filter)',
      explanation:
        '- **Total Probability:** Split everyone into non-overlapping branches (like doctor-regulars vs non-regulars), multiply along each branch, and add them up. Watch out for flipped wording like *"40% have NO issues"* $\\implies 60\\%$ DO have issues!\n- **Bayes’ Theorem (Spam-Filter Trick):** When you know $P(\\text{word} \\mid \\text{Spam})$ and want the flipped question $P(\\text{Valid} \\mid \\text{word})$, don’t panic about formulas—picture **1,000 emails** (or 100) and count how many fall into each bucket!',
      visual: 'wt-tree-probability',
      workedExample: {
        problem:
          '25% of emails are Spam (so 75% are Valid). The word `"free"` appears in 50% of Spam emails and 4% of Valid emails. Given an email contains `"free"`, what is the probability it is Valid?',
        solution:
          'Picture **1,000 emails**:\n- **250 Spam** emails: $50\\%$ contain `"free"` $\\implies 0.50 \\times 250 = \\mathbf{125}$ spam `"free"` emails.\n- **750 Valid** emails: $4\\%$ contain `"free"` $\\implies 0.04 \\times 750 = \\mathbf{30}$ valid `"free"` emails.\n\nTotal emails containing `"free"` $= 125 + 30 = 155$. Out of ONLY those $155$ emails, $30$ are Valid:\n$$P(\\text{Valid} \\mid \\text{"free"}) = \\frac{30}{155} = \\frac{6}{31} \\approx \\mathbf{0.1935}$$',
      },
    },
  ],

  s06: [
    {
      title: '1. Center & Outlier Effect: Mean vs. Median vs. Mode',
      explanation:
        'Suppose you measure server response times (in ms): `10, 12, 12, 16, 100`.\n- **Mean ($\\bar{x}$):** Add everything up and divide by $n$ ($150 / 5 = 30$). **Sensitive to outliers!** Just ONE giant spike like `100` or `1200` drags the Mean way up.\n- **Median:** **SORT** smallest-to-largest first, then pick the middle number (**`12`**). (If $n$ is even, average the two middle numbers.) **Resistant to outliers!** Even if `100` became `1,000,000`, the median stays `12`!\n- **Mode:** Most frequent value (**`12`**).',
      workedExample: {
        problem:
          'An API has 19 normal response times (`45..200 ms`) and 1 huge timeout (`1200 ms`). Why is the Mean (`155.35 ms`) more than double the Median (`71.00 ms`)?',
        solution:
          '- The single extreme value `1200` adds `1200` to the numerator of the **Mean**, pulling $\\bar{x}$ sharply upward to `155.35 ms`.\n- For the **Median**, sorting puts `1200` at slot #20; the middle slots #10 (`70`) and #11 (`72`) don’t care how huge slot #20 is, so the Median stays calmly at $(70 + 72)/2 = \\mathbf{71.00\\text{ ms}}$!',
      },
    },
    {
      title: '2. How Spread Out Is It? (Sample Variance, Std Dev, CV & ddof=1)',
      explanation:
        'Knowing the average isn’t enough! **Sample Variance ($s^2$)** and **Sample Standard Deviation ($s = \\sqrt{s^2}$)** measure typical distance from the mean:\n1. Find $\\bar{x}$, then subtract $\\bar{x}$ from every number.\n2. **Square** each distance and add them all up.\n3. Divide by **$n - 1$** (one less than the count—NOT $n$!) to get **$s^2$**.\n4. Take $\\sqrt{s^2}$ to get **$s$**.\n5. Divide by the mean to get the **Coefficient of Variation**: $CV = \\frac{s}{\\bar{x}} \\times 100\\%$.',
      workedExample: {
        problem: 'Find sample variance $s^2$, standard deviation $s$, and $CV$ for `60, 40, 60, 40, 50`.',
        solution:
          '1. Mean $\\bar{x} = (60+40+60+40+50)/5 = 50$.\n2. Distances from 50: `+10, -10, +10, -10, 0`.\n3. Square and add: $100 + 100 + 100 + 100 + 0 = 400$.\n4. Divide by $n - 1 = 4$: $s^2 = 400 / 4 = 100$.\n5. Square root: $s = \\sqrt{100} = 10$.\n6. $CV = \\frac{10}{50} \\times 100\\% = \\mathbf{20\\%}$.',
      },
      whyItWorks:
        'Python trap! By default `np.std(x)` and `np.var(x)` divide by $n$ (`ddof=0`). To match sample variance/std dev by hand, you MUST use `ddof=1`!',
    },
    {
      title: '3. Quartiles (Odd vs. Even n) & Mild (1.5×IQR) vs. Extreme (3×IQR) Outliers',
      explanation:
        'To find quartiles $Q_1$ and $Q_3$ using the course textbook method:\n1. **SORT** the numbers smallest to largest.\n2. Split into a **lower half** and an **upper half**:\n   - If **$n$ is even** (e.g. 10 items): split cleanly into `5 + 5`.\n   - If **$n$ is odd** (e.g. 11 items): find the exact middle item (item #6) and **EXCLUDE IT** from both halves—leaving `5` below and `5` above!\n3. **$Q_1$** = median of lower half; **$Q_3$** = median of upper half; **$IQR = Q_3 - Q_1$**.\n\nNow build **TWO pairs of outlier fences**:\n- **Mild Outlier Fences ($1.5\\cdot IQR$):** outside $[Q_1 - 1.5\\cdot IQR,\\; Q_3 + 1.5\\cdot IQR]$ (but inside the $3\\cdot IQR$ fence).\n- **Extreme Outlier Fences ($3.0\\cdot IQR$):** strictly below $Q_1 - 3\\cdot IQR$ or strictly above $Q_3 + 3\\cdot IQR$!',
      visual: 'wt-outliers-numberline',
      workedExample: {
        problem:
          'For the 11 sorted numbers `[120, 150, 180, 200, 220, 250, 280, 300, 350, 400, 1200]`, find $Q_1$, $Q_3$, $IQR$, and classify `1200` as Mild or Extreme.',
        solution:
          '1. **$n = 11$ (odd!)**: the middle item is #6 (`250`). **Exclude `250`** before splitting!\n2. **Lower half (5 items):** `[120, 150, 180, 200, 220]` $\\implies$ middle is **$Q_1 = 180$**.\n3. **Upper half (5 items):** `[280, 300, 350, 400, 1200]` $\\implies$ middle is **$Q_3 = 350$**.\n4. **$IQR$:** $350 - 180 = \\mathbf{170}$.\n5. **Check fences:**\n   - Upper Mild Fence $= 350 + 1.5(170) = 605$.\n   - Upper Extreme Fence $= 350 + 3(170) = 350 + 510 = \\mathbf{860}$.\n   Since $1200 > 860$, `1200` is an **Extreme outlier**!',
      },
    },
    {
      title: '4. Empirical Rule & Shape Check (Normal Bell vs. Flat / Multimodal / Skewed)',
      explanation:
        'If data truly follows a symmetric **Normal (Gaussian) bell curve**, the **Empirical Rule** promises:\n- ~**68.3%** of values lie within $\\bar{x} \\pm 1s$\n- ~**95.4%** within $\\bar{x} \\pm 2s$\n- ~**99.7%** within $\\bar{x} \\pm 3s$\n\n**HUGE EXAM TRAP:** Having $\\text{Mean} \\approx \\text{Median}$ is **NOT enough** to be normal! Always check the **shape** too:\n1. **Is there one central peak?** If every number appears once with a gap in the middle (like `98..102` and `105..114` with `103, 104` missing), the distribution is **flat / multimodal**, NOT a bell curve!\n2. **Check the actual % within $\\pm 1s$:** A flat/uniform list puts way less than $68.3\\%$ inside $\\bar{x} \\pm 1s$ (e.g., only $53.3\\%$)!',
      visual: 'wt-normal-vs-skewed',
      workedExample: {
        problem:
          'A dataset has values `[98, 99, 100, 101, 102, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114]` ($\\bar{x} \\approx 106.33$, $s \\approx 5.30$). Does it follow the Empirical Rule for a normal distribution?',
        solution:
          '1. Compute $\\bar{x} \\pm 1s = [101.03,\\; 111.63]$. Count how many of the 15 numbers fall inside: `101, 102, 105, 106, 107, 108, 109, 110, 111` $= 9$? Wait: check carefully—$106.33 - 5.30 = 101.03$, so `101` is OUTSIDE! Only `102, 105, 106, 107, 108, 109, 110, 111` $= \\mathbf{8}$ values sit inside!\n2. $8 / 15 = \\mathbf{53.3\\%}$, far below the expected **$68.3\\%$**!\n3. Look at the numbers too: every value appears once with a gap at `103–104` (**flat / multimodal**), NOT a smooth bell curve. Answer: **No—it does not follow a smooth Gaussian bell curve!**',
      },
    },
  ],
};
