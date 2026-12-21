import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_2: Record<string, WalkthroughStep[]> = {
  s07: [
    {
      title: '1. Writing Equations as a Clean Number Grid (Augmented Matrix)',
      explanation:
        'Writing $x_1, x_2, x_3$ and $+$ signs over and over in a system of equations gets messy fast. An **augmented matrix** drops the letters and keeps ONLY the numbers lined up in columns!\n\nOne super important detail: each column belongs to one variable ($x_1$, then $x_2$, then $x_3$, then the right-hand side after the bar). If a variable is missing from an equation, don’t skip its spot—put a **`0`** there!',
      workedExample: {
        problem: 'Pack $x_1 + 2x_3 = 4$ and $2x_2 - 5x_3 = 2$ into an augmented matrix.',
        solution:
          'Notice Row 1 is missing $x_2$ (put `0` in column 2), and Row 2 is missing $x_1$ (put `0` in column 1):\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 2 & -5 & 2 \\end{array}\\right]$$\nThat vertical bar just stands in for the `=` sign!',
      },
    },
    {
      title: '2. The Staircase Goal: Echelon Form vs. Reduced Echelon Form (RREF)',
      explanation:
        'To solve a matrix easily, we clean out the bottom-left corner into a staircase of zeros:\n- **Echelon Form (EF):**\n  1. Any all-zero rows sit at the very bottom.\n  2. In each row, the first nonzero number (its **pivot**) sits strictly to the **right** of the row above it—making a staircase!\n  3. Everything **below** each pivot is `0`.\n- **Reduced Row Echelon Form (RREF):** Passes EF, **PLUS** every pivot is **`1`** AND everything **above** each pivot is ALSO **`0`**!\n\nWatch out: if an all-zero row sits *above* a nonzero row, or a pivot sits straight underneath (or to the left of) a pivot above it, it is **Neither**!',
      workedExample: {
        problem:
          'Which of these is Echelon Form only, and which is Reduced Row Echelon Form?\n$A = \\begin{bmatrix}1 & 3 & -2\\\\ 0 & 1 & 5\\\\ 0 & 0 & 0\\end{bmatrix}$ vs $B = \\begin{bmatrix}1 & 0 & 5\\\\ 0 & 1 & -2\\\\ 0 & 0 & 0\\end{bmatrix}$',
        solution:
          '- In **$A$**: look at column 2—the pivot `1` has a `3` sitting above it! So $A$ is **Echelon Form**, not reduced.\n- In **$B$**: the pivots in columns 1 and 2 are both `1`, and every number above AND below them is `0`. Column 3 has no pivot at all, so the `5` and `-2` there are totally fine! $B$ is **Reduced Row Echelon Form**.',
      },
    },
    {
      title: '3. Solving a System by Row Reduction',
      explanation:
        'Think of equations on a balance scale—you can **swap two rows**, **multiply a row by a nonzero number**, or **add/subtract a multiple of one row from another** without changing the solution.\n\nWork top-to-bottom to create zeros **below** each pivot, then bottom-to-top to clear zeros **above** each pivot.',
      workedExample: {
        problem: 'Solve $\\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 2 & 5 & 12 \\end{array}\\right]$ using row moves.',
        solution:
          '1. Knock out the `2` in the bottom-left by subtracting $2\\times$ Row 1 from Row 2:\n   Row 2 becomes $[2 - 2(1),\\; 5 - 2(2) \\mid 12 - 2(5)] = [0,\\; 1 \\mid 2]$.\n   Already that tells us $1x_2 = 2$, so $x_2 = 2$!\n2. Now knock out the `2` above that pivot by subtracting $2\\times$ Row 2 from Row 1:\n   Row 1 becomes $[1 - 0,\\; 2 - 2(1) \\mid 5 - 2(2)] = [1,\\; 0 \\mid 1]$.\n   Read straight across: **$x_1 = 1$** and **$x_2 = 2$**!',
      },
    },
    {
      title: '4. Classifying Augmented Matrices (Unique vs. Infinite vs. Inconsistent)',
      explanation:
        'Once an augmented matrix $[A \\mid \\mathbf{b}]$ is in staircase form, you can classify its solutions in **3 seconds** by scanning left vs. right of the bar:\n1. **Check for an impossible row first:** Do you see `[0  0  0 | 6]` (all zeros on the left, **nonzero** on the right)? That literally translates to $0 = 6$, which is impossible! $\\implies$ **Inconsistent (No Solution)**.\n2. **Ignore any `[0  0  0 | 0]` rows:** Zero on both sides just says $0 = 0$ (always true, completely harmless!).\n3. **Count pivots in the variable columns (left of the bar):**\n   - **Every variable column has a pivot** (0 free variables) $\\implies$ **Unique Solution** (1 exact answer).\n   - **At least one variable column has NO pivot** (at least 1 free variable) $\\implies$ **Infinitely Many Solutions**!',
      workedExample: {
        problem:
          'Classify each augmented matrix as Unique, Infinite, or Inconsistent:\n$M_1 = \\left[\\begin{array}{ccc|c} 1 & 0 & -2 & 3\\\\ 0 & 1 & 4 & -1\\\\ 0 & 0 & 1 & 5\\end{array}\\right], \\quad M_2 = \\left[\\begin{array}{ccc|c} 1 & 0 & 3 & 2\\\\ 0 & 1 & 5 & 7\\\\ 0 & 0 & 0 & 6\\end{array}\\right], \\quad M_3 = \\left[\\begin{array}{ccc|c} 1 & 2 & -1 & 4\\\\ 0 & 1 & 3 & -2\\\\ 0 & 0 & 0 & 0\\end{array}\\right]$',
        solution:
          '- **$M_1$:** No impossible row, and columns $1, 2, 3$ ALL have pivots (`1, 1, 1`) $\\implies$ **Unique Solution**!\n- **$M_2$:** Bottom row is `[0 0 0 | 6]`, saying $0 = 6$ $\\implies$ **Inconsistent (No Solution)**!\n- **$M_3$:** Bottom row `[0 0 0 | 0]` says $0 = 0$ (consistent!), and columns $1, 2$ have pivots while column $3$ ($x_3$) has NO pivot (free variable!) $\\implies$ **Infinitely Many Solutions**!',
      },
      whyItWorks:
        'A pivot in the right-hand column (`[0 0 0 | 6]`) means inconsistency; a missing pivot in a variable column (with no impossible row) means a free variable, giving infinitely many solutions.',
    },
  ],

  s08: [
    {
      title: '1. What Is a Vector? (And Stretching + Adding Them)',
      explanation:
        'A **vector** is just an ordered list of numbers stacked vertically, like $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}$. Think of it like GPS directions: *"go 2 steps East, 1 step South, and 4 steps Up."*\n\n- Multiply a vector by a plain number (a **scalar**) $\\to$ multiply every single entry inside.\n- Add two vectors of the same height $\\to$ add matching rows straight across.\n- Mixing stretched vectors together (like $3\\mathbf{v}_1 - 2\\mathbf{v}_2$) is called a **linear combination**.',
      workedExample: {
        problem: 'Calculate $2\\begin{bmatrix}1\\\\ 3\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix}$.',
        solution:
          'First stretch the left vector by multiplying every entry by $2$, then add row by row:\n$$\\begin{bmatrix}2(1)\\\\ 2(3)\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}2\\\\ 6\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}2 - 1\\\\ 6 + 4\\end{bmatrix} = \\begin{bmatrix}1\\\\ 10\\end{bmatrix}$$',
      },
    },
    {
      title: '2. Parametric Vector Form (Writing Infinite Solutions)',
      explanation:
        'Suppose a system has infinitely many solutions because one variable (say $x_2$) is **free**—meaning you can pick any number you want for $x_2$, and the other variables adjust to match.\n\n**Parametric vector form** separates the fixed starting numbers from the parts multiplied by the free variable: $\\mathbf{x} = \\mathbf{p} + x_2\\mathbf{v}$. One super easy trap to avoid: **remember to write a row for the free variable itself** (`x_2 = 0 + 1·x_2`)!',
      workedExample: {
        problem: 'If $x_1 = 4 - x_2$, $x_2$ is free, and $x_3 = -1 + 3x_2$, write the solution vector $\\mathbf{x}$.',
        solution:
          'Write every variable as `(constant) + (coefficient)·x_2`:\n- $x_1 = 4 + (-1)x_2$\n- $x_2 = 0 + (1)x_2$\n- $x_3 = -1 + (3)x_2$\nSplit the fixed constants into the first column and the $x_2$ coefficients into the second:\n$$\\begin{bmatrix}x_1\\\\ x_2\\\\ x_3\\end{bmatrix} = \\begin{bmatrix}4\\\\ 0\\\\ -1\\end{bmatrix} + x_2\\begin{bmatrix}-1\\\\ 1\\\\ 3\\end{bmatrix}$$',
      },
    },
    {
      title: '3. Linear Independence (The "Is Anyone a Copycat?" Test)',
      explanation:
        'A group of vectors is **linearly dependent** if at least one vector is redundant—you could build it just by scaling and adding the others. It is **linearly independent** if EVERY vector brings a genuinely new direction!\n\nCheck these **3 instant giveaways** before doing any heavy matrix work:\n1. If the **zero vector** $\\mathbf{0}$ is in the set $\\to$ **Dependent** immediately.\n2. If one vector is just a **scalar multiple** of another (like $2\\times$ or $-3\\times$) $\\to$ **Dependent**.\n3. If there are **more vectors than rows/entries** (say, 3 vectors of height 2) $\\to$ **Dependent**!',
      workedExample: {
        problem: 'Are $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}$ and $\\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$ independent or dependent?',
        solution:
          'Check if the second one is a stretched/flipped version of the first! Multiply the first vector by $-3$:\n$$-3 \\times \\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$$\nExact match! Since one is a copycat multiple of the other, they are **linearly dependent**.',
      },
      whyItWorks:
        'If none of the 3 quick shortcuts apply, pack the vectors side-by-side as columns of a matrix and row-reduce (or check $\\det \\neq 0$ for square sets): they are independent if and only if **every column has a pivot**!',
    },
    {
      title: '4. Spanning ℝ³ & True/False Vector Traps',
      explanation:
        '**What does "span $\\mathbb{R}^3$" mean?** It means you can reach **every single 3D point** by mixing your vectors together! How do you check whether 3 vectors span $\\mathbb{R}^3$?\n- Pack the 3 vectors as columns of a $3\\times 3$ matrix $M$.\n- They span $\\mathbb{R}^3$ $\\iff$ $M$ has 3 pivots $\\iff$ **$\\det(M) \\neq 0$**!\n\nAlso watch out for these classic **True/False traps** on the exam:\n- **Zero vector trap:** *"A set containing $\\mathbf{0}$ can be linearly independent"* $\\to$ **FALSE!** (Always dependent, because $1\\cdot\\mathbf{0} + 0\\cdot\\mathbf{v} = \\mathbf{0}$.)\n- **Parallel vectors trap:** *"Two parallel nonzero vectors in $\\mathbb{R}^3$ span a plane"* $\\to$ **FALSE!** Parallel vectors point along the SAME line, so all their combinations stay trapped on a **1D line**, never a 2D plane!\n- **Dimension trap:** Multiplying a $(3\\times 2)$ matrix by a $(2\\times 5)$ matrix gives a $(3\\times 5)$ matrix (outer numbers!), NOT $(5\\times 3)$.\n- **All-zero row trap:** *"An all-zero row in the coefficient matrix guarantees inconsistency"* $\\to$ **FALSE!** If the right-hand side is ALSO $0$ (`[0 0 0 | 0]`), it’s consistent (often infinite solutions)!',
      workedExample: {
        problem:
          'For which values of $k$ do the vectors $\\mathbf{u} = \\begin{bmatrix}1\\\\ 3\\\\ 0\\end{bmatrix}$, $\\mathbf{v} = \\begin{bmatrix}0\\\\ -6\\\\ -2\\end{bmatrix}$, and $\\mathbf{w} = \\begin{bmatrix}-2\\\\ 3\\\\ k - 2\\end{bmatrix}$ span $\\mathbb{R}^3$?',
        solution:
          'Put $\\mathbf{u}, \\mathbf{v}, \\mathbf{w}$ as columns of a $3\\times 3$ matrix $M$ and require $\\det(M) \\neq 0$:\n$$M = \\begin{bmatrix}1 & 0 & -2 \\\\ 3 & -6 & 3 \\\\ 0 & -2 & k - 2\\end{bmatrix}$$\nExpand along Row 1 (notice the `0` saves a whole term!):\n$$\\det(M) = 1\\big((-6)(k - 2) - (3)(-2)\\big) - 0 + (-2)\\big((3)(-2) - (-6)(0)\\big)$$\n$$= (-6k + 12 + 6) + (-2)(-6) = -6k + 18 + 12 = 30 - 6k$$\nFor $M$ to span $\\mathbb{R}^3$, we need $\\det(M) \\neq 0 \\implies 30 - 6k \\neq 0 \\implies \\mathbf{k \\neq 5}$!',
      },
    },
  ],

  s09: [
    {
      title: '1. Flipping Matrices (Transpose) & Multiplying Them (AB)',
      explanation:
        '- **Transpose ($A^T$):** Flip the matrix over its diagonal—Row 1 becomes Column 1, Row 2 becomes Column 2.\n- **Multiplying $A \\cdot B$:** To get the entry in Row $i$, Column $j$ of the answer, trace your left finger across **Row $i$ of $A$** and your right finger down **Column $j$ of $B$**, multiplying each pair and adding them up!\n\nRemember: inner sizes must match (`(m × n)` times `(n × p)` gives `(m × p)`), and **order matters**—$AB$ is usually NOT equal to $BA$!',
      workedExample: {
        problem: 'Let $A = \\begin{bmatrix}1 & 2\\\\ 3 & 0\\end{bmatrix}$ and $B = \\begin{bmatrix}2 & 1\\\\ 4 & 5\\end{bmatrix}$. Find $B^T$ and the top-left entry of $AB$.',
        solution:
          '- For **$B^T$**, turn Row 1 (`2, 1`) into Column 1 and Row 2 (`4, 5`) into Column 2: $\\begin{bmatrix}2 & 4\\\\ 1 & 5\\end{bmatrix}$.\n- For **(Row 1, Col 1) of $AB$**, pair Row 1 of $A$ (`1, 2`) with Column 1 of $B$ (`2, 4`):\n  $$1(2) + 2(4) = 2 + 8 = 10$$',
      },
    },
    {
      title: '2. 2×2 & 3×3 Determinants, Singular Parameter a & Determinant Product Law',
      explanation:
        'A **determinant** $\\det(A)$ is a single test number telling you whether a square matrix can be undone:\n- **$2\\times 2$ determinant:** $\\det\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = ad - bc$. If $ad - bc \\neq 0$, then $A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$.\n- **Singular means $\\det(A) = 0$!** To find a missing parameter $a$ that makes a $3\\times 3$ matrix singular, compute $\\det(B)$ by expanding along a row/column that has a **`0`** (remember signs `+ - +`) and set it equal to `0`!\n- **Determinant Product Law (Massive Time-Saver!):** $\\det(AB) = \\det(A)\\cdot \\det(B)$! So if an exam gives $AX = BC$ and asks for $\\det(X)$, NEVER invert $A$ or solve for $X$—just write:\n$$\\det(A)\\cdot \\det(X) = \\det(B)\\cdot \\det(C) \\implies \\det(X) = \\frac{\\det(B)\\cdot \\det(C)}{\\det(A)}$$',
      workedExample: {
        problem:
          '(a) Find $a$ so $B = \\begin{bmatrix}1 & 2 & 1\\\\ 2 & 1 & a\\\\ 0 & 4 & a+1\\end{bmatrix}$ is singular.\n(b) If $AX = BC$ with $A = \\begin{bmatrix}2 & 0\\\\ 1 & 3\\end{bmatrix}$, $B = \\begin{bmatrix}4 & 1\\\\ 0 & 2\\end{bmatrix}$, $C = \\begin{bmatrix}3 & 0\\\\ 2 & 1\\end{bmatrix}$, find $\\det(X)$.',
        solution:
          '- **(a) Expand along Column 1** (has a `0` at the bottom, signs `+ - +`):\n  $$\\det(B) = 1\\big(1(a+1) - 4a\\big) - 2\\big(2(a+1) - 4(1)\\big) + 0$$\n  $$= (1 - 3a) - 2(2a - 2) = 1 - 3a - 4a + 4 = 5 - 7a$$\n  Set $\\det(B) = 0 \\implies 5 - 7a = 0 \\implies \\mathbf{a = \\frac{5}{7}}$.\n- **(b) Use $\\det(X) = \\frac{\\det(B)\\det(C)}{\\det(A)}$:**\n  - $\\det(A) = 2(3) - 0(1) = 6$\n  - $\\det(B) = 4(2) - 1(0) = 8$\n  - $\\det(C) = 3(1) - 0(2) = 3$\n  $$\\det(X) = \\frac{8 \\times 3}{6} = \\frac{24}{6} = \\mathbf{4}$$',
      },
    },
    {
      title: '3. The Invertible Matrix Theorem (The 6 All-or-Nothing Equivalences)',
      explanation:
        'For any **square $n\\times n$ matrix $A$**, the 6 statements below belong to an **all-or-nothing club**: either EVERY single one is True, or EVERY single one is False!\n1. $A$ is **invertible** ($A^{-1}$ exists, $\\det(A) \\neq 0$).\n2. $A$ is row-equivalent to the identity matrix $I_n$ ($n$ pivots).\n3. $A\\mathbf{x} = \\mathbf{0}$ has **only the trivial solution** $\\mathbf{x} = \\mathbf{0}$.\n4. The columns (and rows!) of $A$ are **linearly independent**.\n5. The columns of $A$ **span $\\mathbb{R}^n$** (every row has a pivot $\\implies A\\mathbf{x}=\\mathbf{b}$ has a solution for every $\\mathbf{b}$).\n6. $A\\mathbf{x} = \\mathbf{b}$ has **1 unique solution** for every $\\mathbf{b} \\in \\mathbb{R}^n$.',
      workedExample: {
        problem:
          'True or False for $n\\times n$ matrices:\n(1) If $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, then the rows of $A$ are linearly dependent.\n(2) If $A$ has a pivot in every row, then $A\\mathbf{x} = \\mathbf{b}$ is consistent for every $\\mathbf{b}$.',
        solution:
          '- **(1) FALSE!** "Only trivial solution" puts $A$ inside the Invertible Club—so its columns AND rows are linearly **independent**, not dependent!\n- **(2) TRUE!** For a square $n\\times n$ matrix, a pivot in every row means no impossible `[0..0 | b]` row can ever appear, so $A\\mathbf{x} = \\mathbf{b}$ is always consistent!',
      },
    },
    {
      title: '4. SymPy 1-Indexed (c_ij) vs. NumPy 0-Indexed (M[i, j])',
      explanation:
        'Watch carefully WHICH indexing convention an exam question uses!\n\n| System | Top-Left Entry | Meaning of Index `(2, 1)` |\n|---|---|---|\n| **Math & SymPy (`"Indexing from 1"`, $c_{ij}$)** | $c_{11}$ | $c_{21}$ = **Row 2, Col 1** |\n| **NumPy (`M[i, j]`, `M.T`, `@`)** | `M[0, 0]` | `M[2, 1]` = **Row 3, Col 2** |\n\nAlso remember in NumPy: `:` means *"every row/col"* (`M[:, 0]` = Column `0`), `M.T` flips rows and cols (`M.T[r, c] = M[c, r]`), and `@` is matrix multiplication.',
      workedExample: {
        problem:
          '(a) SymPy: `A = Matrix([[1,7,0],[2,0,1],[1,1,1]])`, `B = Matrix([[2,3],[0,1],[2,-1]])`, `C = A*B`. Indexing from 1, find $c_{21}$.\n(b) NumPy: `M = np.array([[2, 7, 1], [5, 3, 8]])`. Find `M[1, 0]` and `M.T[2, 1]`.',
        solution:
          '- **(a) Indexing from 1 ($c_{21}$):** Row **2** of `A` is `[2, 0, 1]`, Col **1** of `B` is `[2, 0, 2]`:\n  $$c_{21} = 2(2) + 0(0) + 1(2) = 4 + 0 + 2 = \\mathbf{6}$$\n- **(b) NumPy 0-indexing:** `M[1, 0]` is Row index `1` (2nd row `[5, 3, 8]`), Col index `0` (1st item) $= \\mathbf{5}$. `M.T[2, 1] = M[1, 2]` $= \\mathbf{8}$.',
      },
    },
  ],

  s10: [
    {
      title: '1. What Is a Derivative? (Instant Slope / Speedometer)',
      explanation:
        'On a straight line like $y = 3x + 1$, the slope is always `3`. On a curve like $y = x^2$, the hill gets steeper as you walk right!\n\nThe **derivative $f\'(x)$** gives you the **exact slope (steepness)** of the curve at any single point $x$—just like a car’s speedometer tells you how fast your position is changing *right at this instant*.',
      visual: 'wt-derivative-tangent',
      workedExample: {
        problem: 'If a car’s distance after $t$ seconds is $s(t) = 5t^2 + 2t$, what is its speed $s\'(t)$ at $t = 3$ seconds?',
        solution:
          'Using the Power Rule (coming up next!), the derivative formula is $s\'(t) = 10t + 2$. Plug in $t = 3$:\n$$s\'(3) = 10(3) + 2 = 32$$',
      },
    },
    {
      title: '2. Power Rule + Rewriting c/x and (x³ + c)/x Before Differentiating',
      explanation:
        'To differentiate $x^n$, **bring the exponent down and subtract 1**: $\\frac{d}{dx}(x^n) = n\\,x^{n-1}$. Plain constants have derivative `0`.\n\n**HUGE EXAM SHORTCUT:** Before reaching for the Quotient Rule on simple fractions with $x$ alone on the bottom, **rewrite them as powers first**:\n- **Single fraction $\\frac{c}{x}$:** rewrite $\\frac{4}{x} = 4x^{-1}$ $\\implies$ Power Rule gives $-4x^{-2} = -\\frac{4}{x^2}$!\n- **Sum over $x$, like $\\frac{x^3 + c}{x}$:** split the fraction **term-by-term** first! $\\frac{x^3}{x} + \\frac{4}{x} = x^2 + 4x^{-1}$ $\\implies$ differentiate cleanly as $2x - 4x^{-2}$!',
      workedExample: {
        problem:
          '(a) Find $f\'(2)$ for $f(x) = \\frac{4}{x}$.\n(b) Find $g\'(2)$ for $g(x) = \\frac{x^3 + 4}{x}$.',
        solution:
          '- **(a)** Rewrite $f(x) = 4x^{-1}$. Then $f\'(x) = 4(-1)x^{-2} = -\\frac{4}{x^2}$. Plug in $x = 2$: $f\'(2) = -\\frac{4}{4} = \\mathbf{-1}$.\n- **(b)** Split first: $g(x) = \\frac{x^3}{x} + \\frac{4}{x} = x^2 + 4x^{-1}$. Differentiate each piece: $g\'(x) = 2x - \\frac{4}{x^2}$. Plug in $x = 2$: $g\'(2) = 2(2) - \\frac{4}{4} = 4 - 1 = \\mathbf{3}$!',
      },
    },
    {
      title: '3. Product & Quotient Rules (When Terms Multiply or Divide)',
      explanation:
        'If two expressions in $x$ are **multiplied** or **divided** (and can’t easily split like above), use:\n- **Product Rule:** $(f\\cdot g)\' = f\'g + fg\'$ (*"first\' × second + first × second\'"*).\n- **Quotient Rule:** $\\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}$ (*"top\' × bottom − top × bottom\', all over bottom²"*). Remember: if you only need a number like $f\'(2)$, plug in $x = 2$ right away instead of simplifying big algebra!',
      workedExample: {
        problem: 'Differentiate $f(x) = \\frac{x^3}{2x - 1}$ and evaluate at $x = 2$.',
        solution:
          'At $x = 2$: Top $= 2^3 = 8$, Top\' $= 3(2)^2 = 12$; Bottom $= 2(2) - 1 = 3$, Bottom\' $= 2$.\nPlug into `(Top\' · Bot − Top · Bot\') / Bot²`:\n$$f\'(2) = \\frac{(12)(3) - (8)(2)}{3^2} = \\frac{36 - 16}{9} = \\mathbf{\\frac{20}{9}}$$',
      },
    },
    {
      title: '4. Chain Rule: √(ax + b), e^u, and ln(u) (Peeling an Onion)',
      explanation:
        'When one function sits **inside** another—like $\\sqrt{4x + 9}$, $e^{2x}$, or $\\ln(x^2 + 1)$—differentiate the **outside** shell (keeping the inside untouched), then multiply by the derivative of the **inside**:\n\n| Function | Derivative Formula | Quick Mental Shortcut |\n|---|---|---|\n| $\\sqrt{\\text{inside}}$ | $\\dfrac{(\\text{inside})\'}{2\\sqrt{\\text{inside}}}$ | Because $(u^{1/2})\' = \\frac{1}{2}u^{-1/2} u\'$ |\n| $e^{\\text{inside}}$ | $e^{\\text{inside}}\\cdot (\\text{inside})\'$ | Copy $e^{\\text{inside}}$ times derivative of exponent |\n| $\\ln(\\text{inside})$ | $\\dfrac{(\\text{inside})\'}{\\text{inside}}$ | Derivative of inside OVER original inside |',
      workedExample: {
        problem:
          '(a) Find $f\'(4)$ for $f(x) = \\sqrt{4x + 9}$.\n(b) Find $g\'(0)$ for $g(x) = e^{2x}$.',
        solution:
          '- **(a) Square-root Chain Rule:** Rewrite $\\sqrt{4x + 9} = (4x + 9)^{1/2}$ (or use the table shortcut!). Inside derivative is `(4x + 9)\' = 4`:\n  $$f\'(x) = \\frac{4}{2\\sqrt{4x + 9}} = \\frac{2}{\\sqrt{4x + 9}} \\implies f\'(4) = \\frac{2}{\\sqrt{4(4) + 9}} = \\frac{2}{\\sqrt{25}} = \\mathbf{\\frac{2}{5}}$$\n- **(b)** $g\'(x) = e^{2x} \\cdot (2x)\' = 2e^{2x} \\implies g\'(0) = 2e^0 = 2(1) = \\mathbf{2}$.',
      },
    },
  ],

  s11: [
    {
      title: '1. Partial Derivatives (Freeze Every Other Letter!)',
      explanation:
        'Imagine standing on a 3D hillside $f(x, y)$, where $x$ goes East and $y$ goes North. A **partial derivative** freezes one direction and measures the slope in the other:\n- When finding $\\frac{\\partial f}{\\partial x}$, **pretend $y$ is a frozen plain number** (like `5`) and differentiate with respect to $x$! Any chunk with NO $x$ acts like a constant and disappears to `0`.\n- When finding $\\frac{\\partial f}{\\partial y}$, **freeze $x$** and differentiate with respect to $y$!',
      workedExample: {
        problem: 'Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = 2xy^2$ at $(3, 1)$, and for $g(x, y) = 3x^2 + 4xy - y^2$ at $(1, 2)$.',
        solution:
          '- For $f(x, y) = 2xy^2$:\n  - Freeze $y$: $f_x = 2y^2$. At $(3, 1)$: $2(1)^2 = \\mathbf{2}$.\n  - Freeze $x$: $f_y = 4xy$. At $(3, 1)$: $4(3)(1) = \\mathbf{12}$.\n- For $g(x, y) = 3x^2 + 4xy - y^2$:\n  - $g_x = 6x + 4y \\implies g_x(1, 2) = 14$.\n  - $g_y = 4x - 2y \\implies g_y(1, 2) = 0$.',
      },
    },
    {
      title: '2. The Gradient Vector ∇f (Your Uphill Compass)',
      explanation:
        'Pack both partial slopes side-by-side into parentheses: $\\nabla f(x, y) = \\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$.\n\nThat little upside-down triangle $\\nabla f$ is called the **gradient**. Standing at $(x, y)$, $+\\nabla f$ points straight in the direction of **steepest uphill climb**—and flipping the sign to **$-\\nabla f$** points steepest **downhill**!',
      visual: 'wt-gradient-hill',
      workedExample: {
        problem: 'Using $f(x, y) = 2xy^2$ from Step 1, what is $\\nabla f(3, 1)$?',
        solution:
          'We found $f_x(3, 1) = 2$ and $f_y(3, 1) = 12$, so:\n$$\\nabla f(3, 1) = \\mathbf{(2,\\; 12)}$$',
      },
    },
    {
      title: '3. Gradient Descent (Walking Downhill to Reduce Error)',
      explanation:
        'In machine learning, we measure error with a **loss function $L$**, and we want to hike down to the bottom of the valley! Since $+\\nabla L$ points uphill, we **SUBTRACT** a small step $\\eta$ times $\\nabla L$:\n$$\\mathbf{w}_{\\text{new}} = \\mathbf{w}_{\\text{old}} - \\eta \\cdot \\nabla L(\\mathbf{w}_{\\text{old}})$$',
      workedExample: {
        problem: 'If you start at $(2, 1)$, $\\nabla L(2, 1) = (4, 4)$, and learning rate $\\eta = 0.1$, where do you land next?',
        solution:
          'Multiply gradient by step size: $0.1 \\times (4, 4) = (0.4, 0.4)$.\nSubtract from your starting spot:\n$$(2 - 0.4,\\; 1 - 0.4) = \\mathbf{(1.6,\\; 0.6)}$$',
      },
    },
    {
      title: '4. 2-Variable Domain & Range (Square Roots in Denominators)',
      explanation:
        'How do you find the **domain** and **range** of a 2-variable function like $f(x, y) = \\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$?\n1. **Domain (what inputs $(x, y)$ are legal?):** Because the square root is on the **bottom** of a fraction, its inside must be **strictly $> 0$** (cannot be negative, and cannot be $0$ because dividing by $0$ breaks!). So $81 - x^2 - 9y^2 > 0 \\implies x^2 + 9y^2 < 81$ (inside an ellipse).\n2. **Range (what outputs can come out?):** Remember a golden rule of fractions: **when the top is positive ($18$), making the bottom as BIG as possible gives the SMALLEST output**, and making the bottom shrink toward $0^+$ sends the fraction toward **$+\\infty$**!',
      workedExample: {
        problem: 'Find the exact range of $f(x, y) = \\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$.',
        solution:
          '1. Look at $x^2 + 9y^2$. Because squares are NEVER negative ($x^2 \\ge 0$ and $9y^2 \\ge 0$), the smallest value $x^2 + 9y^2$ can ever be is **$0$** (at $(0, 0)$).\n2. That makes the denominator as **big** as possible: $\\sqrt{81 - 0} = \\sqrt{81} = 9$.\n3. Plugging in that maximum denominator gives the **minimum** output value:\n   $$f(0, 0) = \\frac{18}{9} = \\mathbf{2}$$\n4. As $(x, y)$ moves toward the edge where $x^2 + 9y^2 \\to 81$, the denominator shrinks toward $0^+$, so $f(x, y)$ grows without bound toward $+\\infty$.\n5. Since $f$ is continuous on the ellipse, its range is **$[2, \\infty)$**!',
      },
      whyItWorks:
        'Notice the minimum is INCLUDED (`[2`) because $(0, 0)$ is a completely valid input inside the domain ($0 < 81$), whereas $\\infty$ always gets a round parenthesis `)`.',
    },
  ],

  s12: [
    {
      title: '1. How All 11 Subjects Connect Together',
      explanation:
        'Step back and see how everything fits together:\n- **Functions & Logs (01)** + **Binary & Hex (02)** give you the language of formulas and computer numbers.\n- **Sets (03)** $\\to$ **Counting & Probability (04)** $\\to$ **Conditional Probability & Bayes (05)** $\\to$ **Statistics (06)** teach you how to group data, measure odds, and summarize numbers.\n- **Linear Systems (07)** $\\to$ **Vectors (08)** $\\to$ **Matrices & Determinants (09)** let computers solve big systems and test independence/invertibility.\n- **Derivatives (10)** $\\to$ **Partial Derivatives & Gradients (11)** show how functions change and how algorithms walk downhill to minimize error!',
    },
    {
      title: '2. WiseFlow & Python-on-Paper Exam Checklist',
      explanation:
        'On the 4-hour exam, Python isn’t available—you have your calculator (`calculator-1.com/scientific/`) and your notes. Keep these habits in mind so you never lose points on a problem you solved right:\n1. **Pre-printed signs & prefixes:** Look *outside* the answer box for `-`, `±`, `0,`, `0,0`, or a pre-printed denominator like `/ 5`! Never re-type what WiseFlow already printed.\n2. **Indexing check:** **SymPy** (*"Indexing from 1"*, $c_{21}$) starts at **`1`**, while **NumPy** (`M[1, 0]`) starts at **`0`**! And `np.std(x)` uses `ddof=0`, while hand sample std dev uses **$n - 1$** (`ddof=1`).\n3. **Dot notation & fractions:** Always use `.` (`0.26`), reduce fractions all the way down (`5/7`), and keep $\\ge 5$ digits mid-calculation before rounding at the end.\n4. **30-minute PDF upload:** Compile your handwritten work into one PDF in numerical question order for partial credit.',
    },
  ],
};
