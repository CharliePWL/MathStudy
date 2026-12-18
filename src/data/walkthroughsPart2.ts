import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_2: Record<string, WalkthroughStep[]> = {
  s07: [
    {
      title: '1. Writing Equations as a Clean Number Grid (Augmented Matrix)',
      explanation:
        'Have you ever noticed how tedious it is to write $x_1, x_2, x_3$ and $+$ signs over and over in a system of equations? An **augmented matrix** is just a neat shortcut where we drop the letters and keep ONLY the numbers lined up in columns!\n\nOne super important detail: each column belongs to one variable ($x_1$, then $x_2$, then $x_3$, then the right-hand side). If a variable is missing from an equation, don’t skip its spot—put a **`0`** there!',
      workedExample: {
        problem: 'Pack $x_1 + 2x_3 = 4$ and $2x_2 - 5x_3 = 2$ into an augmented matrix.',
        solution:
          'Notice Row 1 is missing $x_2$ (so put `0` in column 2), and Row 2 is missing $x_1$ (so put `0` in column 1):\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 2 & -5 & 2 \\end{array}\\right]$$\nThat vertical line just stands in for the `=` sign!',
      },
    },
    {
      title: '2. The Staircase Goal: Echelon Form vs Reduced Echelon Form',
      explanation:
        'To solve a matrix easily, we want to clean out the bottom-left corner into a nice staircase of zeros:\n- **Echelon Form (EF):**\n  1. Any all-zero rows sit at the very bottom.\n  2. In each row, the first nonzero number (called a **pivot**) sits strictly to the right of the row above it—making a staircase!\n  3. Everything **below** each pivot is `0`.\n- **Reduced Row Echelon Form (RREF):** Even cleaner! It passes EF, **PLUS** every pivot is **`1`** AND everything **above** each pivot is ALSO **`0`**.',
      workedExample: {
        problem:
          'Which of these is Echelon Form only, and which is Reduced Row Echelon Form?\n$A = \\begin{bmatrix}1 & 3 & -2\\\\ 0 & 1 & 5\\\\ 0 & 0 & 0\\end{bmatrix}$ vs $B = \\begin{bmatrix}1 & 0 & 5\\\\ 0 & 1 & -2\\\\ 0 & 0 & 0\\end{bmatrix}$',
        solution:
          '- In **$A$**: look at column 2—the pivot `1` has a `3` sitting above it! So $A$ is **Echelon Form**, not reduced.\n- In **$B$**: the pivots in columns 1 and 2 are both `1`, and every number above AND below them is `0`. Notice column 3 has no pivot at all, so the `5` and `-2` there are totally fine! $B$ is **Reduced Row Echelon Form**.',
      },
    },
    {
      title: '3. Solving by Row Reduction & Reading How Many Solutions Exist',
      explanation:
        'Think of equations on a scale—you can **swap two rows**, **multiply a row by a nonzero number**, or **add/subtract a multiple of one row from another** without changing the solution.\n\nOnce you reach the staircase, look at the rows to see what kind of answer you have:\n- **Weird impossible row** like `[0  0  0 | 5]` $\\to$ that literally says $0 = 5$, which is impossible! **No solution (inconsistent)**.\n- **No impossible row, and EVERY variable column has a pivot** $\\to$ **Exactly 1 unique solution**.\n- **No impossible row, and at least one variable column has NO pivot** $\\to$ that variable is **free** (it can be anything!), giving **infinitely many solutions**.',
      workedExample: {
        problem: 'Solve $\\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 2 & 5 & 12 \\end{array}\\right]$ using row moves.',
        solution:
          '1. Let’s knock out the `2` in the bottom-left by subtracting $2\\times$ Row 1 from Row 2:\n   Row 2 becomes $[2 - 2(1),\\; 5 - 2(2) \\mid 12 - 2(5)] = [0,\\; 1 \\mid 2]$.\n   Already that tells us $1x_2 = 2$, so $x_2 = 2$!\n2. Now knock out the `2` above that pivot by subtracting $2\\times$ Row 2 from Row 1:\n   Row 1 becomes $[1 - 0,\\; 2 - 2(1) \\mid 5 - 2(2)] = [1,\\; 0 \\mid 1]$.\n   Read straight across: **$x_1 = 1$** and **$x_2 = 2$**!',
      },
    },
  ],

  s08: [
    {
      title: '1. What Is a Vector? (And Stretching + Adding Them)',
      explanation:
        'A **vector** is just an ordered list of numbers stacked vertically, like $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}$. Think of it like GPS directions: *"go 2 steps East, 1 step South, and 4 steps Up."*\n\n- Multiply a vector by a plain number (a **scalar**) $\\to$ just multiply every single entry inside.\n- Add two vectors of the same height $\\to$ just add matching rows straight across.\n- Mixing stretched vectors together (like $3\\mathbf{v}_1 - 2\\mathbf{v}_2$) is called a **linear combination**.',
      workedExample: {
        problem: 'Calculate $2\\begin{bmatrix}1\\\\ 3\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix}$.',
        solution:
          'First stretch the left vector by multiplying every entry by $2$, then add row by row:\n$$\\begin{bmatrix}2(1)\\\\ 2(3)\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}2\\\\ 6\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}2 - 1\\\\ 6 + 4\\end{bmatrix} = \\begin{bmatrix}1\\\\ 10\\end{bmatrix}$$',
      },
    },
    {
      title: '2. Parametric Vector Form (Writing Infinite Solutions)',
      explanation:
        'Suppose a system has infinitely many solutions because one variable (say $x_2$) is **free**—meaning you can pick any number you want for $x_2$, and the other variables adjust to match.\n\n**Parametric vector form** just separates the fixed starting numbers from the parts multiplied by the free variable: $\\mathbf{x} = \\mathbf{p} + x_2\\mathbf{v}$. One super easy trap to avoid: **remember to write a row for the free variable itself** (`x_2 = 0 + 1·x_2`)!',
      workedExample: {
        problem: 'If $x_1 = 4 - x_2$, $x_2$ is free, and $x_3 = -1 + 3x_2$, write the solution vector $\\mathbf{x}$.',
        solution:
          'Write every variable as `(constant) + (coefficient)·x_2`:\n- $x_1 = 4 + (-1)x_2$\n- $x_2 = 0 + (1)x_2$\n- $x_3 = -1 + (3)x_2$\nNow split the fixed constants into the first column and the $x_2$ coefficients into the second:\n$$\\begin{bmatrix}x_1\\\\ x_2\\\\ x_3\\end{bmatrix} = \\begin{bmatrix}4\\\\ 0\\\\ -1\\end{bmatrix} + x_2\\begin{bmatrix}-1\\\\ 1\\\\ 3\\end{bmatrix}$$',
      },
    },
    {
      title: '3. Linear Independence (The "Is Anyone a Copycat?" Test)',
      explanation:
        'Imagine each vector gives you a new direction you can move. A group of vectors is **linearly dependent** if at least one vector is redundant—you could build it just by scaling and adding the others. It is **linearly independent** if EVERY vector brings a genuinely new direction!\n\nCheck these **3 instant giveaways** before doing any heavy matrix work:\n1. If the **zero vector** $\\mathbf{0}$ is in the set $\\to$ **Dependent** immediately.\n2. If one vector is just a **multiple** of another (like $2\\times$ or $-3\\times$) $\\to$ **Dependent**.\n3. If there are **more vectors than rows/entries** (say, 3 vectors that each only have 2 numbers) $\\to$ **Dependent**!',
      workedExample: {
        problem: 'Are $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}$ and $\\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$ independent or dependent?',
        solution:
          'Check if the second one is just a stretched/flipped version of the first! Try multiplying the first vector by $-3$:\n$$-3 \\times \\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$$\nExact match! Since one is a copycat multiple of the other, they are **linearly dependent**.',
      },
      whyItWorks:
        'If none of the 3 quick shortcuts apply, pack the vectors side-by-side as columns of a matrix and row-reduce: they are independent if and only if **every single column ends up with a pivot** (no free variables!).',
    },
  ],

  s09: [
    {
      title: '1. Flipping Matrices (Transpose) & Multiplying Them ($AB$)',
      explanation:
        '- **Transpose ($A^T$):** Simply flip the matrix over its diagonal—Row 1 becomes Column 1, Row 2 becomes Column 2.\n- **Multiplying $A \\cdot B$:** To get the entry in Row $i$, Column $j$ of the answer, trace your left finger across **Row $i$ of $A$** and your right finger down **Column $j$ of $B$**, multiplying each pair and adding them up!\n\nRemember: inner sizes must match (`(m × n)` times `(n × p)` works and gives `(m × p)`), and **order matters**—$AB$ is usually NOT the same as $BA$!',
      workedExample: {
        problem: 'Let $A = \\begin{bmatrix}1 & 2\\\\ 3 & 0\\end{bmatrix}$ and $B = \\begin{bmatrix}2 & 1\\\\ 4 & 5\\end{bmatrix}$. Find $B^T$ and the top-left entry of $AB$.',
        solution:
          '- For **$B^T$**, turn Row 1 (`2, 1`) into Column 1 and Row 2 (`4, 5`) into Column 2: $\\begin{bmatrix}2 & 4\\\\ 1 & 5\\end{bmatrix}$.\n- For top-left entry **(Row 1, Col 1) of $AB$**, pair Row 1 of $A$ (`1, 2`) with Column 1 of $B$ (`2, 4`), multiply and add:\n  $$1(2) + 2(4) = 2 + 8 = 10$$',
      },
    },
    {
      title: '2. Determinant & 2×2 Inverse (How to "Undo" a Matrix)',
      explanation:
        'You can’t "divide" by a matrix directly—instead, you multiply by its **inverse $A^{-1}$**! But not every matrix can be undone.\n\nFor a $2\\times 2$ matrix $A = \\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$, first find a special number called the **determinant**: $\\det(A) = ad - bc$ (multiply down-right diagonal, subtract down-left diagonal).\n- If $\\det(A) = 0$: the matrix crushes everything flat—**no inverse exists** (**singular**).\n- If $\\det(A) \\neq 0$: **swap $a$ and $d$**, **put minus signs on $b$ and $c$**, and divide every entry by $ad - bc$!',
      workedExample: {
        problem: 'Find the inverse of $A = \\begin{bmatrix}5 & 6\\\\ 2 & 4\\end{bmatrix}$.',
        solution:
          '1. Compute the determinant: $\\det(A) = (5)(4) - (6)(2) = 20 - 12 = 8$. Since $8 \\neq 0$, an inverse DOES exist!\n2. Swap the main diagonal (`5` and `4` switch places) and flip signs on the other two (`6` becomes `-6`, `2` becomes `-2`), then put $\\frac{1}{8}$ in front:\n$$A^{-1} = \\frac{1}{8}\\begin{bmatrix}4 & -6\\\\ -2 & 5\\end{bmatrix}$$',
      },
    },
    {
      title: '3. Reading NumPy Matrix Code on Paper',
      explanation:
        'Because Python isn’t allowed during the exam, you’ll see small NumPy snippets and be asked what they output. Think of a $3\\times 3$ matrix like an apartment grid numbered from **`0`** instead of `1`:\n\n| | **Col 0** | **Col 1** | **Col 2** |\n|---|---|---|---|\n| **Row 0** | `M[0, 0]` | `M[0, 1]` | `M[0, 2]` |\n| **Row 1** | `M[1, 0]` | `M[1, 1]` | `M[1, 2]` |\n| **Row 2** | `M[2, 0]` | `M[2, 1]` | `M[2, 2]` |\n\nOnly three Python rules to remember:\n1. **Counting starts at `0`, NOT `1`!**\n2. A colon `:` means *"give me every entry in this row/column"* (`M[:, 0]` = all rows, Column `0`).\n3. `M.T` flips row and column (`M.T[r, c] = M[c, r]`), and `@` is matrix multiplication.',
      workedExample: {
        problem: 'If `M = np.array([[2, 7, 1], [5, 3, 8]])`, what are `M[1, 0]` and `M.T[2, 1]`?',
        solution:
          '- `M[1, 0]` asks for row index `1` (the second row: `[5, 3, 8]`) and column index `0` (first item): **`5`**.\n- `M.T[2, 1]` asks for row `2`, col `1` of the flipped matrix—which is just col `2`, row `1` of the original matrix (`M[1, 2]`): **`8`**!',
      },
    },
  ],

  s10: [
    {
      title: '1. What Is a Derivative? (Instant Slope / Speedometer)',
      explanation:
        'On a straight line like $y = 3x + 1$, the slope is always `3` no matter where you stand. But on a curve like $y = x^2$, the hill gets steeper and steeper as you walk right!\n\nThe **derivative $f\'(x)$** is simply a formula that tells you the **exact slope (steepness)** of the curve at any single point $x$—just like a car’s speedometer tells you how fast your position is changing *right at this instant*.',
      visual: 'wt-derivative-tangent',
      workedExample: {
        problem: 'If a car’s distance after $t$ seconds is $s(t) = 5t^2 + 2t$, what is its speed $s\'(t)$ at $t = 3$ seconds?',
        solution:
          'Using the Power Rule (coming up next!), the derivative formula for speed is $s\'(t) = 10t + 2$. Plug in $t = 3$:\n$$s\'(3) = 10(3) + 2 = 32$$',
      },
    },
    {
      title: '2. The Power Rule (Your #1 Derivative Shortcut)',
      explanation:
        'To take the derivative of $x$ raised to ANY power $n$, do a super fast 2-step move:\n1. **Bring the exponent $n$ down to the front** (and multiply).\n2. **Subtract $1$ from the exponent**: $\\frac{d}{dx}(x^n) = n\\cdot x^{n-1}$.\n\nTwo bonus facts that save lots of time:\n- Any plain number sitting alone (like `+ 7`) is a flat line with slope **`0`**—it disappears!\n- Fractions like $\\frac{1}{x^2}$ work too if you first rewrite them with a negative exponent ($x^{-2}$)!',
      workedExample: {
        problem: 'Take the derivative of $f(x) = x^4 - 3x^{-2} + 5$.',
        solution:
          'Do each term one by one:\n- $x^4$: bring `4` down, subtract `1` from power $\\to$ $4x^3$.\n- $-3x^{-2}$: bring `-2` down and multiply (`-3 · -2 = +6`), subtract `1` from `-2` (`-2 - 1 = -3`) $\\to$ $+6x^{-3}$.\n- $+5$: plain constant $\\to$ `0`.\nPut them together: **$f\'(x) = 4x^3 + 6x^{-3}$**!',
      },
    },
    {
      title: '3. Product & Quotient Rules (When Terms Multiply or Divide)',
      explanation:
        'Be careful: if two functions of $x$ are **multiplied** or **divided**, you CANNOT just take the derivative of each piece separately!\n- **Product Rule:** $(f\\cdot g)\' = f\'g + fg\'$ (*"derivative of first times second, PLUS first times derivative of second"*).\n- **Quotient Rule:** $\\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}$ (*"top’s derivative times bottom, MINUS top times bottom’s derivative, all over bottom squared"*).',
      workedExample: {
        problem: 'Differentiate $f(x) = \\frac{x^3}{2x - 1}$.',
        solution:
          'Label the pieces first so we don’t mix them up:\n- Top $= x^3$, so top’s derivative $= 3x^2$.\n- Bottom $= 2x - 1$, so bottom’s derivative $= 2$.\nPlug into `(top\' · bottom - top · bottom\') / bottom²`:\n$$f\'(x) = \\frac{3x^2(2x - 1) - x^3(2)}{(2x - 1)^2} = \\frac{6x^3 - 3x^2 - 2x^3}{(2x - 1)^2} = \\frac{4x^3 - 3x^2}{(2x - 1)^2}$$',
      },
    },
    {
      title: '4. Chain Rule, $e^x$, and $\\ln x$ (Peeling an Onion)',
      explanation:
        'What when one function is tucked **inside** another, like $e^{2x}$ or $\\ln(x^2 + 1)$? Think of peeling an onion from the outside in (**Chain Rule**): take the derivative of the **outside** (keeping the inside untouched), then multiply by the derivative of the **inside**.\n\n| Function | Derivative | Quick Mental Shortcut |\n|---|---|---|\n| Constant $c$ | $0$ | Flat line has slope 0 |\n| $x^n$ | $n\\,x^{n-1}$ | Bring power down, subtract 1 |\n| $e^{\\text{inside}}$ | $e^{\\text{inside}}\\cdot (\\text{inside})\'$ | Copy $e^{\\text{inside}}$ times derivative of exponent |\n| $\\ln(\\text{inside})$ | $\\dfrac{(\\text{inside})\'}{\\text{inside}}$ | Derivative of inside OVER original inside |',
      workedExample: {
        problem: 'Find the derivatives of $f(x) = e^{2x}$ and $g(x) = \\ln(x^2 + 1)$.',
        solution:
          '- For $e^{2x}$: outside stays $e^{2x}$, times derivative of the inside `(2x)\' = 2` $\\implies$ **$2e^{2x}$**.\n- For $\\ln(x^2 + 1)$: put the inside `(x² + 1)` on the bottom, and its derivative `(2x)` on top $\\implies$ **$\\frac{2x}{x^2 + 1}$**.',
      },
    },
  ],

  s11: [
    {
      title: '1. Partial Derivatives (Freeze Every Other Letter!)',
      explanation:
        'Imagine standing on a 3D hillside $f(x, y)$, where $x$ goes East and $y$ goes North. You can ask two separate slope questions: *"How steep is it if I walk purely East?"* ($\\frac{\\partial f}{\\partial x}$) and *"How steep is it if I walk purely North?"* ($\\frac{\\partial f}{\\partial y}$).\n\nHere is the whole secret to **partial derivatives**:\n- When finding $\\frac{\\partial f}{\\partial x}$, **pretend $y$ is just a frozen plain number** (like `5`) and take the normal derivative with respect to $x$! Any term made ONLY of $y$ acts like a constant, so its derivative disappears (`0`).\n- When finding $\\frac{\\partial f}{\\partial y}$, **freeze $x$** and differentiate with respect to $y$!',
      workedExample: {
        problem: 'Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = 3x^2 + 4xy - y^2$.',
        solution:
          '- **Freeze $y$ (derivative with respect to $x$):**\n  - $3x^2 \\to 6x$\n  - $4xy$: since $4y$ is frozen like a coefficient in front of $x$, its derivative is just $4y$\n  - $-y^2$: pure $y$ (no $x$ at all), so like any constant it becomes $0$!\n  Result: $f_x = 6x + 4y$.\n\n- **Freeze $x$ (derivative with respect to $y$):**\n  - $3x^2 \\to 0$ (no $y$!)\n  - $4xy \\to 4x$ (since $4x$ is the frozen coefficient of $y$)\n  - $-y^2 \\to -2y$\n  Result: $f_y = 4x - 2y$.',
      },
    },
    {
      title: '2. The Gradient Vector $\\nabla f$ (Your Uphill Compass)',
      explanation:
        'Now just put both slopes side-by-side in parentheses: $\\nabla f(x, y) = \\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$.\n\nThat little upside-down triangle $\\nabla f$ is called the **gradient**. Think of it like a compass standing on that 3D hill: whichever direction $+\\nabla f$ points is the **steepest uphill path**—so flipping the sign to **$-\\nabla L$** points steeply **downhill**!',
      visual: 'wt-gradient-hill',
      workedExample: {
        problem: 'Using $f(x, y) = 3x^2 + 4xy - y^2$ from above, find the gradient at $(1, 2)$.',
        solution:
          'We already found $f_x = 6x + 4y$ and $f_y = 4x - 2y$. Just plug in $x = 1$ and $y = 2$:\n- $f_x(1, 2) = 6(1) + 4(2) = 6 + 8 = 14$\n- $f_y(1, 2) = 4(1) - 2(2) = 4 - 4 = 0$\nSo $\\nabla f(1, 2) = (14, 0)$. That means at $(1, 2)$, climbing purely East (`+x`) is the steepest way up!',
      },
    },
    {
      title: '3. Gradient Descent (Walking Downhill to Reduce Error)',
      explanation:
        'In machine learning, we measure how bad a model’s guesses are with a **loss function $L$**, and we want to hike all the way **down to the bottom of the valley** (minimum error!).\n\nSince $+\\nabla L$ points steeply **uphill**, flipping the sign to **$-\\nabla L$** points steeply **downhill**! So we update our position by taking one small downhill step of size $\\eta$ (the **step size / learning rate**):\n$$\\text{new position} = \\text{old position} - \\eta \\cdot \\nabla L$$',
      workedExample: {
        problem: 'If you start at $(2, 1)$, the gradient is $\\nabla L(2, 1) = (4, 4)$, and step size $\\eta = 0.1$, where do you land next?',
        solution:
          'Multiply the gradient by the step size $0.1$: $0.1 \\times (4, 4) = (0.4, 0.4)$.\nNow subtract that from your starting spot:\n$$(2 - 0.4,\\; 1 - 0.4) = (1.6,\\; 0.6)$$',
      },
    },
  ],

  s12: [
    {
      title: '1. How All 11 Subjects Connect Together',
      explanation:
        'Step back for a second and see the big picture—none of these topics live on separate islands:\n- **Functions & Logs (01)** + **Binary & Hex (02)** give you the basic language of formulas and computer numbers.\n- **Sets (03)** $\\to$ **Counting & Probability (04)** $\\to$ **Conditional Probability & Bayes (05)** $\\to$ **Statistics (06)** teach you how to group data, measure odds, and summarize numbers.\n- **Linear Systems (07)** $\\to$ **Vectors (08)** $\\to$ **Matrices & Determinants (09)** let computers handle dozens of variables all at once.\n- **Derivatives (10)** $\\to$ **Partial Derivatives & Gradients (11)** show how functions change and how algorithms find the best solution!',
    },
    {
      title: '2. Exam-Day Formatting Checklist',
      explanation:
        'On the 4-hour exam, Python isn’t available—you have your calculator (`calculator-1.com/scientific/`) and your notes. Keep these 4 simple habits in mind so you never lose points on a problem you actually solved right:\n1. Look carefully *outside* the answer box for a pre-printed `-` or `±` sign.\n2. Always simplify fractions all the way down.\n3. Use a dot `.` for decimals (`0.23`), not a comma.\n4. Put your written steps into one single PDF in numerical question order during the 30-minute upload window.',
    },
  ],
};
