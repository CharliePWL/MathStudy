import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_1: Record<string, WalkthroughStep[]> = {
  s01: [
    {
      title: '1. What Is a Function? (Inputs, Outputs & What Breaks It)',
      explanation:
        'A **function** is really just a fancy word for a rule or a machine. You drop a number $x$ in the top, the machine does some math to it, and **one** single answer $f(x)$ pops out the bottom.\n\nTwo quick words you will hear a lot:\n- **Domain** just means: *"What numbers are safe to drop in without breaking the machine?"*\n- **Range** just means: *"What answers can actually come out?"*\n\nLet’s pause and think: what kind of math actually breaks a function? Only three everyday things:\n1. **Dividing by zero** (we can never have $0$ on the bottom of a fraction).\n2. **Square root of a negative number** (like $\\sqrt{-9}$, which isn’t a real number).\n3. **Logarithm of zero or a negative number** (like $\\log(0)$ or $\\ln(-2)$).',
      visual: 'wt-function-machine',
      workedExample: {
        problem:
          'Say $f(x) = 2x + 3$. What is $f(4)$? And what numbers are NOT allowed in $g(x) = \\frac{1}{x - 5}$?',
        solution:
          'Let’s take these one at a time:\n1. For $f(4)$, all it’s asking is: *"Wherever you see $x$, plug in $4$."* So:\n$$f(4) = 2(4) + 3 = 8 + 3 = 11$$\n2. Now look at $g(x) = \\frac{1}{x - 5}$. There is no square root and no log here—just a fraction! A fraction only breaks when its bottom equals $0$. Let’s check when that happens:\n$$x - 5 = 0 \\implies x = 5$$\nSo $5$ is the **only** bad input! Every other real number works great. In math symbols, we write that as $\\mathbb{R} \\setminus \\{5\\}$, which you just read out loud as *"all real numbers except 5."* ',
      },
      whyItWorks:
        'Whenever a problem asks for the **domain**, don’t overthink it—just scan for fractions (bottom can’t be $0$), square roots (inside must be $\\ge 0$), and logs (inside must be $> 0$).',
    },
    {
      title: '2. Chaining Two Functions Together: f(g(x))',
      explanation:
        'What if we hook two machines up back-to-back? You drop $x$ into the first machine, take whatever comes out, and immediately drop *that* answer into the second machine.\n\nIn math, we write $(f \\circ g)(x)$ or $f(g(x))$. The trick is super simple: **always start on the inside and work your way out.** So in $f(g(x))$, the $g$ machine goes **first**, and the $f$ machine goes **second**.',
      workedExample: {
        problem: 'Let $f(x) = x^2$ and $g(x) = 3x + 1$. Find $f(g(2))$ and $g(f(2))$.',
        solution:
          'Let’s do $f(g(2))$ from the inside out:\n- **Inside first:** plug $2$ into $g$: $g(2) = 3(2) + 1 = 6 + 1 = 7$.\n- **Outside second:** take that $7$ and plug it into $f$: $f(7) = 7^2 = 49$.\n\nNow let’s flip the order and try $g(f(2))$:\n- **Inside first:** plug $2$ into $f$: $f(2) = 2^2 = 4$.\n- **Outside second:** take that $4$ and plug it into $g$: $g(4) = 3(4) + 1 = 13$.\n\nNotice $49$ is NOT the same as $13$! Order definitely matters here.',
      },
    },
    {
      title: '3. Running a Function Backwards (Inverses)',
      explanation:
        'Think of an **inverse** $f^{-1}(x)$ as an **undo button**. If $f(x)$ takes $3$ and turns it into $9$, then $f^{-1}$ takes $9$ and brings you right back to $3$.\n\nThink about getting dressed in the morning: you put on socks, then shoes. To undo that at night, you take off shoes first, then socks—opposite steps in the **reverse order**!\n\nTo find an inverse algebraically, just replace $f(x)$ with $y$, solve the equation to get $x$ all by itself, and swap the letters $x$ and $y$ at the very end.',
      workedExample: {
        problem: 'Find the inverse of $f(x) = \\frac{6}{5 - x}$.',
        solution:
          'Let’s write $y = \\frac{6}{5 - x}$ and gently unwrap $x$ step by step:\n1. First, let’s get $5 - x$ out of the bottom by multiplying both sides by $(5 - x)$:\n$$y(5 - x) = 6$$\n2. Divide both sides by $y$:\n$$5 - x = \\frac{6}{y}$$\n3. Add $x$ to the right and subtract $\\frac{6}{y}$ from the left so $x$ is alone:\n$$x = 5 - \\frac{6}{y}$$\n4. Swap $x$ and $y$ to get our undo machine:\n$$f^{-1}(x) = 5 - \\frac{6}{x}$$',
      },
      whyItWorks:
        'A function can only have an undo button if it is **one-to-one** (two different inputs never give the same answer—otherwise how would you know which one to undo back to?) and **onto** (every target output can actually be reached).',
    },
    {
      title: '4. What Are Logarithms? (Just Missing Exponents!)',
      explanation:
        'Let’s clear up the #1 mystery in algebra: a **logarithm** is not a weird new shape—it is literally just asking for a **missing exponent**!\n\nCompare these two questions:\n- Exponent question: *"$2$ to the $5$th power equals what?"* $\\to$ $2^5 = 32$.\n- Logarithm question: *"$2$ to the WHAT power gives you $32$?"* $\\to$ $\\log_2(32) = 5$.\n\nWhenever you see $\\log_{\\text{base}}(\\text{number}) = \\text{exponent}$, read it out loud as: ***"The base raised to what exponent gives me this number?"***\n\nTwo shorthand notations to recognize right away:\n- Plain $\\log(x)$ (with no tiny number) means base $10$ ($\\log_{10} x$).\n- $\\ln(x)$ means base $e \\approx 2.718$ ($\\log_e x$).',
      workedExample: {
        problem: 'Find $\\log_2(16)$, and solve $\\log_{10}(x) = 3$.',
        solution:
          '- For $\\log_2(16)$, ask yourself: *"2 to what power equals 16?"* Let’s count: $2^1=2$, $2^2=4$, $2^3=8$, $2^4=16$. Boom—the missing exponent is **$4$**!\n- For $\\log_{10}(x) = 3$, remember the answer to a log (`3`) IS the exponent, and the tiny subscript (`10`) is the base. Rewrite it as a power: $10^3 = x$, so $x = 1000$.',
      },
      whyItWorks:
        'Because a log is just an exponent, $\\log_b(1)$ is ALWAYS $0$ (anything to the $0$ power is $1$), and $\\log_b(b)$ is ALWAYS $1$ (anything to the $1$st power is itself).',
    },
  ],

  s02: [
    {
      title: '1. Why Computers Count in 0s and 1s (Place Value)',
      explanation:
        'Think back to elementary school when you learned what `342` means. Each column has a value that is $10$ times bigger than the column to its right (`100s | 10s | 1s`).\n\nComputers don’t have 10 fingers—they only have tiny electrical switches that are either **OFF (`0`)** or **ON (`1`)**. So instead of multiplying by $10$ each step left, **binary (base 2)** multiplies by $2$ each step left:\n\n| Binary Place | $2^4 = \\mathbf{16}$ | $2^3 = \\mathbf{8}$ | $2^2 = \\mathbf{4}$ | $2^1 = \\mathbf{2}$ | $2^0 = \\mathbf{1}$ |\n|---|---|---|---|---|---|\n| **Example `10110₂`** | `1` (ON $\\to 16$) | `0` (OFF) | `1` (ON $\\to 4$) | `1` (ON $\\to 2$) | `0` (OFF) |',
      workedExample: {
        problem: 'Turn the binary number `10110₂` into a normal base-10 number.',
        solution:
          'Write the powers of $2$ above each digit, starting with $1$ on the far right and doubling as you move left (`16, 8, 4, 2, 1`). Now just add up the places that have a `1` switched ON:\n- `1` in the $16$s place $= 16$\n- `0` in the $8$s place $= 0$\n- `1` in the $4$s place $= 4$\n- `1` in the $2$s place $= 2$\n- `0` in the $1$s place $= 0$\nAdd the ON switches together: $16 + 4 + 2 = 22$!',
      },
    },
    {
      title: '2. Going Backwards: Normal Number → Binary',
      explanation:
        'How do we turn a normal number like `49` into binary? Just list out the doubling place values (`64, 32, 16, 8, 4, 2, 1`) and ask from left to right: *"Does this piece fit inside what I have left?"* If yes, write `1` and subtract it. If it’s too big, write `0`.',
      workedExample: {
        problem: 'Write $49$ in binary.',
        solution:
          'Start with $49$ and work down the powers of $2$:\n1. Does `64` fit in `49`? No, too big.\n2. Does `32` fit in `49`? **Yes!** Write `1`, and $49 - 32 = 17$ left.\n3. Does `16` fit in `17`? **Yes!** Write `1`, and $17 - 16 = 1$ left.\n4. Do `8`, `4`, or `2` fit in `1`? No, no, no $\\to$ write `0`, `0`, `0`.\n5. Does `1` fit in `1`? **Yes!** Write `1`, and $1 - 1 = 0$ left.\nPut the digits together: `110001₂`!',
      },
    },
    {
      title: '3. Hexadecimal (Base 16) & The 4-Bit Shortcut',
      explanation:
        'Reading a huge binary number like `11011011` makes your eyes hurt. So programmers bundle **4 binary digits** together into **1 hexadecimal (base 16) digit**! Think of the 4 bits as weights **`8, 4, 2, 1`**.\n\nSince 4 bits go from `0` up to $8+4+2+1 = 15$, hex uses `0–9` and then six letters:\n\n| Decimal | 10 | 11 | 12 | 13 | 14 | 15 |\n|---|---|---|---|---|---|---|\n| **Hex Symbol** | **A** | **B** | **C** | **D** | **E** | **F** |\n| **4-Bit Binary** | `1010` | `1011` | `1100` | `1101` | `1110` | `1111` |',
      workedExample: {
        problem: 'Turn `3A₁₆` into normal decimal, and turn `11010101₂` into hex.',
        solution:
          '- For `3A₁₆`: the right column is ones ($16^0 = 1$) and the left column is sixteens ($16^1 = 16$). Remember `A` means `10`, so:\n  $3(16) + 10(1) = 48 + 10 = 58$.\n- For `11010101₂`: chop it into groups of 4 from **right to left**: `1101 | 0101`.\n  - Left group `1101`: using `8, 4, 2, 1`, that’s $8 + 4 + 0 + 1 = 13$, which is **`D`**.\n  - Right group `0101`: that’s $0 + 4 + 0 + 1 = 5$, which is **`5`**.\n  Put them side by side: **`D5₁₆`**!',
      },
      whyItWorks:
        'Always slice your 4-bit groups starting from the **right**! If the leftmost group only has 2 or 3 bits (like `101`), just imagine zeros in front (`0101` $= 5$).',
    },
    {
      title: '4. Adding Binary Numbers by Hand',
      explanation:
        'Adding in binary works the exact same way as grade-school addition—just carry at `2` instead of `10`!\n- $0 + 0 = 0$\n- $1 + 0 = 1$\n- $1 + 1 = 2$ $\\to$ in binary $2$ is `10`, so write **`0`** and carry **`1`**.\n- $1 + 1 + 1 = 3$ $\\to$ in binary $3$ is `11`, so write **`1`** and carry **`1`**.',
      workedExample: {
        problem: 'Add `1011₂` and `1101₂`.',
        solution:
          'Line them up and add one column at a time from **right to left**:\n- Ones place: $1 + 1 = 2$ $\\to$ write `0`, carry `1`.\n- Twos place: $1 + 0 + (\\text{carry } 1) = 2$ $\\to$ write `0`, carry `1`.\n- Fours place: $0 + 1 + (\\text{carry } 1) = 2$ $\\to$ write `0`, carry `1`.\n- Eights place: $1 + 1 + (\\text{carry } 1) = 3$ $\\to$ write `1`, carry `1` to a new 16s column.\nResult: **`11000₂`**. Let’s sanity-check in normal numbers: `1011₂` is $11$, `1101₂` is $13$, $11+13=24$, and `11000₂` $= 16+8 = 24$. Spot on!',
      },
    },
  ],

  s03: [
    {
      title: '1. What Is a Set? (Just a Bag of Unique Items)',
      explanation:
        'A **set** is literally just a collection (think of a bag or playlist) of unique things written inside curly braces $\\{\\dots\\}$. Only two simple rules apply:\n1. **Order doesn’t matter:** $\\{1, 2, 3\\}$ is the exact same set as $\\{3, 1, 2\\}$.\n2. **No repeats:** every item only gets listed once.\n\nWhen you see vertical bars around a set like $|A|$, read it out loud as: ***"How many items are inside set $A$?"***',
      workedExample: {
        problem:
          'If $A = \\{2, 4, 6, 8\\}$ and $B = \\{x \\in \\mathbb{Z} \\mid 1 \\le x \\le 5\\}$, what is $|A|$, and what is inside $B$?',
        solution:
          '- Count the items in $A$: there are `4` numbers, so $|A| = 4$.\n- Now let’s translate $B$ into plain English! $\\in$ means *"is in"*, $\\mathbb{Z}$ means *"whole numbers"*, and $\\mid$ means *"such that"*. So $B$ says: *"all whole numbers from 1 up to 5."* That gives $B = \\{1, 2, 3, 4, 5\\}$, and $|B| = 5$.',
      },
    },
    {
      title: '2. Combining, Overlapping & Subtracting Sets',
      explanation:
        'Think of two bags, $A = \\{1, 2, 3\\}$ and $B = \\{3, 4, 5\\}$. Here are the four operations in plain English:\n- **Union ($A \\cup B$):** Notice the cup $\\cup$ holds everything! Pour both bags together: $\\{1, 2, 3, 4, 5\\}$ (in $A$ **OR** $B$).\n- **Intersection ($A \\cap B$):** Only keep what is in **BOTH** bags (the overlap): $\\{3\\}$.\n- **Difference ($A - B$ or $A \\setminus B$):** Start with $A$, and kick out anything that also shows up in $B$: $\\{1, 2\\}$.\n- **Complement ($A^c$):** Everything in the whole problem that is **NOT** in $A$.',
      visual: 'wt-set-ops',
      workedExample: {
        problem:
          'In a class, 20 people like Python, 15 like Java, and 8 like BOTH. How many students like at least one of the two?',
        solution:
          'Careful! If you just add $20 + 15 = 35$, you accidentally counted the $8$ people who like BOTH **twice** (once in the Python group and once in the Java group).\nTo fix that, subtract the overlap once:\n$$20 + 15 - 8 = 27\\text{ students.}$$',
      },
    },
    {
      title: '3. Subsets, Power Sets & Pairing Up Items',
      explanation:
        '- **Subset ($A \\subseteq B$):** Every single thing in $A$ is also inside $B$. In a Venn diagram, circle $A$ sits completely *inside* circle $B$!\n- **Power Set $\\mathcal{P}(A)$:** The collection of every smaller subset you could build from $A$ (including empty $\\emptyset$ and $A$ itself). If $A$ has $n$ items, each item gets a simple yes/no choice (`in` or `out`), so there are $2 \\times 2 \\times \\dots = 2^n$ total subsets.\n- **Cartesian Product ($A \\times B$):** Every ordered pair `(item from A, item from B)`. Think of outfits: 2 shirts and 3 pants make $2 \\times 3 = 6$ pairs.',
      workedExample: {
        problem: 'If $A = \\{1, 2\\}$ and $B = \\{x, y, z\\}$, how many subsets does $A$ have, and how many pairs are in $A \\times B$?',
        solution:
          '- $A$ has $2$ items, so it has $2^2 = 4$ subsets: $\\emptyset$, $\\{1\\}$, $\\{2\\}$, and $\\{1, 2\\}$.\n- For $A \\times B$, multiply the sizes: $|A| \\times |B| = 2 \\times 3 = 6$ pairs.',
      },
    },
    {
      title: '4. Membership Tables (Turning Set Logic into 0s and 1s)',
      explanation:
        'A membership table checks whether an element is inside a tricky set formula using `1` (**"Yes, it’s in"**) and `0` (**"No, it’s out"**):\n\n| Operation | Meaning | When does it equal `1`? |\n|---|---|---|\n| $X \\cup Y$ | Union (OR) | At least one of $X$ or $Y$ is `1` |\n| $X \\cap Y$ | Intersection (AND) | **Both** $X = 1$ and $Y = 1$ |\n| $X^c$ | Complement (NOT) | Flips `1` $\\leftrightarrow$ `0` |\n| $X - Y$ | Difference (Kick out $Y$) | **ONLY** when $X = 1$ and $Y = 0$ |',
      workedExample: {
        problem: 'Suppose $A = 1, B = 0, C = 1$. Is the element inside $(A \\cup B) - C$?',
        solution:
          'Work inside the parentheses first:\n1. $A \\cup B = 1 \\cup 0 = 1$ (since it’s in $A$, it’s in $A$ or $B$).\n2. Now do $- C$: we have $1 - 1$. Remember subtraction kicks out anything inside $C$! Since it IS in $C$ (`1`), it gets kicked out $\\implies 0$.',
      },
    },
  ],

  s04: [
    {
      title: '1. Smart Counting (The Multiplication Rule)',
      explanation:
        'Imagine building a custom laptop: you pick 1 of 5 memory sizes, then 1 of 3 screens, then 1 of 4 drives. Instead of writing out all combinations one by one, you simply multiply the number of choices at each step:\n$$5 \\times 3 \\times 4 = 60\\text{ laptops}$$\nThat’s the **Multiplication Rule**—whenever choices happen one after another, multiply them!',
      workedExample: {
        problem: 'How many 4-digit PIN codes can you make from digits `0–9` if you ARE allowed to repeat digits?',
        solution:
          'Count how many options each slot has (`0, 1, 2, 3, 4, 5, 6, 7, 8, 9` = **10 digits**):\n- Slot 1: 10 choices\n- Slot 2: 10 choices\n- Slot 3: 10 choices\n- Slot 4: 10 choices\nMultiply them: $10 \\times 10 \\times 10 \\times 10 = 10^4 = 10{,}000$ PINs.',
      },
    },
    {
      title: '2. Does Order Matter? (Permutations vs Combinations)',
      explanation:
        'Whenever a problem asks *"How many ways?"*, ask yourself two quick questions:\n\n| Question 1: Repeats allowed? | Question 2: Does order matter? | Formula | Everyday Example |\n|---|---|---|---|\n| **Yes** (can reuse) | **Yes** | $n^r$ | 4-digit PIN code (`10^4`) |\n| **No** (can’t reuse) | **Yes** (**Permutation**) | $P(n, r) = \\frac{n!}{(n - r)!}$ | 1st, 2nd, 3rd place race medals |\n| **No** (can’t reuse) | **No** (**Combination**) | $\\binom{n}{r} = \\frac{n!}{r!(n - r)!}$ | Picking 2 friends for a study group |\n\nNotice the only difference between **Permutation** and **Combination** is dividing by $r!$ to erase the duplicate orderings (`Alex & Sam` = `Sam & Alex`)!',
      workedExample: {
        problem: 'From 5 students, how many ways can you pick a 2-person study group?',
        solution:
          'Does order matter for a study group? Nope—picking Alex then Sam is the same group as Sam then Alex! So we use combinations:\n$$\\binom{5}{2} = \\frac{5!}{2!\\,3!} = \\frac{5 \\times 4}{2 \\times 1} = \\frac{20}{2} = 10\\text{ groups.}$$',
      },
    },
    {
      title: '3. Probability & The "1 Minus None" Shortcut',
      explanation:
        'Probability is just a fraction between `0` (impossible, 0%) and `1` (100% guaranteed):\n$$P(\\text{event}) = \\frac{\\text{number of ways it happens}}{\\text{total equally likely ways}}$$\n\nNow here is a huge time-saving trick! Whenever a problem asks for the chance that **at least one** thing happens (like *"at least one test passes"*), doing it directly takes forever because you have to add up "only #1 passes + only #2 passes + both pass".\n\nInstead, look at the **exact opposite**: the ONLY way *"at least one passes"* fails is if **EVERY SINGLE ONE FAILS**. Just find the chance they all fail, and subtract from `1`!',
      workedExample: {
        problem: 'Two independent tests have pass chances $0.8$ (80%) and $0.7$ (70%). What is the probability that **at least one** passes?',
        solution:
          'Don’t add $0.8 + 0.7$ (that gives $1.5$, which is over 100%!). Flip it instead:\n1. Chance Test 1 fails $= 1 - 0.8 = 0.2$\n2. Chance Test 2 fails $= 1 - 0.7 = 0.3$\n3. Since they are independent, multiply to get the chance **BOTH fail**: $0.2 \\times 0.3 = 0.06$ (6%).\n4. Subtract from $1$ to get everything else (at least one passes): $1 - 0.06 = 0.94$ (94%)!',
      },
      whyItWorks:
        'Either **zero** tests pass, OR **at least one** passes—there is no third option! Because all possibilities must add up to $1$ (100%), $P(\\text{at least one}) = 1 - P(\\text{none})$.',
    },
  ],

  s05: [
    {
      title: '1. What Does "Given That" ($\\mid$) Mean?',
      explanation:
        'When you see $P(A \\mid B)$, read the vertical bar $\\mid$ as **"given that"**. So $P(A \\mid B)$ literally asks: ***"Suppose we ALREADY know $B$ happened. Now what is the probability of $A$?"***\n\nThink of it like zooming in with a camera, or putting a filter on a spreadsheet. Since you KNOW $B$ is true, every case where $B$ didn’t happen gets thrown in the trash. **$B$ becomes your brand-new denominator!**\n$$P(A \\mid B) = \\frac{P(A \\text{ and } B)}{P(B)}$$',
      workedExample: {
        problem:
          'Out of 100 people surveyed, 40 own a cat, and 10 of those cat owners also own a dog. Given that a person owns a cat, what is the probability they own a dog?',
        solution:
          'We are **given** the person owns a cat—so throw away the 60 non-cat-owners! Zoom into ONLY the $40$ cat owners. Out of those $40$, $10$ also own a dog:\n$$P(\\text{Dog} \\mid \\text{Cat}) = \\frac{10}{40} = 0.25\\text{ (25\\%)}$$\nNotice how crucial it was to divide by $40$, NOT $100$!',
      },
    },
    {
      title: '2. Turn Confusing Percentages into "100 People"',
      explanation:
        'Sometimes a word problem throws lots of percentages at you and asks for something backwards like $P(A \\mid \\text{not } B)$. Instead of drowning in symbols, try Sal’s favorite trick: **pretend there are 100 (or 1000) total people** and write down the exact counts!',
      workedExample: {
        problem:
          '30% of students pass Math, 30% pass Programming, and 40% of Programming passers also pass Math. Find $P(\\text{Math} \\mid \\text{did NOT pass Programming})$.',
        solution:
          'Let’s picture **100 students** and fill in a $2\\times 2$ box:\n- 30 students pass Programming (`30`), leaving **70** who didn’t (`70`).\n- 40% of those 30 Programming passers ($0.4 \\times 30 = 12$) passed **both**.\n- Since **30** total passed Math, $30 - 12 =$ **18** Math passers must sit in the "did NOT pass Programming" column!\n\n| | Passed Prog. | Did NOT pass Prog. | Total |\n|---|---|---|---|\n| **Passed Math** | 12 | **18** | 30 |\n| **Did NOT pass Math** | 18 | 52 | 70 |\n| **Total** | 30 | **70** | 100 |\n\nOut of the `70` non-Programming students, `18` passed Math $\\implies \\frac{18}{70} \\approx 0.2571$!',
      },
    },
    {
      title: '3. Total Probability & Bayes’ Theorem (Splitting into Groups)',
      explanation:
        '- **Total Probability:** To find the overall chance of $A$, split everyone into non-overlapping branches (like *"visits a doctor"* vs *"doesn’t"*). Multiply along each branch, then add the branches together!\n- **Bayes’ Theorem:** Uses that exact same tree total as the denominator so you can flip things backwards: `(branch we want) / (sum of all branches that gave a positive)`.',
      visual: 'wt-tree-probability',
      workedExample: {
        problem:
          'Suppose 70% of people visit the doctor regularly, and 75% of them get sick this winter. Of the other 30%, 95% get sick. What percent of ALL people get sick?',
        solution:
          'Add the sick share from both groups:\n- Regulars who get sick: $0.70 \\times 0.75 = 0.525$ (52.5% of everyone)\n- Non-regulars who get sick: $0.30 \\times 0.95 = 0.285$ (28.5% of everyone)\nAdd them together: $0.525 + 0.285 = 0.81$ (81% overall)!',
      },
    },
  ],

  s06: [
    {
      title: '1. Where Is the Middle? (Mean, Median & Mode)',
      explanation:
        'Suppose you have a bunch of numbers, like 5 server response times (in ms): `10, 12, 12, 16, 100`. There are three ways to describe the "center":\n- **Mean ($\\bar{x}$):** The normal everyday average—add them up and divide by how many numbers there are ($150 / 5 = 30$). Watch out: one huge outlier like `100` pulls the mean way up!\n- **Median:** Line the numbers up from smallest to largest and point to the one right in the middle: **`12`**. (If there’s an even number of items, average the two middle numbers.) Outliers barely affect the median!\n- **Mode:** The number that shows up most often: **`12`**.',
      workedExample: {
        problem: 'Find the mean and median of `4, 8, 6, 5, 3, 10`.',
        solution:
          '- **Mean:** $(4 + 8 + 6 + 5 + 3 + 10) / 6 = 36 / 6 = 6$.\n- **Median:** First put them in order! `3, 4, 5, 6, 8, 10`. Because there are 6 numbers (even), look at the middle two (`5` and `6`) and average them: $(5 + 6)/2 = 5.5$.',
      },
    },
    {
      title: '2. How Spread Out Is It? (Variance, Std Dev & CV)',
      explanation:
        'Knowing the average isn’t enough! Two classes can both average `50`, yet one has scores `49, 50, 51` while the other has `0, 50, 100`.\n\n**Sample Variance ($s^2$)** and **Sample Standard Deviation ($s = \\sqrt{s^2}$)** tell us how far a typical number sits from the mean:\n1. Find the mean $\\bar{x}$, then subtract $\\bar{x}$ from each number to see how far off it is.\n2. **Square** each distance (so negative and positive distances don’t cancel each other out) and add them all up.\n3. Divide by **$n - 1$** (one less than the count—not $n$!) to get **$s^2$**.\n4. Take the square root $\\sqrt{s^2}$ to get **$s$** back in the original units!',
      workedExample: {
        problem: 'Find sample variance $s^2$, standard deviation $s$, and $CV$ for `60, 40, 60, 40, 50`.',
        solution:
          '1. Mean $\\bar{x} = (60+40+60+40+50)/5 = 50$.\n2. Distances from 50: `+10, -10, +10, -10, 0`.\n3. Square and add: $10^2 + (-10)^2 + 10^2 + (-10)^2 + 0^2 = 100 + 100 + 100 + 100 + 0 = 400$.\n4. Divide by $n - 1 = 5 - 1 = 4$: $s^2 = 400 / 4 = 100$.\n5. Square root: $s = \\sqrt{100} = 10$.\n6. **Coefficient of Variation ($CV$)** compares spread to the average: $CV = \\frac{s}{\\bar{x}} \\times 100\\% = \\frac{10}{50} \\times 100\\% = 20\\%$.',
      },
      whyItWorks:
        'Why $n - 1$ instead of $n$? A small sample tends to look slightly tighter than the full population, so dividing by $n - 1$ nudges our estimate up to stay honest. (Heads-up: Python’s `np.std(x)` divides by $n$ unless you pass `ddof=1`!)',
    },
    {
      title: '3. Quartiles ($Q_1, Q_3$) & Spotting Outliers',
      explanation:
        'Just like the median cuts sorted data in half, **quartiles** cut it into quarters:\n1. **Sort** the list smallest to largest.\n2. Split into a **lower half** and an **upper half** (if $n$ is odd, leave out the exact center number).\n3. **$Q_1$** is the median of the lower half; **$Q_3$** is the median of the upper half.\n4. **$IQR = Q_3 - Q_1$** measures the width of the middle 50%.\n\nTo spot weird **outliers**, build two fences $1.5\\times IQR$ past the box: anything below $Q_1 - 1.5\\cdot IQR$ or above $Q_3 + 1.5\\cdot IQR$ is an outlier!',
      visual: 'wt-outliers-numberline',
      workedExample: {
        problem: 'For `10, 20, 30, 40, 50, 60, 70, 200`, find $Q_1$, $Q_3$, the upper fence, and any outliers.',
        solution:
          '- Lower half: `10, 20, 30, 40` $\\implies Q_1 = (20+30)/2 = 25$.\n- Upper half: `50, 60, 70, 200` $\\implies Q_3 = (60+70)/2 = 65$.\n- $IQR = 65 - 25 = 40$.\n- Upper fence $= Q_3 + 1.5\\cdot IQR = 65 + 1.5(40) = 65 + 60 = 125$.\n- Since `200` is bigger than `125`, **`200` is an outlier** (1 outlier total)!',
      },
    },
  ],
};
