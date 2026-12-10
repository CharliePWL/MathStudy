import { WalkthroughStep } from '../types';

export const WALKTHROUGHS_PART_2: Record<string, WalkthroughStep[]> = {
  s07: [
    {
      title: '1. Packing Equations into an Augmented Matrix',
      explanation:
        'Suppose you have equations in $x_1, x_2, x_3$. Instead of writing $x_1, x_2, x_3$ and $+$ signs over and over, put ONLY the coefficients into a grid called an **augmented matrix** $[A \\mid \\mathbf{b}]$. If a variable is missing from a row, put a **`0`** in its column!',
      workedExample: {
        problem: 'Write the augmented matrix for $x_1 + 2x_3 = 4$ and $2x_2 - 5x_3 = 2$.',
        solution:
          'Row 1 has no $x_2$ (so put `0` in col 2). Row 2 has no $x_1$ (so put `0` in col 1):\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 2 & -5 & 2 \\end{array}\\right]$$',
      },
    },
    {
      title: '2. Echelon Form vs Reduced Echelon Form (The Staircase Test)',
      explanation:
        'Our goal is to clean the matrix into a staircase of zeros in the bottom-left:\n- **Echelon Form (EF):** (1) All-zero rows sit at the bottom; (2) each row’s first nonzero entry (**pivot**) steps strictly to the right; (3) everything **below** each pivot is `0`.\n- **Reduced Row Echelon Form (RREF):** Passes EF, **PLUS** every pivot is **`1`** AND everything **above** each pivot is ALSO `0`!',
      workedExample: {
        problem: 'Compare $\\begin{bmatrix}1 & 3 & -2\\\\ 0 & 1 & 5\\\\ 0 & 0 & 0\\end{bmatrix}$ vs $\\begin{bmatrix}1 & 0 & 5\\\\ 0 & 1 & -2\\\\ 0 & 0 & 0\\end{bmatrix}$.',
        solution:
          '- The first matrix is **Echelon Form** only (notice the `3` above the second pivot `1`).\n- The second matrix is **Reduced Echelon Form** (pivots in cols 1 & 2 are `1` with zeros both above and below; col 3 has no pivot so `5` and `-2` are totally allowed!).',
      },
    },
    {
      title: '3. Solving by Row Reduction & Reading Consistency',
      explanation:
        'You have 3 legal moves that never change the answer: swap two rows, multiply a row by a nonzero number, or add/subtract a multiple of one row to another.\nOnce reduced, read the rows:\n- Row like `[0  0  0 | 5]` means $0 = 5$ $\\implies$ **No solution (inconsistent)**!\n- No impossible row, and every variable column has a pivot $\\implies$ **1 unique solution**.\n- No impossible row, and at least one variable column has NO pivot $\\implies$ **Infinitely many solutions** (that column’s variable is **free**).',
      workedExample: {
        problem: 'Row reduce $\\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 2 & 5 & 12 \\end{array}\\right]$.',
        solution:
          '1. Subtract $2\\times$ Row 1 from Row 2 ($r_2 \\to r_2 - 2r_1$): $\\left[\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 0 & 1 & 2 \\end{array}\\right]$ $\\implies x_2 = 2$.\n2. Subtract $2\\times$ Row 2 from Row 1 ($r_1 \\to r_1 - 2r_2$): $\\left[\\begin{array}{cc|c} 1 & 0 & 1 \\\\ 0 & 1 & 2 \\end{array}\\right]$ $\\implies x_1 = 1, x_2 = 2$.',
      },
    },
  ],

  s08: [
    {
      title: '1. Vectors & Linear Combinations',
      explanation:
        'A **vector** is just a vertical column of numbers, like $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}$. You can stretch a vector by multiplying every entry by a number, and add two vectors entry-by-entry.\nCombining stretched vectors like $3\\mathbf{v}_1 - 2\\mathbf{v}_2$ is called a **linear combination**.',
      workedExample: {
        problem: 'Compute $2\\begin{bmatrix}1\\\\ 3\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix}$.',
        solution:
          'Multiply first: $\\begin{bmatrix}2\\\\ 6\\end{bmatrix} + \\begin{bmatrix}-1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}2 - 1\\\\ 6 + 4\\end{bmatrix} = \\begin{bmatrix}1\\\\ 10\\end{bmatrix}$.',
      },
    },
    {
      title: '2. Parametric Vector Form (Describing Infinite Solutions)',
      explanation:
        'When a system has a free variable (say $x_3$), solve for the other variables in terms of $x_3$, then separate the constant numbers from the $x_3$ numbers into two column vectors: $\\mathbf{x} = \\mathbf{p} + x_3\\mathbf{v}$.',
      workedExample: {
        problem: 'If $x_1 = 4 - x_2$ and $x_3 = -1 + 3x_2$ (with $x_2$ free), write $\\mathbf{x}$ in parametric vector form.',
        solution:
          'Write all 3 rows explicitly:\n- $x_1 = 4 + (-1)x_2$\n- $x_2 = 0 + (1)x_2$ *(don’t forget the free variable’s own row!)*\n- $x_3 = -1 + (3)x_2$\nSplit constants vs $x_2$ coefficients:\n$$\\begin{bmatrix}x_1\\\\ x_2\\\\ x_3\\end{bmatrix} = \\begin{bmatrix}4\\\\ 0\\\\ -1\\end{bmatrix} + x_2\\begin{bmatrix}-1\\\\ 1\\\\ 3\\end{bmatrix}$$',
      },
    },
    {
      title: '3. Linearly Independent vs Dependent (The Copycat Test)',
      explanation:
        'Imagine each vector is a direction you can walk. A set is **linearly dependent** if at least one vector is redundant (a "copycat" you could build from the others). It is **linearly independent** if NO vector can be built from the others.\n**3 Instant "Dependent" Shortcuts:**\n1. It contains the **zero vector** $\\mathbf{0}$.\n2. One vector is a **scalar multiple** of another.\n3. There are **more vectors than rows/entries** (e.g., 3 vectors of height 2).',
      workedExample: {
        problem: 'Is $\\left\\{\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix}, \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}\\right\\}$ independent or dependent?',
        solution:
          'Look! $-3 \\times \\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$. Since the second vector is just $-3$ times the first, it’s a copycat $\\implies$ **Linearly Dependent**!',
      },
      whyItWorks:
        'If none of the 3 shortcuts trigger (for example, 3 vectors in $\\mathbb{R}^3$), put them as columns of a matrix and row-reduce: independent iff every column gets a pivot!',
    },
  ],

  s09: [
    {
      title: '1. Transpose ($A^T$) & Matrix Multiplication ($AB$)',
      explanation:
        '- **Transpose ($A^T$):** Flip rows into columns! Row 1 becomes Column 1, Row 2 becomes Column 2.\n- **Multiply $A \\cdot B$:** Walk across **Row $i$ of $A$** and down **Column $j$ of $B$**, multiply matching pairs, and add them up. Remember: `(rows × cols)` inner sizes MUST match! And order matters ($AB \\neq BA$).',
      workedExample: {
        problem: 'Let $A = \\begin{bmatrix}1 & 2\\\\ 3 & 0\\end{bmatrix}$ and $B = \\begin{bmatrix}2 & 1\\\\ 4 & 5\\end{bmatrix}$. Find $B^T$ and entry $(1, 1)$ of $AB$.',
        solution:
          '- $B^T = \\begin{bmatrix}2 & 4\\\\ 1 & 5\\end{bmatrix}$.\n- Entry $(1, 1)$ of $AB$ = Row 1 of $A$ (`[1, 2]`) · Col 1 of $B$ (`[2, 4]`) $= 1(2) + 2(4) = 10$.',
      },
    },
    {
      title: '2. Determinant & $2\\times 2$ Inverse (When Can You "Divide" by a Matrix?)',
      explanation:
        'For a $2\\times 2$ matrix $A = \\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$, its **determinant** is $\\det(A) = ad - bc$.\n- If $\\det(A) = 0$: $A$ is **singular** (it squishes space flat and CANNOT be undone—no inverse exists!).\n- If $\\det(A) \\neq 0$: swap $a$ and $d$, put minus signs on $b$ and $c$, and divide by $ad - bc$!',
      workedExample: {
        problem: 'Find the inverse of $A = \\begin{bmatrix}5 & 6\\\\ 2 & 4\\end{bmatrix}$.',
        solution:
          '1. $\\det(A) = (5)(4) - (6)(2) = 20 - 12 = 8 \\neq 0$ (invertible!).\n2. Swap diagonal (`5, 4`) and negate off-diagonal (`6, 2`):\n   $$A^{-1} = \\frac{1}{8}\\begin{bmatrix}4 & -6\\\\ -2 & 5\\end{bmatrix}$$',
      },
    },
    {
      title: '3. Tracing NumPy Matrix Code by Hand',
      explanation:
        'In the exam, Python isn’t available, so you trace NumPy lines in your head:\n- **Index starts at 0!** `M[0, 0]` is top-left; `M[1, 2]` is Row 2, Col 3 in normal math.\n- `M[:, 0]` means "every row, column 0".\n- `M.T` is transpose; `@` is matrix multiplication.',
      workedExample: {
        problem: 'If `M = np.array([[2, 7, 1], [5, 3, 8]])`, what is `M[1, 0]` and `M.T[2, 1]`?',
        solution:
          '- `M[1, 0]` = Row 1 (`[5, 3, 8]`), Col 0 = `5`.\n- `M.T[2, 1]` = `M[1, 2]` = Row 1, Col 2 = `8`.',
      },
    },
  ],

  s10: [
    {
      title: '1. What Is a Derivative? (The Speedometer on a Curve)',
      explanation:
        'On a straight line $y = 3x + 1$, the slope is always $3$. On a curve like $y = x^2$, the steepness changes everywhere! The **derivative $f\'(x)$** is a formula that tells you the **exact slope** of the curve at any point $x$—how fast $f(x)$ is going up or down right at that instant.',
      workedExample: {
        problem: 'If a car’s position is $s(t) = 5t^2 + 2t$, what is its speed $v(t) = s\'(t)$ at $t = 3$?',
        solution:
          'Using the Power Rule (explained next): $v(t) = 10t + 2$. At $t = 3$, speed $= 10(3) + 2 = 32$.',
      },
    },
    {
      title: '2. The Power Rule (Your Bread-and-Butter Shortcut)',
      explanation:
        'For any term $x^n$: **bring the exponent $n$ down to the front, then subtract $1$ from the exponent**: $\\frac{d}{dx}(x^n) = n x^{n-1}$.\n- Any plain constant (like `+ 7`) has slope **$0$** (flat horizontal line!).\n- Works on negative & fraction powers too: rewrite $\\frac{1}{x^2}$ as $x^{-2}$ first!',
      workedExample: {
        problem: 'Differentiate $f(x) = x^4 - 3x^{-2} + 5$.',
        solution:
          '- $x^4 \\to 4x^3$\n- $-3x^{-2} \\to -3(-2)x^{-2-1} = +6x^{-3}$\n- $+5 \\to 0$\nResult: $f\'(x) = 4x^3 + 6x^{-3}$.',
      },
    },
    {
      title: '3. Product & Quotient Rules (When Functions Multiply or Divide)',
      explanation:
        'You CANNOT just differentiate top and bottom separately when dividing! Use:\n- **Product Rule:** $(f\\cdot g)\' = f\'g + fg\'$\n- **Quotient Rule:** $\\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}$ ("top\' × bottom MINUS top × bottom\', all over bottom squared").',
      workedExample: {
        problem: 'Find the derivative of $f(x) = \\frac{x^3}{2x - 1}$.',
        solution:
          'Top $u = x^3$ ($u\' = 3x^2$), bottom $v = 2x - 1$ ($v\' = 2$):\n$$f\'(x) = \\frac{3x^2(2x - 1) - x^3(2)}{(2x - 1)^2} = \\frac{4x^3 - 3x^2}{(2x - 1)^2}$$',
      },
    },
    {
      title: '4. Chain Rule, $e^x$, and $\\ln x$ (Peeling the Onion)',
      explanation:
        'When one function sits *inside* another, differentiate the **outer** shell (keeping the inside untouched), then multiply by the derivative of the **inner** part:\n- $\\frac{d}{dx}(e^{g(x)}) = e^{g(x)}\\cdot g\'(x)$ *(because $(e^x)\' = e^x$)*\n- $\\frac{d}{dx}(\\ln g(x)) = \\frac{g\'(x)}{g(x)}$ *(because $(\\ln x)\' = \\frac{1}{x}$)*',
      workedExample: {
        problem: 'Differentiate $f(x) = e^{2x}$ and $g(x) = \\ln(x^2 + 1)$.',
        solution:
          '- $f\'(x) = e^{2x}\\cdot (2x)\' = 2e^{2x}$.\n- $g\'(x) = \\frac{(x^2 + 1)\'}{x^2 + 1} = \\frac{2x}{x^2 + 1}$.',
      },
    },
  ],

  s11: [
    {
      title: '1. Partial Derivatives (Freeze One Variable at a Time!)',
      explanation:
        'Picture standing on a 3D hill $f(x, y)$ where $x$ goes East and $y$ goes North.\n- **Partial derivative $\\frac{\\partial f}{\\partial x}$:** Pretend $y$ is a **frozen constant** (like the number `5`), and differentiate w.r.t. $x$ normally! Any term with *only* $y$ in it acts like a constant, so its derivative is `0`.\n- **Partial derivative $\\frac{\\partial f}{\\partial y}$:** Now freeze $x$ and differentiate w.r.t. $y$!',
      workedExample: {
        problem: 'Find $\\frac{\\partial f}{\\partial x}$ and $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = 3x^2 + 4xy - y^2$.',
        solution:
          '- Freeze $y$: $3x^2 \\to 6x$, $4xy \\to 4y$, $-y^2 \\to 0$. So $f_x = 6x + 4y$.\n- Freeze $x$: $3x^2 \\to 0$, $4xy \\to 4x$, $-y^2 \\to -2y$. So $f_y = 4x - 2y$.',
      },
    },
    {
      title: '2. The Gradient Vector $\\nabla f$ (Your Uphill Compass)',
      explanation:
        'Pack both partial derivatives into one vector: $\\nabla f(x, y) = \\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$. At any point $(x, y)$, $\\nabla f$ points in the direction of **steepest uphill climb**!',
      workedExample: {
        problem: 'Evaluate $\\nabla f(1, 2)$ for $f(x, y) = 3x^2 + 4xy - y^2$.',
        solution:
          'Plug $x = 1, y = 2$ into $f_x = 6x + 4y$ and $f_y = 4x - 2y$:\n- $f_x(1, 2) = 6(1) + 4(2) = 14$\n- $f_y(1, 2) = 4(1) - 2(2) = 0$\nSo $\\nabla f(1, 2) = (14, 0)$.',
      },
    },
    {
      title: '3. Gradient Descent (Walking Downhill to Minimize Loss)',
      explanation:
        'In machine learning, $L(w_1, w_2)$ measures how wrong our model is (loss), and we want the **bottom of the valley** (minimum error). Since $+\\nabla L$ points uphill, **$-\\nabla L$ points downhill**! We take a small step downhill scaled by learning rate $\\eta$:\n$$\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L(\\mathbf{w})$$',
      workedExample: {
        problem: 'At $(w_1, w_2) = (2, 1)$ with $\\nabla L(2, 1) = (4, 4)$ and $\\eta = 0.1$, find the updated weights.',
        solution:
          'Subtract $0.1\\times (4, 4) = (0.4, 0.4)$:\n$(w_1, w_2)_{\\text{new}} = (2 - 0.4,\\; 1 - 0.4) = (1.6,\\; 0.6)$.',
      },
    },
  ],

  s12: [
    {
      title: '1. Connecting All 11 Subjects Together',
      explanation:
        'Everything you learned builds cleanly on earlier subjects:\n- **Functions & Logs (S01)** + **Binary/Hex (S02)** give the language of math and computer representation.\n- **Sets (S03)** $\\to$ **Counting & Probability (S04)** $\\to$ **Conditional Probability & Bayes (S05)** $\\to$ **Statistics (S06)** cover data and uncertainty.\n- **Linear Systems (S07)** $\\to$ **Vectors (S08)** $\\to$ **Matrices & Determinants (S09)** cover multi-dimensional transformations.\n- **Derivatives (S10)** $\\to$ **Partial Derivatives & Gradients (S11)** power optimization and machine learning!',
    },
    {
      title: '2. WiseFlow Exam-Day Formatting Survival Guide',
      explanation:
        'Remember: **no Python** is allowed on the 4-hour Flowlock exam—only your own calculator, `calculator-1.com/scientific/`, and printed/PDF notes. Keep these 4 formatting rules in mind so you never lose silly points:\n1. Watch for pre-printed `-` or `±` signs outside boxes.\n2. Always simplify fractions.\n3. Always use a dot `.` for decimals (`0.23`), never a comma.\n4. Compile all handwritten work into **one PDF in numerical order** during the 30-minute documentation window.',
    },
  ],
};
