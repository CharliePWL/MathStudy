import { SessionData } from '../types';

export const SESSIONS_PART_2: SessionData[] = [
  {
    id: 's07',
    number: '07',
    week: 'Week 43',
    title: 'Introduction to Linear Algebra',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/07_Introduction_to_Linear_Algebra/',
    day: 4,
    overview:
      'Suppose you have 3 equations with 3 unknowns ($x_1, x_2, x_3$). Writing $x_1, x_2, x_3$ over and over gets messy, so we pack ONLY the numbers into a grid called an **augmented matrix**. Then we play a clean step-by-step elimination game (**row reduction**) until the unknowns fall right into our lap!',
    keyConcepts: [
      '**Augmented matrix $[A \\mid \\mathbf{b}]$**: columns are $x_1, x_2, x_3, \\dots$ and the last column is the right-hand side numbers',
      '**3 Legal Row Moves** (never change the answer!): Swap two rows; Multiply a row by a nonzero number; Add/subtract a multiple of one row to another',
      '**Echelon Form (Staircase)** vs **Reduced Row Echelon Form (RREF = Ultra-Clean Staircase)**',
      '**Pivot** = the first nonzero number in a row; **Basic variables** = have a pivot; **Free variables** = no pivot (can be ANY number!)',
      '**Three possible outcomes**: No solution (impossible row `[0 0 ... 0 | 5]`), 1 unique solution, or infinitely many solutions',
    ],
    learningObjectives: [
      'Turn any system of equations into an augmented matrix (putting `0` for any missing variable).',
      'Spot immediately whether a matrix is in Reduced Echelon Form, Echelon Form, or Neither.',
      'Row reduce a $3\\times 3$ system by hand to read off $x_1, x_2, x_3$.',
    ],
    definitions: [
      {
        title: 'Echelon Form (The "Staircase" Rules)',
        content:
          'A matrix is in **Echelon Form** if:\n1. Any all-zero rows sit at the **very bottom**.\n2. Looking down the rows, the first nonzero number (**pivot**) steps strictly to the **right** each row—making a staircase.\n3. Everything **below** each pivot is `0`.',
      },
      {
        title: 'Reduced Row Echelon Form (RREF — Two Extra Rules)',
        content:
          'To upgrade from Echelon Form to **Reduced** Echelon Form:\n4. Every pivot itself must be **`1`**.\n5. Everything **above** each pivot is ALSO **`0`** (so the pivot `1` is completely alone in its column!).',
      },
    ],
    theorems: [
      {
        title: 'How to Read the Answer Immediately',
        content:
          '- **No solution (Inconsistent):** You ever see `[0  0  0 | 5]` (which says $0 = 5$, impossible!).\n- **Unique solution:** Consistent, and **no free variables** (every variable column has a pivot).\n- **Infinitely many solutions:** Consistent, and at least one variable column has **no pivot** (that variable is free!).',
      },
    ],
    formulas: [
      {
        id: 'f-s07-1',
        sessionId: 's07',
        title: 'The 3 Legal Row Operations',
        latex: '\\text{Swap: } r_i \\leftrightarrow r_j, \\quad \\text{Scale: } r_i \\to c\\,r_i\\; (c\\neq 0), \\quad \\text{Replace: } r_i \\to r_i + c\\,r_j',
        note: 'These 3 moves never change the solution to the equations.',
        highYield: true,
      },
      {
        id: 'f-s07-2',
        sessionId: 's07',
        title: 'Impossible Row = No Solution',
        latex: '\\begin{bmatrix} 0 & 0 & \\cdots & 0 & b \\end{bmatrix} \\quad (b \\neq 0) \\implies \\text{No solution}',
        note: 'Means 0 = b, which is impossible when b is not 0.',
        highYield: true,
      },
      {
        id: 'f-s07-3',
        sessionId: 's07',
        title: 'How Many Free Variables?',
        latex: '\\#(\\text{free variables}) = n_{\\text{vars}} - \\#(\\text{pivots})',
        note: 'Any variable column without a pivot is a free variable.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Echelon vs RREF trap (Q20):** Check the 3 Echelon rules BEFORE checking RREF! A zero row sitting *above* a nonzero row, or a pivot jumping *back left*, is **Neither**—not Echelon!',
      'To be **RREF**, a pivot `1` must have **zeros BOTH above and below it**. If there is a nonzero number above a pivot `1`, it is **Echelon Form** only.',
      '**Missing variable trap (Q28):** In $x_1 + 2x_3 = 4$, $x_2$ is missing—don’t forget to put `0` in column 2 (`[1, 0, 2 | 4]`)!',
    ],
  },
  {
    id: 's08',
    number: '08',
    week: 'Week 44',
    title: 'Vectors and Matrices',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/08_Vectors_and_Matrices/',
    day: 4,
    overview:
      'A **vector** is just a vertical list of numbers (like coordinates $(x, y)$ or $(x, y, z)$). You can stretch vectors (multiply by a number) and add them tip-to-tail. Two huge exam skills live here: writing infinite solutions in **parametric vector form**, and deciding if a group of vectors is **linearly independent** (everyone brings something new) or **dependent** (at least one vector is a redundant copycat!).',
    keyConcepts: [
      '**Linear combination**: stretch each vector by a weight and add them up: $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots$',
      '**Span**: the whole space of points you can reach by combining your vectors',
      '**Parametric vector form**: $\\mathbf{x} = \\text{starting point } \\mathbf{p} + (\\text{free var})\\cdot \\text{direction } \\mathbf{v}$',
      '**Linearly Dependent**: at least one vector is a "copycat" you can build from the others',
      '**Linearly Independent**: NO vector is redundant; the only way to make $\\mathbf{0}$ is $0\\mathbf{v}_1 + 0\\mathbf{v}_2 + \\dots = \\mathbf{0}$',
    ],
    learningObjectives: [
      'Convert an RREF matrix with a free variable into parametric vector form.',
      'Spot linearly dependent vector sets in 2 seconds using the 3 instant shortcuts.',
      'Use row reduction when shortcuts don’t decide independence.',
    ],
    definitions: [
      {
        title: 'Linear Independence vs Dependence (The Copycat Test)',
        content:
          'Imagine each vector is a team member. The team is **linearly dependent** if at least one member is redundant (can be formed by scaling/adding the others). If nobody can be built out of the rest, the team is **linearly independent**.',
      },
      {
        title: 'Parametric Vector Form',
        content:
          'When a system has infinitely many solutions (e.g. $x_3$ is free), rewrite every variable in terms of $x_3$ and split into two column vectors: the constant numbers (**particular point $\\mathbf{p}$**) plus $x_3$ times the **direction vector**.',
      },
    ],
    theorems: [
      {
        title: '3 Instant Shortcuts to Spot "Dependent" in 2 Seconds',
        content:
          'A set of vectors is **ALWAYS Dependent** if ANY of these is true:\n1. **Zero vector shortcut:** $\\mathbf{0}$ is in the set.\n2. **Too-many-vectors shortcut:** There are **more vectors than rows/entries** ($p > n$, e.g. 3 vectors of height 2).\n3. **Multiple shortcut:** One vector is just a scaled copy of another (e.g., $[-6, 3, -12]^T = -3\\cdot [2, -1, 4]^T$).',
      },
    ],
    formulas: [
      {
        id: 'f-s08-1',
        sessionId: 's08',
        title: 'Matrix × Vector = Combination of Columns',
        latex: 'A\\mathbf{x} = x_1\\mathbf{a}_1 + x_2\\mathbf{a}_2 + \\cdots + x_n\\mathbf{a}_n',
        note: 'Each entry x_i scales the i-th column of A.',
        highYield: true,
      },
      {
        id: 'f-s08-2',
        sessionId: 's08',
        title: 'Parametric Vector Form',
        latex: '\\mathbf{x} = \\mathbf{p} + x_{\\text{free},1}\\mathbf{v}_1 + x_{\\text{free},2}\\mathbf{v}_2 + \\cdots',
        note: 'For the free variable’s own row: p has 0, and v has 1!',
        highYield: true,
      },
      {
        id: 'f-s08-3',
        sessionId: 's08',
        title: 'Too-Many-Vectors Rule (Pigeonhole)',
        latex: '\\text{If } p > n \\text{ vectors in } \\mathbb{R}^n \\implies \\text{Always Linearly Dependent}',
        note: 'Example: 3 vectors of height 2 cannot possibly be independent.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Parametric vector trap (Q29):** Don’t forget the row of the free variable itself! Since $x_3 = 0 + 1\\cdot x_3$, the bottom entry of $\\mathbf{p}$ is `0` and the bottom entry of $\\mathbf{v}$ is `1`.',
      '**Pre-printed minus sign trap (Q29):** If the template writes $\\begin{bmatrix}-v_1\\\\ v_2\\\\ v_3\\end{bmatrix}$ and you got $x_1 = 1 - 3x_3$, enter `3` (NOT `-3`) because the minus is already printed!',
      'Two vectors that are NOT scalar multiples are independent, but for **three** vectors of height 3 (Set 5 of Q19), you MUST row-reduce or check $\\det \\neq 0$—you can’t tell just by looking for pairs!',
    ],
  },
  {
    id: 's09',
    number: '09',
    week: 'Week 45',
    title: 'Matrix Algebra and Determinants',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/09_Matrix_Algebra_and_Determinants/',
    day: 5,
    overview:
      'Now we do arithmetic with whole grids of numbers (**matrices**). Multiplying matrices $AB$ works by **row-times-column** dot products (and order matters: $AB \\neq BA$!). You’ll also learn **transpose** (flipping rows into columns), **determinants** (a single test number that tells you whether a matrix can be undone), **$2\\times 2$ inverses**, and reading **NumPy** code by hand.',
    keyConcepts: [
      '**Dimensions check**: $(m\\times n)\\cdot (n\\times p) = (m\\times p)$ — inner numbers MUST match!',
      '**Row-by-Column rule**: entry $(i, j)$ of $AB$ = Row $i$ of $A$ paired & summed with Column $j$ of $B$',
      '**Transpose $A^T$**: turn Row 1 into Column 1, Row 2 into Column 2',
      '**Determinant** of $\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$ is **$ad - bc$**; if $ad - bc = 0$, the matrix is **singular** (NO inverse!)',
      '**$2\\times 2$ Inverse shortcut**: swap $a$ and $d$, negate $b$ and $c$, divide by $ad - bc$',
      '**NumPy indexing starts at 0**: `M[1, 2]` means 2nd row, 3rd column!',
    ],
    learningObjectives: [
      'Multiply small matrices and compute transposes accurately by hand.',
      'Find when a matrix fails to be invertible by setting $\\det(A) = ad - bc = 0$.',
      'Compute a $2\\times 2$ inverse using the swap-and-negate formula.',
      'Trace NumPy array indexing (`M[1, 2]`, `M[:, 0]`, `M.T`, `@`) without running Python.',
    ],
    definitions: [
      {
        title: 'Matrix Multiplication (Row × Column)',
        content:
          'To get row $i$, column $j$ of $A \\cdot B$: walk across **row $i$ of $A$** and down **column $j$ of $B$**, multiply matching pairs, and add them up.',
      },
      {
        title: 'Invertible vs Singular (Undoable vs Broken)',
        content:
          'An **inverse** $A^{-1}$ is like dividing by $A$: multiplying $A\\cdot A^{-1}$ gives the identity matrix $I$ (1s on diagonal, 0s elsewhere). If $\\det(A) = 0$, $A$ has no inverse—we call it **singular** (which causes `LinAlgError` in NumPy).',
      },
    ],
    theorems: [
      {
        title: '2×2 Determinant & Inverse Formula',
        content:
          'For $A = \\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$:\n- $\\det(A) = ad - bc$ (multiply main diagonal minus other diagonal).\n- If $ad - bc \\neq 0$, then $A^{-1} = \\frac{1}{ad - bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$.',
      },
      {
        title: 'Invertible Matrix Theorem (Everything Connects!)',
        content:
          'For a square $n\\times n$ matrix $A$, ALL of these mean the exact same thing: $A$ is invertible $\\iff$ $\\det(A) \\neq 0$ $\\iff$ $A$ has $n$ pivots $\\iff$ $A\\mathbf{x} = \\mathbf{b}$ has 1 unique solution $\\iff$ columns of $A$ are linearly independent.',
      },
    ],
    formulas: [
      {
        id: 'f-s09-1',
        sessionId: 's09',
        title: 'Matrix Multiplication Entry (Row i · Col j)',
        latex: '(AB)_{ij} = \\sum_{k=1}^{n} a_{ik} b_{kj} \\quad (A \\in \\mathbb{R}^{m\\times n},\\; B \\in \\mathbb{R}^{n\\times p})',
        note: 'Inner dimensions (n and n) must match; result is m × p.',
        highYield: true,
      },
      {
        id: 'f-s09-2',
        sessionId: 's09',
        title: '2×2 Determinant & Inverse',
        latex: '\\det\\!\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix} = ad - bc, \\qquad A^{-1} = \\frac{1}{ad-bc}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}',
        note: 'Swap (a, d), flip signs on (b, c), divide by ad - bc.',
        highYield: true,
      },
      {
        id: 'f-s09-3',
        sessionId: 's09',
        title: 'Sock–Shoe Rule for Transpose & Inverse',
        latex: '(AB)^T = B^T A^T, \\qquad (AB)^{-1} = B^{-1} A^{-1}',
        note: 'Order reverses when distributing T or -1!',
        highYield: true,
      },
      {
        id: 'f-s09-4',
        sessionId: 's09',
        title: 'Solve Ax = b Using Inverse',
        latex: 'A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}',
        note: 'Multiply A^{-1} on the LEFT of b.',
      },
    ],
    pitfalls: [
      '**NumPy 0-indexing trap (Q33):** Python starts counting at **0**, NOT 1! `M[1, 2]` is the 2nd row, 3rd column. `M[:, 0]` means "all rows, column 0".',
      '**Transpose reverses order:** $(AB)^T = B^T A^T$, NOT $A^T B^T$.',
      '**Pre-printed minus signs in $A^{-1}$ (Q27):** Look at $\\frac{1}{p}\\begin{bmatrix}q & -r\\\\ -s & t\\end{bmatrix}$—the minus signs on $-r$ and $-s$ are already printed, so enter positive numbers!',
    ],
  },
  {
    id: 's10',
    number: '10',
    week: 'Week 46',
    title: 'Differentiation of Simple Functions',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/10_Differentiation_of_Simple_Functions/',
    day: 5,
    overview:
      'Think of a **derivative** $f\'(x)$ as a **speedometer** (or slope finder): if $f(x)$ tells you where you are on a curve, $f\'(x)$ tells you how steep the hill is right at point $x$—how fast $f(x)$ is going up or down! Instead of computing messy limits every time, you get 5 super reliable shortcut rules (Power, Product, Quotient, Chain, and $e^x / \\ln x$).',
    keyConcepts: [
      '**Limit $\\lim_{x\\to c} f(x)$**: what $f(x)$ gets close to as $x$ sneaks up on $c$',
      '**Derivative $f\'(x)$**: the slope of the tangent line (instant rate of change)',
      '**Power Rule**: bring the exponent down in front, subtract 1 from the exponent ($x^n \\to n x^{n-1}$)',
      '**Product & Quotient Rules**: special formulas when two functions of $x$ are multiplied or divided',
      '**Chain Rule**: peel the onion—differentiate the **outer** shell, then multiply by the derivative of the **inner** stuff',
      '**Specials**: $(e^x)\' = e^x$ (it’s its own derivative!) and $(\\ln x)\' = \\frac{1}{x}$',
    ],
    learningObjectives: [
      'Rewrite fractions like $\\frac{1}{x^2}$ as $x^{-2}$ and roots like $\\sqrt{x}$ as $x^{1/2}$ before differentiating.',
      'Use the Quotient Rule $(f\'g - fg\')/g^2$ cleanly without mixing up the numerator order.',
      'Apply the Chain Rule to $e^{2x}$, $(2x+3)^2$, and $\\ln(g(x))$.',
      'Plug in a given $x$ value to get a single number or simplified fraction.',
    ],
    definitions: [
      {
        title: 'Derivative = Slope / Instant Speed',
        content:
          'On a straight line $y = mx + b$, the slope is always $m$. On a curve, the slope changes everywhere—$f\'(x)$ is the formula that gives you the exact slope at any $x$. Flat spot (top of a hill or bottom of a valley) = **$f\'(x) = 0$**.',
      },
      {
        title: 'Power Rule Works for ALL Powers',
        content:
          'To differentiate $x^n$: **multiply by $n$, then drop the power by 1**. Works for negative powers too! Example: $x^{-2} \\to -2x^{-2-1} = -2x^{-3}$. And any plain constant ($7$) has derivative **$0$** (flat line, zero slope).',
      },
    ],
    theorems: [
      {
        title: 'Chain Rule (Peeling the Onion)',
        content:
          'If one function sits inside another, like $e^{2x}$ (inside is $2x$, outside is $e^{(\\cdot)}$):\n1. Differentiate the outside, keeping the inside untouched: $e^{2x}$.\n2. Multiply by the derivative of the inside: $(2x)\' = 2$.\nResult: $2e^{2x}$.',
      },
      {
        title: "L'Hôpital's Rule (Indeterminate Limits 0/0 or ∞/∞)",
        content:
          'If plugging in $x = a$ gives $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, differentiate the top and bottom **separately** (do NOT use Quotient Rule!) and try plugging in $a$ again.',
      },
    ],
    formulas: [
      {
        id: 'f-s10-1',
        sessionId: 's10',
        title: 'Power Rule',
        latex: '\\frac{d}{dx}(x^n) = n x^{n - 1} \\quad (n \\in \\mathbb{R})',
        note: 'Bring exponent down, subtract 1 from exponent. Constants become 0.',
        highYield: true,
      },
      {
        id: 'f-s10-2',
        sessionId: 's10',
        title: 'Product Rule',
        latex: '(f g)\' = f\' g + f g\'',
        note: '(First\' × Second) + (First × Second\').',
        highYield: true,
      },
      {
        id: 'f-s10-3',
        sessionId: 's10',
        title: 'Quotient Rule',
        latex: '\\left(\\frac{f}{g}\\right)\' = \\frac{f\' g - f g\'}{g^2}',
        note: 'Memory trick: "Low d-High minus High d-Low, square the bottom and away we go!"',
        highYield: true,
      },
      {
        id: 'f-s10-4',
        sessionId: 's10',
        title: 'Chain Rule',
        latex: '\\frac{d}{dx} f(g(x)) = f\'(g(x)) \\cdot g\'(x)',
        note: 'Derivative of outer (keeping inner) × derivative of inner.',
        highYield: true,
      },
      {
        id: 'f-s10-5',
        sessionId: 's10',
        title: 'Exponential & Natural Log Derivatives',
        latex: '\\frac{d}{dx}(e^{g(x)}) = g\'(x) e^{g(x)}, \\qquad \\frac{d}{dx}(\\ln g(x)) = \\frac{g\'(x)}{g(x)}',
        note: 'e^{stuff} stays itself times stuff\'; ln(stuff) becomes stuff\' / stuff.',
        highYield: true,
      },
      {
        id: 'f-s10-6',
        sessionId: 's10',
        title: "L'Hôpital's Rule",
        latex: '\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)} \\quad \\left(\\text{only if } \\frac{0}{0} \\text{ or } \\frac{\\infty}{\\infty}\\right)',
      },
      {
        id: 'f-s10-7',
        sessionId: 's10',
        title: 'Power Rewrites & Trig Shortcuts',
        latex: '\\frac{1}{x^n} = x^{-n}, \\quad \\sqrt[n]{x} = x^{1/n}, \\quad (\\sin kx)\' = k\\cos kx, \\quad (\\cos kx)\' = -k\\sin kx',
        note: 'Always rewrite fractions & roots as exponents before using Power Rule.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Quotient Rule trap (Q21b):** You CANNOT just take $\\frac{\\text{top}\'}{\\text{bottom}\'}$! And watch the minus sign order: it MUST be `(top\' × bottom) − (top × bottom\')` over `bottom²`.',
      '**$e^{2x}$ trap (Q23a):** Don’t drop the exponent by 1 like the power rule! $(e^{2x})\' = 2e^{2x}$. Also remember **$e^0 = 1$** (any number to the 0 power is 1, not 0).',
      'Watch negative exponents: $-2 - 1 = -3$, NOT $-1$!',
    ],
  },
  {
    id: 's11',
    number: '11',
    week: 'Week 47',
    title: 'Gradients and Partial Derivatives',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/11_Gradients_and_Partial_Derivatives/',
    day: 6,
    overview:
      'Imagine standing on a 3D mountain $f(x, y)$, where $x$ is East–West and $y$ is North–South. A **partial derivative** freezes one direction (say, freeze $y$ as a constant number) and asks *"how steep is it if I only walk East?"* Pack both slopes together into a vector $\\nabla f = (f_x, f_y)$ and you get the **gradient**—a compass arrow that ALWAYS points straight **uphill**! To train AI models (**gradient descent**), we just walk in the opposite direction: **downhill** ($-\\nabla L$).',
    keyConcepts: [
      '**Partial derivative $\\frac{\\partial f}{\\partial x}$**: pretend $y$ is just a plain constant like $5$, and differentiate w.r.t. $x$ normally!',
      '**Gradient $\\nabla f(x, y)$**: simply put the $x$-slope and $y$-slope into a pair: $\\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$',
      '**Direction**: $+\\nabla f$ points **steepest uphill**; $-\\nabla f$ points **steepest downhill**',
      '**Gradient Descent**: take a small step downhill to lower error/loss: $\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L(\\mathbf{w})$',
      '**Second Derivative Test (1D)**: at a flat spot $f\'(c)=0$, $f\'\'(c) > 0$ = smiley bowl (local min); $f\'\'(c) < 0$ = frowny hill (local max)',
    ],
    learningObjectives: [
      'Compute $\\partial f/\\partial x$ and $\\partial f/\\partial y$ by freezing the other variable.',
      'Plug in a point like $(1, 2)$ to evaluate $\\nabla f(1, 2)$.',
      'Perform one Gradient Descent update step with learning rate $\\eta$.',
    ],
    definitions: [
      {
        title: 'Partial Derivative (Freeze the Other Variable!)',
        content:
          'When taking $\\frac{\\partial f}{\\partial x}$ of $3x^2 + 4xy - y^2$: pretend $y$ is a fixed constant like `5`.\n- $3x^2 \\to 6x$\n- $4xy = (4y)\\cdot x \\to 4y$\n- $-y^2$ has NO $x$ in it, so it’s just a constant $\\to 0$!',
      },
      {
        title: 'Gradient Descent (Walking Downhill in Fog)',
        content:
          'To minimize a loss function $L(w_1, w_2)$, compute the slope $\\nabla L$ at your current spot, multiply by step size $\\eta$ (learning rate), and **SUBTRACT** it from your current position: $\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L$.',
      },
    ],
    theorems: [
      {
        title: 'Smiley / Frowny Rule (Second Derivative Test)',
        content:
          'At a flat spot where $f\'(c) = 0$:\n- $f\'\'(c) > 0$ (positive = curves up like a smile $\\cup$) $\\implies$ **Local Minimum**.\n- $f\'\'(c) < 0$ (negative = curves down like a frown $\\cap$) $\\implies$ **Local Maximum**.',
      },
    ],
    formulas: [
      {
        id: 'f-s11-1',
        sessionId: 's11',
        title: 'Gradient Vector',
        latex: '\\nabla f(x, y) = \\left\\langle \\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y} \\right\\rangle',
        note: 'Just (x-partial, y-partial). Points in steepest uphill direction.',
        highYield: true,
      },
      {
        id: 'f-s11-2',
        sessionId: 's11',
        title: 'Gradient Descent Update Step',
        latex: '\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L(\\mathbf{w})',
        note: 'Subtract eta × gradient from each parameter.',
        highYield: true,
      },
      {
        id: 'f-s11-3',
        sessionId: 's11',
        title: 'Second Derivative Test (1D)',
        latex: 'f\'(c)=0 \\text{ and } \\begin{cases} f\'\'(c) > 0 & \\implies \\text{local min} \\\\ f\'\'(c) < 0 & \\implies \\text{local max} \\\\ f\'\'(c) = 0 & \\implies \\text{inconclusive} \\end{cases}',
        highYield: true,
      },
      {
        id: 'f-s11-4',
        sessionId: 's11',
        title: '2D Stationary Points (Hessian Test)',
        latex: 'f_x=0,\\; f_y=0, \\quad D = f_{xx}f_{yy} - (f_{xy})^2 \\implies \\begin{cases} D < 0 & \\text{Saddle point} \\\\ D > 0,\\; f_{xx} > 0 & \\text{Local min} \\\\ D > 0,\\; f_{xx} < 0 & \\text{Local max} \\end{cases}',
        note: 'At stationary points (f_x = 0, f_y = 0), compute D = fxx*fyy - (fxy)^2.',
      },
    ],
    pitfalls: [
      '**Freezing variables trap:** In $\\frac{\\partial}{\\partial x}(4xy - y^2)$, $y^2$ has no $x$ so its derivative w.r.t. $x$ is **$0$**, while $4xy$ acts like `(constant) × x`, giving `4y`!',
      '**Sign trap in Gradient Descent (Q24):** Always **SUBTRACT** $\\eta \\nabla L$! Adding moves uphill and makes the loss worse.',
      'Use a dot `.` (`1.6`, `0.6`), not a comma, in WiseFlow decimal boxes.',
    ],
  },
  {
    id: 's12',
    number: '12',
    week: 'Week 48',
    title: 'Conclusion, Q&A & WiseFlow Exam Rules',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/12_Conclusion_and_QA_Session/',
    day: 6,
    overview:
      'No brand-new math theory here—this session ties all 11 topics together and makes sure you don’t lose silly points to **WiseFlow technicalities**. Remember: **Python is disabled during the exam**, so every problem must be doable by hand + scientific calculator!',
    keyConcepts: [
      '**4-hour written exam** in WiseFlow Flowlock (**NO Python**, NO AI, NO internet outside WiseFlow + calculator)',
      '**Allowed aids**: your own calculator, `calculator-1.com/scientific/`, printed notes, books, and local PDFs',
      '**30-minute PDF upload**: after the exam, compile your handwritten work into **ONE PDF** in numerical order (Q1, Q2, Q3...)',
      '**WiseFlow formatting rules**: pre-printed signs, simplified fractions, dot `.` decimals, exact rounding',
    ],
    learningObjectives: [
      'Double-check every WiseFlow input box for pre-printed `-` or `±` signs before typing.',
      'Know how to prepare your handwritten documentation PDF cleanly so you get partial credit.',
      'Practice solving every NumPy-flavored question by hand.',
    ],
    definitions: [
      {
        title: 'Why Manual Work Documentation Matters',
        content:
          'Within 30 minutes after the exam ends, you upload **one compiled PDF** of your written steps in order (`Assignment 1, 2, 3...`). If you make a small typo in WiseFlow, clear manual steps in your PDF are how graders can award partial points!',
      },
    ],
    theorems: [
      {
        title: 'The 4 WiseFlow Entry Rules',
        content:
          '1. **Pre-printed signs:** If `-` or `±` is printed outside the box, type ONLY the positive number.\n2. **Irreducible fractions:** Reduce $\\frac{4}{8}$ to $\\frac{1}{2}$.\n3. **Dot notation:** Use `.` (`0.23`), never `,` (`0,23`).\n4. **Exact decimals:** Round to the requested precision ONLY at the final step.',
      },
    ],
    formulas: [
      {
        id: 'f-s12-1',
        sessionId: 's12',
        title: 'Golden Rounding Rule',
        latex: '\\text{Keep } \\ge 5\\text{ digits mid-calculation} \\implies \\text{round ONLY at the final step}',
        note: 'Prevents rounding drift in multi-step probability & statistics problems.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Pre-printed sign trap:** Typing `-3` into a box that already has a `-` outside it makes your answer wrong!',
      '**Python trap:** You won’t have Python on exam day, so practice tracing `M[1, 2]`, `M.T`, `@`, and `np.std(..., ddof=1)` in your head!',
    ],
  },
];
