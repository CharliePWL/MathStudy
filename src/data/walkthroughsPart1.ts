import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_1: Record<string, WalkthroughStep[]> = {
  s01: [
    {
      title: '1. What Is a Function? (The Vending Machine Rule)',
      explanation:
        'Imagine a vending machine. You press a button ($x$) and one snack ($f(x)$) comes out. A **function** is any rule that takes an input $x$ and gives back **exactly one** output $f(x)$.\n- **Domain:** All buttons you are *allowed* to press without breaking the machine.\n- **Range:** All snacks that can *actually* come out.',
      workedExample: {
        problem: 'If $f(x) = 2x + 3$, what is $f(4)$? And what is the domain of $g(x) = \\frac{1}{x - 5}$?',
        solution:
          'For $f(4)$: replace $x$ with $4$: $f(4) = 2(4) + 3 = 8 + 3 = 11$.\nFor $g(x) = \\frac{1}{x - 5}$: you can NEVER divide by $0$! Setting the bottom to $0$ gives $x - 5 = 0 \\implies x = 5$. So $5$ is banned. Domain $= \\mathbb{R} \\setminus \\{5\\}$ ("all real numbers except 5").',
      },
      whyItWorks:
        'Three things can break a real-number machine: (1) dividing by $0$, (2) taking a square root of a negative number ($\\sqrt{-4}$ is not real), and (3) taking $\\log$ or $\\ln$ of $0$ or a negative number.',
    },
    {
      title: '2. Chaining Functions Together (Composition: f(g(x)))',
      explanation:
        'Sometimes we feed the output of one machine straight into a second machine. We write $(f \\circ g)(x) = f(g(x))$. Always work **from the inside out**: do $g(x)$ first, then feed that result into $f$.',
      workedExample: {
        problem: 'Let $f(x) = x^2$ and $g(x) = 3x + 1$. Find $(f \\circ g)(2)$ and $(g \\circ f)(2)$.',
        solution:
          '- $(f \\circ g)(2) = f(g(2))$: first $g(2) = 3(2) + 1 = 7$. Then $f(7) = 7^2 = 49$.\n- $(g \\circ f)(2) = g(f(2))$: first $f(2) = 2^2 = 4$. Then $g(4) = 3(4) + 1 = 13$.\nNotice $49 \\neq 13$ — order matters!',
      },
    },
    {
      title: '3. Running a Machine Backwards (Inverses, One-to-One & Onto)',
      explanation:
        'An **inverse** $f^{-1}$ is the "undo" button. To undo $f(x) = 2x + 3$ (which multiplies by 2, then adds 3), you do the reverse in opposite order: subtract 3, then divide by 2: $f^{-1}(x) = \\frac{x - 3}{2}$.\n- A function can only be undone if it is **one-to-one** (different inputs never collide at the same output, like $x^2$ where $(-2)^2 = 2^2 = 4$) and **onto** (every target output is reachable).',
      workedExample: {
        problem: 'Find the inverse of $f(x) = \\frac{6}{5 - x}$.',
        solution:
          'Write $y = \\frac{6}{5 - x}$ and solve for $x$:\n1. Multiply both sides by $(5 - x)$: $y(5 - x) = 6$\n2. Divide by $y$: $5 - x = \\frac{6}{y}$\n3. Rearrange for $x$: $x = 5 - \\frac{6}{y}$\n4. Swap $x$ and $y$: $f^{-1}(x) = 5 - \\frac{6}{x}$.',
      },
    },
    {
      title: '4. What Are Logarithms? (Just Missing Exponents!)',
      explanation:
        'Exponents ask: *"$2$ to the power $5$ equals what?"* ($2^5 = 32$).\nLogarithms flip the question: *"$2$ to the power WHAT equals $32$?"* We write $\\log_2(32) = 5$.\n- Plain $\\log(x)$ means base $10$ ($\\log_{10} x$).\n- $\\ln(x)$ means base $e \\approx 2.718$ ($\\log_e x$).',
      workedExample: {
        problem: 'Evaluate $\\log_2(16)$ and solve $\\log_{10}(x) = 3$.',
        solution:
          '- $\\log_2(16)$ asks: $2^? = 16$. Since $2\\times 2\\times 2\\times 2 = 16$, the answer is $4$.\n- $\\log_{10}(x) = 3$ translates to $10^3 = x$, so $x = 1000$.',
      },
      whyItWorks:
        'Remember: **a logarithm is literally an exponent**. That’s why $\\log_b(1) = 0$ (anything to the 0 power is 1) and $\\log_b(b) = 1$ ($b^1 = b$).',
    },
  ],

  s02: [
    {
      title: '1. Why Computers Don’t Count in Base 10',
      explanation:
        'In everyday base 10, the number `342` means **$3$ hundreds + $4$ tens + $2$ ones** ($3\\cdot 10^2 + 4\\cdot 10^1 + 2\\cdot 10^0$). Notice the powers start at $0$ on the right!\nComputers use tiny switches that are either OFF (`0`) or ON (`1`), so they use **base 2 (binary)**—where each place value doubles instead of multiplying by 10: **$1, 2, 4, 8, 16, 32, 64, 128\\dots$**',
      workedExample: {
        problem: 'Convert binary $10110_2$ to normal decimal.',
        solution:
          'Write place values from right to left ($2^0=1, 2^1=2, 2^2=4, 2^3=8, 2^4=16$):\n- `1` $\\times 16 = 16$\n- `0` $\\times 8 = 0$\n- `1` $\\times 4 = 4$\n- `1` $\\times 2 = 2$\n- `0` $\\times 1 = 0$\nAdd them up: $16 + 4 + 2 = 22_{10}$.',
      },
    },
    {
      title: '2. Decimal → Binary (Subtracting Powers of 2)',
      explanation:
        'To turn a decimal number like `49` into binary, list powers of 2 (`64, 32, 16, 8, 4, 2, 1`) and greedily pick the biggest ones that fit!',
      workedExample: {
        problem: 'Write $49_{10}$ in binary.',
        solution:
          '1. Largest power of 2 $\\le 49$ is $32$: $49 - 32 = 17$ left. (Put `1` at $32$)\n2. Next is $16$: $17 - 16 = 1$ left. (Put `1` at $16$)\n3. $8, 4, 2$ are all $> 1$, so put `0, 0, 0`.\n4. $1$ fits into $1$: $1 - 1 = 0$. (Put `1` at $1$)\nResult: `110001₂`.',
      },
    },
    {
      title: '3. Hexadecimal (Base 16) & The 4-Bit Shortcut',
      explanation:
        'Long binary strings like `1101101111110101` are awful for humans to read. Programmers pack **4 binary bits** into **1 hexadecimal digit**! Because 4 bits go from `0` to `15`, base 16 uses `0–9` and then letters **`A=10, B=11, C=12, D=13, E=14, F=15`**.',
      workedExample: {
        problem: 'Convert $3A_{16}$ to decimal, and convert `11010101₂` to hex.',
        solution:
          '- $3A_{16} = 3\\times 16^1 + 10\\times 16^0 = 48 + 10 = 58_{10}$.\n- Split `11010101` into 4-bit groups from the right: `1101 | 0101`.\n  `1101` $= 8+4+1 = 13 = \\text{D}$; `0101` $= 4+1 = 5$. Answer: `D5₁₆`.',
      },
      whyItWorks:
        'Always group binary digits from **right to left**! If the leftmost group is short (e.g. `101`), pad zeros on the left (`0101` $= 5$). For octal (base 8), group by **3 bits** instead of 4.',
    },
    {
      title: '4. Binary Addition & Multiplication',
      explanation:
        'Adding binary works just like normal addition, except whenever two bits add up to $2$ (`1 + 1`), write `0` and carry `1` (`10₂`). Whenever three bits add to $3$ (`1 + 1 + 1`), write `1` and carry `1` (`11₂`).',
      workedExample: {
        problem: 'Compute $1011_2 + 1101_2$.',
        solution:
          'Right to left:\n- Col 1 ($2^0$): $1 + 1 = 2 \\to$ write `0`, carry `1`\n- Col 2 ($2^1$): $1 + 0 + \\text{carry } 1 = 2 \\to$ write `0`, carry `1`\n- Col 3 ($2^2$): $0 + 1 + \\text{carry } 1 = 2 \\to$ write `0`, carry `1`\n- Col 4 ($2^3$): $1 + 1 + \\text{carry } 1 = 3 \\to$ write `1`, carry `1`\nResult: `11000₂` (check: $11 + 13 = 24$, and `11000₂` $= 16 + 8 = 24$!).',
      },
    },
  ],

  s03: [
    {
      title: '1. What Is a Set? (The Bag of Unique Items)',
      explanation:
        'A **set** is just a collection of distinct items written inside curly braces $\\{\\dots\\}$. Two golden rules:\n1. **Order doesn’t matter:** $\\{1, 2, 3\\} = \\{3, 1, 2\\}$.\n2. **No duplicates:** you never list the same item twice.\n$|A|$ simply means *"how many items are in bag $A$?"*',
      workedExample: {
        problem: 'If $A = \\{2, 4, 6, 8\\}$ and $B = \\{x \\in \\mathbb{Z} \\mid 1 \\le x \\le 5\\}$, what are $|A|$ and $B$?',
        solution:
          '$|A| = 4$ (4 items). The symbol $\\mid$ means "such that", and $\\mathbb{Z}$ means whole numbers, so $B = \\{1, 2, 3, 4, 5\\}$ and $|B| = 5$.',
      },
    },
    {
      title: '2. Combining, Overlapping & Subtracting Sets',
      explanation:
        'Suppose $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$:\n- **Union ($A \\cup B$):** Throw both bags together (remove duplicates): $\\{1, 2, 3, 4, 5\\}$.\n- **Intersection ($A \\cap B$):** Keep ONLY items in **both** bags: $\\{3\\}$.\n- **Difference ($A - B$ or $A \\setminus B$):** Start with $A$, throw away anything that’s also in $B$: $\\{1, 2\\}$.\n- **Complement ($A^c$):** Everything in the whole universe $U$ that is **outside** $A$.',
      workedExample: {
        problem: 'In a class, 20 students like Python, 15 like Java, and 8 like BOTH. How many like Python OR Java?',
        solution:
          'If you just add $20 + 15 = 35$, you counted the 8 "both" students twice! Subtract the overlap once:\n$|P \\cup J| = 20 + 15 - 8 = 27$ students.',
      },
    },
    {
      title: '3. Subsets, Power Sets & Cartesian Products',
      explanation:
        '- **$A \\subseteq B$** means every item in $A$ is inside $B$ (like a small circle sitting inside a big circle in a Venn diagram!).\n- **Power set $\\mathcal{P}(A)$:** All possible subsets you can pick from $A$. With $n$ items, each item can either be IN or OUT (2 choices), so there are **$2^n$** subsets.\n- **Cartesian product $A \\times B$:** Every ordered pair $(a, b)$. Size $= |A| \\times |B|$.',
      workedExample: {
        problem: 'Let $A = \\{1, 2\\}$ and $B = \\{x, y, z\\}$. How many subsets does $A$ have, and how big is $A \\times B$?',
        solution:
          '- Subsets of $A$: $2^2 = 4$ (specifically $\\emptyset, \\{1\\}, \\{2\\}, \\{1,2\\}$).\n- Size of $A \\times B$: $|A| \\cdot |B| = 2 \\times 3 = 6$ pairs.',
      },
    },
    {
      title: '4. Membership Tables (Turning Set Logic into 0s and 1s)',
      explanation:
        'In a membership table, `1` means "item is IN the set" and `0` means "item is NOT in the set".\n- $X \\cup Y$ is `1` if **at least one** of $X, Y$ is `1`.\n- $X \\cap Y$ is `1` if **both** are `1`.\n- $X^c$ **flips** `1` to `0` and `0` to `1`.\n- $X - Y$ is `1` ONLY if $X=1$ and $Y=0$.',
      workedExample: {
        problem: 'If $A=1, B=0, C=1$, is the element in $(A \\cup B) - C$?',
        solution:
          'First $A \\cup B = 1 \\cup 0 = 1$. Next subtract $C = 1$: since it IS in $C$, it gets removed! So $1 - 1 = 0$.',
      },
    },
  ],

  s04: [
    {
      title: '1. Counting Choices Without Listing Everything',
      explanation:
        'Suppose you design a laptop with 5 memory options, 3 screens, and 4 hard drives. Every choice branches out, so total combinations $= 5 \\times 3 \\times 4 = 60$. That’s the **Multiplication Rule**!',
      workedExample: {
        problem: 'How many 4-digit PINs can you make using digits 0–9 if digits CAN repeat?',
        solution:
          'There are $10$ digits (`0` through `9`). Each of the $4$ slots has $10$ choices:\n$10 \\times 10 \\times 10 \\times 10 = 10^4 = 10{,}000$.',
      },
    },
    {
      title: '2. Order Matters (Permutation) vs Order Ignored (Combination)',
      explanation:
        'When you pick $r$ items from $n$ items **without repeating**:\n- **Order matters** (1st, 2nd, 3rd place race): multiply down $r$ times: $P(n, r) = \\frac{n!}{(n - r)!}$.\n- **Order does NOT matter** (picking a 3-person team): divide out the $r!$ duplicate orderings: $\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$.',
      workedExample: {
        problem: 'From 5 students, how many ways can you pick a 2-person committee (order doesn’t matter)?',
        solution:
          '$$\\binom{5}{2} = \\frac{5!}{2!\\,3!} = \\frac{5 \\times 4}{2 \\times 1} = 10$$',
      },
    },
    {
      title: '3. Classical Probability & The "1 Minus None" Superpower',
      explanation:
        'Probability is always between `0` (0%, impossible) and `1` (100%, guaranteed): $P(A) = \\frac{\\text{favorable outcomes}}{\\text{total outcomes}}$.\nOften a question asks: *"What is the probability that **at least one** succeeds?"* Computing all ways directly is painful. Instead, compute the **opposite** (all fail) and subtract from $1$!',
      workedExample: {
        problem: 'You try guessing a 4-option multiple-choice question twice (independently) or run two independent tests with pass rates 0.8 and 0.7. What is the probability at least one test passes?',
        solution:
          '- Fail rate 1 $= 1 - 0.8 = 0.2$\n- Fail rate 2 $= 1 - 0.7 = 0.3$\n- Chance BOTH fail $= 0.2 \\times 0.3 = 0.06$\n- Chance at least one passes $= 1 - 0.06 = 0.94$ (94%)!',
      },
      whyItWorks:
        'Either **none** pass, or **at least one** passes—there are no other possibilities, so those two probabilities must add up to $1.00$!',
    },
  ],

  s05: [
    {
      title: '1. What Does "Given That" ($\\mid$) Actually Mean?',
      explanation:
        'When someone says $P(A \\mid B)$ ("probability of $A$ **given** $B$"), they are handing you new information: **$B$ definitely happened!**\nSo throw away every outcome where $B$ didn’t happen. $B$ becomes your brand-new 100% total (the denominator)!',
      workedExample: {
        problem: 'In a survey of 100 people, 40 have a cat, and 10 of those cat owners ALSO have a dog. Given someone has a cat, what is the probability they have a dog?',
        solution:
          'Filter down to ONLY the $40$ cat owners. Out of those $40$, $10$ have a dog:\n$$P(\\text{Dog} \\mid \\text{Cat}) = \\frac{10}{40} = 0.25$$ (Notice we divided by $40$, NOT $100$!)',
      },
    },
    {
      title: '2. Turning Percentages into a Concrete "100-People" Picture',
      explanation:
        'Conditional probability word problems feel abstract with decimals like `0.3` and `0.4`. A foolproof beginner trick: **pretend there are 100 (or 1000) people**, and fill in the exact counts!',
      workedExample: {
        problem: '30% pass Math, 30% pass Programming, and 40% of those who pass Programming also pass Math. Find $P(\\text{Math} \\mid \\text{NOT Programming})$.',
        solution:
          'Pretend 100 students:\n- 30 pass Programming, 70 do NOT pass Programming.\n- 40% of those 30 Programming passers ($0.4 \\times 30 = 12$) also pass Math.\n- Since 30 total pass Math, $30 - 12 = 18$ Math passers must be among the 70 who didn’t pass Programming!\n- Divide: $18 / 70 \\approx 0.2571$.',
      },
    },
    {
      title: '3. Law of Total Probability & Bayes’ Theorem',
      explanation:
        '- **Total Probability:** Split everyone into non-overlapping groups (e.g. goes to doctor vs doesn’t). Multiply `(group size) × (chance inside that group)` for each group, and add.\n- **Bayes’ Theorem:** Uses that same total as the denominator so you can flip $P(\\text{Test}+ \\mid \\text{Disease})$ into $P(\\text{Disease} \\mid \\text{Test}+)$.',
      workedExample: {
        problem: '70% of people go to the doctor regularly; 75% of them get sick. Of the remaining 30%, 95% get sick. What fraction of ALL people get sick?',
        solution:
          '$P(\\text{Sick}) = 0.70(0.75) + 0.30(0.95) = 0.525 + 0.285 = 0.81$ (81%).',
      },
    },
  ],

  s06: [
    {
      title: '1. Finding the Center: Mean, Median, and Mode',
      explanation:
        'Suppose your last 5 API response times (ms) are `10, 12, 12, 16, 100`:\n- **Mean ($\\bar{x}$):** Add them all and divide by $5$: $150 / 5 = 30$. Notice `100` dragged the mean way up!\n- **Median:** Sort them smallest-to-largest and pick the exact middle: **`12`**. (If $n$ is even, average the two middle values.)\n- **Mode:** Most frequent value: **`12`**.',
      workedExample: {
        problem: 'Find the mean and median of `4, 8, 6, 5, 3, 10`.',
        solution:
          'Mean $= (4+8+6+5+3+10)/6 = 36/6 = 6$.\nSorted: `3, 4, 5, 6, 8, 10`. Even count ($6$), so average 3rd and 4th: $(5+6)/2 = 5.5$.',
      },
    },
    {
      title: '2. Measuring Spread: Sample Variance ($s^2$), Std Dev ($s$), and $CV$',
      explanation:
        'Two servers can both average $50\\text{ ms}$, yet one might consistently give `49–51 ms` while the other bounces between `10 ms` and `90 ms`. **Variance ($s^2$)** and **Standard Deviation ($s = \\sqrt{s^2}$)** measure how far points typically sit from the mean.\n- **Step 1:** Subtract the mean from each point.\n- **Step 2:** Square each difference (so negatives don’t cancel positives) and add them up.\n- **Step 3:** Divide by **$n - 1$** (NOT $n$!) to get $s^2$, then take $\\sqrt{s^2}$ for $s$.',
      workedExample: {
        problem: 'Find $s^2$, $s$, and $CV$ for `60, 40, 60, 40, 50`.',
        solution:
          'Mean $\\bar{x} = 50$. Deviations: `+10, -10, +10, -10, 0`. Squares sum to $100+100+100+100+0 = 400$.\nDivide by $n-1 = 4$: $s^2 = 400/4 = 100$. Take square root: $s = \\sqrt{100} = 10$.\nCoefficient of variation $CV = \\frac{s}{\\bar{x}}\\times 100\\% = \\frac{10}{50}\\times 100\\% = 20\\%$.',
      },
      whyItWorks:
        'Watch out for Python! `np.std(x)` and `np.var(x)` divide by $n$ by default (`ddof=0`). To match sample stats ($n - 1$), you must pass `ddof=1`.',
    },
    {
      title: '3. Quartiles ($Q_1, Q_3$), IQR & Outlier Fences',
      explanation:
        'Quartiles cut your sorted data into quarters:\n1. **Sort** the numbers smallest to largest.\n2. Split into a **lower half** and **upper half** (skip the exact center item if $n$ is odd).\n3. **$Q_1$** = median of lower half; **$Q_3$** = median of upper half.\n4. **$IQR = Q_3 - Q_1$** (width of the middle 50%).\n5. Anything below **$Q_1 - 1.5\\cdot IQR$** or above **$Q_3 + 1.5\\cdot IQR$** is flagged as an **outlier**!',
      workedExample: {
        problem: 'For `10, 20, 30, 40, 50, 60, 70, 200`, find $Q_1, Q_3$, upper fence, and outliers.',
        solution:
          'Lower half: `10, 20, 30, 40` $\\implies Q_1 = (20+30)/2 = 25$.\nUpper half: `50, 60, 70, 200` $\\implies Q_3 = (60+70)/2 = 65$.\n$IQR = 65 - 25 = 40$. Upper fence $= 65 + 1.5(40) = 125$. Since $200 > 125$, there is $1$ outlier!',
      },
    },
  ],
};
