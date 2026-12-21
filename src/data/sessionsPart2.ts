import { SessionData } from '../types';

export const SESSIONS_PART_2: SessionData[] = [
  {
    id: 's07',
    number: '07',
    week: 'Week 43',
    title: 'Introduction to Linear Algebra',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/07_Introduction_to_Linear_Algebra/',
    overview:
      'Suppose you have 3 equations with 3 unknowns ($x_1, x_2, x_3$). Instead of writing variables over and over, we pack ONLY the numbers into a grid called an **augmented matrix** $[A \\mid \\mathbf{b}]$. Then we use **row reduction** to reach a clean staircase (**Echelon Form** or **Reduced Row Echelon Form**) and immediately classify whether the system has **1 Unique Solution**, **Infinitely Many Solutions**, or **No Solution (Inconsistent)**!',
    keyConcepts: [
      '**Augmented matrix $[A \\mid \\mathbf{b}]$**: columns are $x_1, x_2, x_3, \\dots$ and the last column is the right-hand side numbers',
      '**3 Legal Row Moves**: Swap two rows; Scale a row by a nonzero number; Add/subtract a multiple of one row to another',
      '**Echelon Form (Staircase)** vs **Reduced Row Echelon Form (RREF)**: RREF also requires pivots $= 1$ and zeros **above** every pivot',
      '**Classification Scan**: `[0 ... 0 | nonzero]` = **Inconsistent (No Solution)**; every variable column has pivot = **Unique**; missing variable pivot (and consistent) = **Infinite Solutions**',
    ],
    learningObjectives: [
      'Turn any linear system into an augmented matrix (putting `0` for any missing variable).',
      'Spot immediately whether a matrix is in Reduced Echelon Form, Echelon Form, or Neither.',
      'Classify augmented matrices into Unique Solution, Infinitely Many Solutions, or Inconsistent.',
      'Row-reduce a $3\\times 3$ system by hand to read off $x_1, x_2, x_3$.',
    ],
    definitions: [
      {
        title: 'Echelon Form vs. RREF (The Staircase Rules)',
        content:
          '- **Echelon Form (EF):** (1) Zero rows sit at the **bottom**; (2) each **pivot** (first nonzero entry) steps strictly **right** each row; (3) everything **below** each pivot is `0`.\n- **Reduced (RREF):** Passes EF, **PLUS** (4) every pivot is **`1`** and (5) everything **above** each pivot is ALSO `0`.',
      },
      {
        title: 'Classifying Augmented Matrices at a Glance',
        content:
          '- **Inconsistent (No solution):** Any row reads `[0  0  0 | 6]` ($0 = 6$ is impossible).\n- **Unique solution:** Consistent, and **every variable column** (left of the bar) has a pivot (0 free variables).\n- **Infinite solutions:** Consistent (rows like `[0 0 0 | 0]` are harmless!), and at least one variable column has **no pivot** (free variable!).',
      },
    ],
    theorems: [
      {
        title: 'Free Variables Formula',
        content:
          'When a system is consistent, every variable column without a pivot is a **free variable** that can take any real value: $\\#(\\text{free}) = n_{\\text{vars}} - \\#(\\text{pivots})$. One or more free variables $\\implies$ infinitely many solutions!',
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
        title: 'Impossible Row = Inconsistent (No Solution)',
        latex: '\\begin{bmatrix} 0 & 0 & \\cdots & 0 & b \\end{bmatrix} \\quad (b \\neq 0) \\implies \\text{Inconsistent (No solution)}',
        note: 'Means 0 = b, which is impossible when b is not 0.',
        highYield: true,
      },
      {
        id: 'f-s07-3',
        sessionId: 's07',
        title: 'Unique vs. Infinite Solutions',
        latex: '\\#(\\text{free variables}) = n_{\\text{vars}} - \\#(\\text{pivots})',
        note: 'Consistent + 0 free = Unique; Consistent + >=1 free = Infinite.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Echelon vs RREF trap (e.g. Paper 39 Q20, Paper 36 Q26):** Always check the 3 Echelon rules BEFORE checking RREF! A zero row sitting *above* a nonzero row, or a pivot jumping *back left*, is **Neither**—not Echelon and not RREF!',
      '**`[0 0 0 | 0]` vs `[0 0 0 | 6]` trap (Paper 64 Q22):** `[0 0 0 | 0]` means $0 = 0$ (completely consistent — usually **Infinite** solutions!), whereas `[0 0 0 | 6]` means $0 = 6$ (**Inconsistent**)!',
      '**Missing variable trap:** In $x_1 + 2x_3 = 4$, $x_2$ is missing—don’t forget to put `0` in column 2 (`[1, 0, 2 | 4]`)!',
    ],
  },
  {
    id: 's08',
    number: '08',
    week: 'Week 44',
    title: 'Vectors and Matrices',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/08_Vectors_and_Matrices/',
    overview:
      'A **vector** is an ordered vertical list of numbers. You can stretch vectors and add them tip-to-tail (**linear combinations**). Here you master **parametric vector form** for infinite solutions, testing **linear independence** (everyone brings something new) vs **dependence** (copycat or zero vector), checking **True/False vector & matrix rules**, and finding when 3 vectors **span $\\mathbb{R}^3$** using $\\det \\neq 0$!',
    keyConcepts: [
      '**Linear combination & Span**: $c_1\\mathbf{v}_1 + c_2\\mathbf{v}_2 + \\dots$; **two parallel vectors** only span a **1D line**, NOT a 2D plane!',
      '**Parametric vector form**: $\\mathbf{x} = \\mathbf{p} + x_{\\text{free}}\\mathbf{v}$ (don’t forget the free variable’s own row `0 + 1·x_free`!)',
      '**3 Instant Dependent Shortcuts**: contains $\\mathbf{0}$, one is a scalar multiple of another, or more vectors than height ($p > n$)',
      '**Spanning $\\mathbb{R}^3$**: 3 vectors in $\\mathbb{R}^3$ span all of $\\mathbb{R}^3$ $\\iff$ their $3\\times 3$ matrix has 3 pivots $\\iff$ **$\\det(M) \\neq 0$**',
      '**True/False Rules**: $(3\\times 2)(2\\times 5) = 3\\times 5$; zero row in coeff matrix $\\neq$ guaranteed inconsistent; dependent vectors $\\implies$ at least one is a combination of the others',
    ],
    learningObjectives: [
      'Convert an RREF matrix with a free variable into parametric vector form.',
      'Spot linearly dependent vector sets in seconds using the 3 instant shortcuts and solve True/False vector/matrix statements.',
      'Determine parameter values like $k$ so that 3 vectors span $\\mathbb{R}^3$ using $\\det(M) \\neq 0$.',
    ],
    definitions: [
      {
        title: 'Linear Independence vs. Dependence (The Copycat Test)',
        content:
          'A set is **linearly dependent** if at least one vector can be built from the others (or $\\mathbf{0}$ is in the set). If no vector is redundant, the set is **linearly independent**.',
      },
      {
        title: 'Span & Geometric Meaning',
        content:
          'The **span** of vectors is every point reachable by scaling and adding them. Two *non-parallel* vectors in $\\mathbb{R}^3$ span a plane, whereas two **parallel** vectors point along the same direction and only span a **line**! Three vectors in $\\mathbb{R}^3$ span all of $\\mathbb{R}^3$ iff $\\det(M) \\neq 0$.',
      },
    ],
    theorems: [
      {
        title: '3 Instant Shortcuts to Spot "Dependent" in 2 Seconds',
        content:
          'A set of vectors is **ALWAYS Dependent** if ANY of these holds:\n1. **Zero vector shortcut:** $\\mathbf{0}$ is in the set.\n2. **Too-many-vectors shortcut:** More vectors than height ($p > n$, e.g., 3 vectors in $\\mathbb{R}^2$).\n3. **Multiple shortcut:** One vector is a scaled copy of another.',
      },
      {
        title: 'Spanning ℝ³ Determinant Criterion',
        content:
          'Three vectors $\\mathbf{u}, \\mathbf{v}, \\mathbf{w} \\in \\mathbb{R}^3$ span $\\mathbb{R}^3$ (and are linearly independent) $\\iff$ placing them as columns of a $3\\times 3$ matrix $M$ gives **$\\det(M) \\neq 0$**.',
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
        title: 'Too-Many-Vectors & Span ℝⁿ Rules',
        latex: 'p > n \\implies \\text{Dependent}; \\qquad 3\\text{ vectors span } \\mathbb{R}^3 \\iff \\det([\\mathbf{u}\\;\\mathbf{v}\\;\\mathbf{w}]) \\neq 0',
        note: 'Use det != 0 to find missing parameters k for spanning R^3!',
        highYield: true,
      },
    ],
    pitfalls: [
      '**True/False traps (Paper 36 Q27):** (1) A set containing $\\mathbf{0}$ is NEVER independent; (2) $(3\\times 2)\\cdot(2\\times 5)$ produces $(3\\times 5)$, NOT $(5\\times 3)$; (3) two **parallel** nonzero vectors only span a **line**, NOT a plane; (4) an all-zero row in the coefficient matrix can still be consistent if the right-hand side is $0$!',
      '**Parametric vector trap:** Don’t forget the row of the free variable itself (`p` gets `0`, `v` gets `1`), and watch for pre-printed `-` signs in WiseFlow!',
      'For 3 vectors of height 3, checking pairs for multiples is NOT enough—you MUST row-reduce or compute $\\det \\neq 0$!',
    ],
  },
  {
    id: 's09',
    number: '09',
    week: 'Week 45',
    title: 'Matrix Algebra and Determinants',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/09_Matrix_Algebra_and_Determinants/',
    overview:
      'Now we compute with whole grids of numbers (**matrices**): row-by-column multiplication ($AB$), transposes ($A^T$), $2\\times 2$ and $3\\times 3$ determinants, finding singular parameters ($\\det(B) = 0$), the **Determinant Product Law** ($\\det(AX) = \\det(BC)$), the **Invertible Matrix Theorem (6 equivalences)**, $2\\times 2$ inverses, and telling **SymPy 1-indexed $c_{ij}$** apart from **NumPy 0-indexed `M[i, j]`**.',
    keyConcepts: [
      '**Dimensions & Product**: $(m\\times n)\\cdot (n\\times p) = (m\\times p)$ via Row $i$ of $A$ $\\cdot$ Col $j$ of $B$',
      '**Invertible Matrix Theorem (6 Equivalences)**: for square $n\\times n$ $A$, invertible $\\iff \\det\\neq 0 \\iff$ row-equiv $I_n \\iff Ax=0$ trivial only $\\iff$ cols independent $\\iff$ cols span $\\mathbb{R}^n \\iff Ax=b$ unique for all $b$',
      '**Determinant Product Law**: $\\det(AB) = \\det(A)\\det(B)$, so $AX = BC \\implies \\det(X) = \\frac{\\det(B)\\det(C)}{\\det(A)}$!',
      '**Singular Parameter**: $B$ is singular $\\iff \\det(B) = 0$ (use $3\\times 3$ cofactor expansion along a row/col with zeros)',
      '**SymPy 1-indexed vs NumPy 0-indexed**: math/SymPy $c_{21}$ = Row 2, Col 1; NumPy `M[1, 0]` = Row 2, Col 1!',
    ],
    learningObjectives: [
      'Multiply matrices cleanly and trace both SymPy 1-indexed $c_{ij}$ and NumPy 0-indexed `M[i, j]` by hand.',
      'Use the 6 Invertible Matrix Theorem equivalences to answer True/False implication questions reliably.',
      'Solve for singular matrix parameter $a$ via $\\det(B) = 0$ and solve $\\det(AX) = \\det(BC)$ without finding $X$.',
      'Compute $2\\times 2$ inverses using swap-and-negate.',
    ],
    definitions: [
      {
        title: 'Matrix Multiplication & SymPy vs. NumPy Indexing',
        content:
          '- $(AB)_{ij}$ = Row $i$ of $A$ dotted with Column $j$ of $B$.\n- **SymPy / math (*"Indexing from 1"*):** top-left is $c_{11}$, so $c_{21}$ is Row 2, Col 1.\n- **NumPy (`M[i, j]`):** starts at **`0`**, so top-left is `M[0, 0]`, and `M[1, 2]` is Row 2, Col 3!',
      },
      {
        title: 'Invertible vs. Singular (Undoable vs. Broken)',
        content:
          'A square matrix $A$ is **invertible** if $A^{-1}$ exists ($\\det(A) \\neq 0$), and **singular** if $\\det(A) = 0$. To make a matrix with parameter $a$ singular, compute $\\det(B)$ and solve $\\det(B) = 0$.',
      },
    ],
    theorems: [
      {
        title: 'Invertible Matrix Theorem (6 Equivalences for n × n Matrices)',
        content:
          'For a square $n\\times n$ matrix $A$, ALL 6 are either simultaneously True or simultaneously False:\n1. $A$ is invertible ($\\det(A) \\neq 0$)\n2. $A$ is row-equivalent to $I_n$ ($n$ pivots)\n3. $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution $\\mathbf{x} = \\mathbf{0}$\n4. Columns (and rows) of $A$ are linearly independent\n5. Columns of $A$ span $\\mathbb{R}^n$ (pivot in every row $\\implies A\\mathbf{x}=\\mathbf{b}$ always consistent)\n6. $A\\mathbf{x} = \\mathbf{b}$ has a unique solution for every $\\mathbf{b} \\in \\mathbb{R}^n$.',
      },
      {
        title: 'Determinant Product Law (Shortcut for AX = BC)',
        content:
          'Because $\\det(PQ) = \\det(P)\\det(Q)$, an equation like $AX = BC$ immediately gives $\\det(A)\\det(X) = \\det(B)\\det(C) \\implies \\det(X) = \\frac{\\det(B)\\det(C)}{\\det(A)}$ without ever inverting $A$ or computing $X$!',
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
        title: '3×3 Determinant & Product Law',
        latex: '\\det(AB) = \\det(A)\\det(B), \\qquad AX = BC \\implies \\det(X) = \\frac{\\det(B)\\det(C)}{\\det(A)}',
        note: 'Expand 3x3 determinants along a row/col containing 0!',
        highYield: true,
      },
      {
        id: 'f-s09-4',
        sessionId: 's09',
        title: 'Sock–Shoe Rule & Solving Ax = b',
        latex: '(AB)^T = B^T A^T, \\qquad (AB)^{-1} = B^{-1} A^{-1}, \\qquad A\\mathbf{x} = \\mathbf{b} \\implies \\mathbf{x} = A^{-1}\\mathbf{b}',
        note: 'Order reverses when distributing T or -1.',
      },
    ],
    pitfalls: [
      '**1-indexed vs 0-indexed trap:** Check the wording! **SymPy** problems that say *"Indexing from 1"* mean $c_{21}$ is Row 2, Col 1 (Paper 36 Q29). **NumPy** `M[1, 2]` starts at `0`, so that is Row 2, Col 3 (Paper 39 Q33)!',
      '**IMT implication trap (Paper 64 Q21):** Don’t confuse independent vs dependent! If $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution, rows & cols are **independent** (NOT dependent); if $A\\mathbf{x}=\\mathbf{b}$ has a unique solution, $A$ **IS invertible** (NOT singular).',
      '**Pre-printed minus signs in $A^{-1}$:** If `-` is already printed in front of an entry box, enter ONLY the positive magnitude!',
    ],
  },
  {
    id: 's10',
    number: '10',
    week: 'Week 46',
    title: 'Differentiation of Simple Functions',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/10_Differentiation_of_Simple_Functions/',
    overview:
      'Think of a **derivative** $f\'(x)$ as a **speedometer** (or tangent slope finder): how steep is the curve $f(x)$ right at point $x$? Here you learn how to rewrite fractions like $c/x$ and $(x^3+c)/x$ into simple powers before differentiating, apply the **Power, Product, Quotient, and Chain Rules** (including $\\sqrt{ax+b}$, $e^{kx}$, and $\\ln u$), and solve $0/0$ limits with L’Hôpital’s Rule.',
    keyConcepts: [
      '**Derivative $f\'(x)$**: slope of the tangent line (instant rate of change)',
      '**Rewrite fractions FIRST**: $\\frac{c}{x} = c\\,x^{-1} \\to -c\\,x^{-2}$; split $\\frac{x^3 + c}{x} = x^2 + c\\,x^{-1}$ term-by-term!',
      '**Power Rule**: $(x^n)\' = n\\,x^{n-1}$ (works for negative and fractional powers too; plain constants $\\to 0$)',
      '**Product & Quotient Rules**: $(fg)\' = f\'g + fg\'$, $\\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}$',
      '**Chain Rule**: $(\\sqrt{ax+b})\' = \\frac{a}{2\\sqrt{ax+b}}$, $(e^{g(x)})\' = g\'(x)e^{g(x)}$, $(\\ln g(x))\' = \\frac{g\'(x)}{g(x)}$',
    ],
    learningObjectives: [
      'Rewrite $\\frac{c}{x}$, $\\frac{x^3 + c}{x}$, and $\\frac{1}{x^2}$ into clean power terms before using Power Rule.',
      'Differentiate $\\sqrt{ax + b}$, $e^{kx}$, and $\\ln(g(x))$ smoothly with the Chain Rule.',
      'Use the Quotient Rule $(f\'g - fg\')/g^2$ cleanly (plugging numbers in early to save time).',
      'Apply L’Hôpital’s Rule on $0/0$ or $\\infty/\\infty$ limits.',
    ],
    definitions: [
      {
        title: 'Derivative = Slope / Instant Speed',
        content:
          'On a straight line $y = mx + b$, the slope is always $m$. On a curve, $f\'(x)$ gives the exact slope at any $x$. Flat spot (top of a hill or bottom of a valley) = **$f\'(x) = 0$**.',
      },
      {
        title: 'Rewrite & Split Fractions Before Differentiating!',
        content:
          '- $\\frac{4}{x} = 4x^{-1} \\implies -4x^{-2} = -\\frac{4}{x^2}$\n- $\\frac{x^3 + 4}{x} = \\frac{x^3}{x} + \\frac{4}{x} = x^2 + 4x^{-1} \\implies 2x - 4x^{-2}$\nSplitting single-term denominators avoids the Quotient Rule completely!',
      },
    ],
    theorems: [
      {
        title: 'Chain Rule & √(ax + b) Shortcut',
        content:
          'For $f(g(x))$, differentiate outer (leaving inner untouched) $\\times$ derivative of inner.\nIn particular, $\\sqrt{ax + b} = (ax + b)^{1/2}$ gives:\n$$\\frac{d}{dx}\\sqrt{ax + b} = \\frac{1}{2}(ax + b)^{-1/2}\\cdot a = \\frac{a}{2\\sqrt{ax + b}}$$',
      },
      {
        title: "L'Hôpital's Rule (Indeterminate Limits 0/0 or ∞/∞)",
        content:
          'If plugging in $x = a$ gives $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$, differentiate top and bottom **separately** (NOT Quotient Rule!) and plug in $a$ again.',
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
        note: 'Plug in x right after finding f, f\', g, g\' to skip messy algebra!',
        highYield: true,
      },
      {
        id: 'f-s10-4',
        sessionId: 's10',
        title: 'Chain Rule & Square-Root Shortcut',
        latex: '\\frac{d}{dx} f(g(x)) = f\'(g(x)) \\cdot g\'(x), \\qquad \\frac{d}{dx}\\sqrt{ax + b} = \\frac{a}{2\\sqrt{ax + b}}',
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
        title: 'Power Rewrites & Fraction Splitting',
        latex: '\\frac{c}{x^n} = c\\,x^{-n}, \\quad \\frac{x^3 + c}{x} = x^2 + c\\,x^{-1}, \\quad \\sqrt[n]{x} = x^{1/n}',
        note: 'Always rewrite fractions & roots as exponents before using Power Rule.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Splitting fractions trap:** $\\frac{x^3 + 4}{x}$ equals $x^2 + 4x^{-1}$ (divide **both** top terms by $x$, not just $x^3$!).',
      '**Chain rule factor trap:** For $\\sqrt{4x + 9}$, don’t forget to multiply by `(4x + 9)\' = 4`! That turns $\\frac{1}{2\\sqrt{4x+9}}$ into $\\frac{4}{2\\sqrt{4x+9}} = \\frac{2}{\\sqrt{4x+9}}$.',
      '**Pre-printed minus / denominator trap:** If WiseFlow prints `-[ ]` (like `-1` on Paper 64 Q23) or `[ ] / 5` (like `2/5` on Paper 64 Q25), type ONLY the missing part (`1` or `2`)!',
      '**$e^{2x}$ trap:** $(e^{2x})\' = 2e^{2x}$ (don’t subtract 1 from the exponent!), and $e^0 = 1$.',
    ],
  },
  {
    id: 's11',
    number: '11',
    week: 'Week 47',
    title: 'Gradients and Partial Derivatives',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/11_Gradients_and_Partial_Derivatives/',
    overview:
      'Imagine standing on a 3D mountain $f(x, y)$. A **partial derivative** freezes one variable and differentiates the other; packing both slopes gives the **gradient vector** $\\nabla f = (f_x, f_y)$ pointing steeply **uphill**, while **gradient descent** walks **downhill** ($-\\eta\\nabla L$). You’ll also learn how to find the **2-variable domain and range** of functions with square roots in denominators like $18/\\sqrt{81 - x^2 - 9y^2}$!',
    keyConcepts: [
      '**Partial derivative $\\frac{\\partial f}{\\partial x}$**: freeze $y$ like a constant number and differentiate w.r.t. $x$',
      '**Gradient $\\nabla f(x, y)$**: $\\left(\\frac{\\partial f}{\\partial x},\\; \\frac{\\partial f}{\\partial y}\\right)$ — points in the steepest **uphill** direction',
      '**Gradient Descent**: step downhill to lower loss: $\\mathbf{w}_{\\text{new}} = \\mathbf{w} - \\eta \\nabla L(\\mathbf{w})$',
      '**1D & 2D Stationary Tests**: $f\'\'(c) > 0$ min ($\\cup$), $f\'\'(c) < 0$ max ($\\cap$); 2D Hessian $D = f_{xx}f_{yy} - f_{xy}^2$',
      '**2-Variable Domain & Range**: for $\\frac{C}{\\sqrt{R^2 - ax^2 - by^2}}$, domain needs inside $> 0$, and range reaches its minimum $\\frac{C}{R}$ at $(0, 0)$ $\\to [C/R, \\infty)$!',
    ],
    learningObjectives: [
      'Compute $\\partial f/\\partial x$ and $\\partial f/\\partial y$ by freezing the other variable and evaluate $\\nabla f(x, y)$ at a point.',
      'Perform one Gradient Descent update step $\\mathbf{w} - \\eta \\nabla L(\\mathbf{w})$ cleanly.',
      'Find the domain and exact range $[C/R, \\infty)$ of 2-variable root-denominator functions like $\\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$.',
    ],
    definitions: [
      {
        title: 'Partial Derivative (Freeze the Other Variable!)',
        content:
          'When taking $\\frac{\\partial f}{\\partial x}$ of $2xy^2$: freeze $y$ like `5`, so $2y^2$ is just the coefficient in front of $x$ $\\implies f_x = 2y^2$. When taking $\\frac{\\partial f}{\\partial y}$, freeze $x$ $\\implies 2x\\cdot (2y) = 4xy$.',
      },
      {
        title: '2-Variable Domain & Range (Square Root in Denominator)',
        content:
          'For $f(x, y) = \\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$:\n- **Domain:** Inside the bottom root must be **strictly $> 0$** $\\implies x^2 + 9y^2 < 81$ (interior of an ellipse).\n- **Range:** Because $x^2 + 9y^2 \\ge 0$, the denominator is **at most** $\\sqrt{81} = 9$ (at $(0,0)$), giving the **minimum** output $\\frac{18}{9} = 2$. Near the ellipse boundary, the bottom shrinks toward $0^+$ so output $\\to +\\infty$. Range $= [2, \\infty)$!',
      },
    ],
    theorems: [
      {
        title: 'Smiley / Frowny Rule (1D) & Hessian Test (2D)',
        content:
          '- **1D:** At $f\'(c) = 0$: $f\'\'(c) > 0 \\implies$ Local Min ($\\cup$); $f\'\'(c) < 0 \\implies$ Local Max ($\\cap$).\n- **2D:** At $f_x = f_y = 0$, compute $D = f_{xx}f_{yy} - (f_{xy})^2$: $D < 0 \\implies$ Saddle point; $D > 0$ and $f_{xx} > 0 \\implies$ Local Min; $D > 0$ and $f_{xx} < 0 \\implies$ Local Max.',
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
      {
        id: 'f-s11-5',
        sessionId: 's11',
        title: '2-Variable Root-Denominator Range',
        latex: 'f(x,y) = \\frac{C}{\\sqrt{R^2 - ax^2 - by^2}} \\;(C,a,b > 0) \\implies \\text{Dom: } ax^2 + by^2 < R^2, \\; \\text{Range: } \\left[\\frac{C}{R},\\; \\infty\\right)',
        note: 'Max denominator is R at (0, 0), giving minimum output C/R.',
        highYield: true,
      },
    ],
    pitfalls: [
      '**Freezing variables trap:** In $\\frac{\\partial}{\\partial x}(3x^2 + 4xy - y^2)$, $y^2$ has no $x$ so its derivative w.r.t. $x$ is **$0$**, while $4xy$ acts like `(constant) × x`, giving `4y`!',
      '**2-variable range trap (Paper 64 Q27a):** Largest denominator gives the **SMALLEST** fraction! At $(0,0)$, $\\sqrt{81} = 9$ gives the minimum $18/9 = 2$, NOT the maximum! Also use `[2` (included) because $(0, 0)$ is valid.',
      '**Sign trap in Gradient Descent:** Always **SUBTRACT** $\\eta \\nabla L$! Use a dot `.` (`1.6`, `0.6`), not a comma, in WiseFlow.',
    ],
  },
  {
    id: 's12',
    number: '12',
    week: 'Week 48',
    title: 'Conclusion, Q&A & WiseFlow Exam Rules',
    courseUrl: 'https://rbrooksdk.github.io/MSE1_26/12_Conclusion_and_QA_Session/',
    overview:
      'No brand-new math theory here—this capstone ties all 11 subjects together across Papers 39, 36, and 64 and makes sure you don’t lose silly points to **WiseFlow technicalities**. Remember: **Python is disabled during the exam**, so every problem—including NumPy and SymPy snippets—must be solved by hand + scientific calculator!',
    keyConcepts: [
      '**4-hour written exam** in WiseFlow Flowlock (**NO Python**, NO AI, NO internet outside WiseFlow + `calculator-1.com/scientific/`)',
      '**Allowed aids**: your own calculator, printed notes, books, and local PDFs',
      '**30-minute PDF upload**: compile handwritten work into **ONE PDF** in numerical order (Q1, Q2, Q3...) for partial credit',
      '**WiseFlow formatting rules**: pre-printed `-`, `±`, `0,0`, or pre-printed denominators; simplified fractions; dot `.` decimals; full mid-step precision',
    ],
    learningObjectives: [
      'Double-check every WiseFlow box for pre-printed `-`, `±`, `0,0`, or denominator values before typing.',
      'Tell SymPy 1-indexed $c_{ij}$ apart from NumPy 0-indexed `M[i, j]` and `ddof=1` vs `ddof=0` by hand.',
      'Prepare a clean, ordered handwritten documentation PDF for partial credit.',
    ],
    definitions: [
      {
        title: 'Why Manual Work Documentation Matters',
        content:
          'Within 30 minutes after the exam ends, upload **one compiled PDF** of your written steps in numerical order (`Assignment 1, 2, 3...`). If you make a small WiseFlow entry slip, clear written work is how graders award partial credit!',
      },
    ],
    theorems: [
      {
        title: 'The 5 WiseFlow & Python-on-Paper Rules',
        content:
          '1. **Pre-printed signs/prefixes:** If `-`, `±`, `0,`, `0,0`, or `/ 5` is printed outside the box, enter ONLY the missing piece!\n2. **Irreducible fractions:** Reduce $\\frac{4}{8}$ to $\\frac{1}{2}$ (keep $5/7$ exact).\n3. **Dot notation:** Use `.` (`0.26`), never `,` (`0,26`).\n4. **Exact decimals:** Keep $\\ge 5$ digits mid-calculation and round ONLY at the final step.\n5. **SymPy vs NumPy:** SymPy (*"Indexing from 1"*) starts at `1`; NumPy `M[i, j]` starts at `0`; hand sample std dev uses $n - 1$ (`ddof=1`).',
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
      '**Pre-printed sign & prefix trap:** Typing `-1` when `-` is already outside, or typing `0.05` into `0,0[ ]`, makes WiseFlow mark a right answer wrong!',
      '**Python trap:** Practice tracing SymPy 1-indexing ($c_{21}$), NumPy 0-indexing (`M[1, 2]`, `M.T`, `@`), and `np.std(..., ddof=1)` in your head!',
    ],
  },
];
