import { PracticeProblem } from '../types';

export const PRACTICE_PROBLEMS_PART_2: PracticeProblem[] = [
  // ================= DAY 4: SESSIONS 07 & 08 =================
  {
    id: 'q19',
    examQuestionNumber: '19 of 33',
    sessionId: 's08',
    day: 4,
    title: 'Linear Dependence vs Independence (6 Vector Sets)',
    difficulty: 'Hard',
    images: [
      { filename: 'b24b0864-484b-48b9-a165-ad6830316c2d.jpg', label: 'Q19 Top View (Rows 1–4)' },
      { filename: '716779e4-0edb-47b9-90e5-25fd546f5e31.jpg', label: 'Q19 All 6 Rows (Row 1 cropped)' },
      { filename: '14b25c0f-c83c-4761-8637-71c7a87caccb.jpg', label: 'Q19 Bottom View (Rows 2–6)' },
    ],
    prompt:
      'For each set of vectors below, choose whether the set is **linearly dependent** or **linearly independent** (on the exam, you need more than half correct to score points):\n\n1. $\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix},\\; \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$\n2. $\\begin{bmatrix}4\\\\ 1\\end{bmatrix},\\; \\begin{bmatrix}-8\\\\ -2\\end{bmatrix},\\; \\begin{bmatrix}2\\\\ 1/2\\end{bmatrix}$\n3. $\\begin{bmatrix}1\\\\ 0\\\\ 0\\end{bmatrix},\\; \\begin{bmatrix}0\\\\ 1\\\\ 0\\end{bmatrix},\\; \\begin{bmatrix}0\\\\ 0\\\\ 1\\end{bmatrix}$\n4. $\\begin{bmatrix}1\\\\ 2\\\\ -1\\end{bmatrix},\\; \\begin{bmatrix}3\\\\ 0\\\\ 4\\end{bmatrix},\\; \\begin{bmatrix}0\\\\ 0\\\\ 0\\end{bmatrix}$\n5. $\\begin{bmatrix}2\\\\ -1\\\\ 0\\end{bmatrix},\\; \\begin{bmatrix}1\\\\ 3\\\\ 5\\end{bmatrix},\\; \\begin{bmatrix}0\\\\ 4\\\\ -2\\end{bmatrix}$\n6. $\\begin{bmatrix}1\\\\ 2\\end{bmatrix},\\; \\begin{bmatrix}-3\\\\ 1\\end{bmatrix},\\; \\begin{bmatrix}2\\\\ 4\\end{bmatrix},\\; \\begin{bmatrix}5\\\\ -5/3\\end{bmatrix},\\; \\begin{bmatrix}-1\\\\ -2\\end{bmatrix},\\; \\begin{bmatrix}4\\\\ 8\\end{bmatrix}$',
    wiseFlowFormatHint: 'Radio buttons: Dependent vs Independent for each of the 6 sets',
    finalAnswer:
      '1: **Dependent**, 2: **Dependent**, 3: **Independent**, 4: **Dependent**, 5: **Independent**, 6: **Dependent**',
    steps: [
      {
        title: 'Set 1: Is one vector just a stretched/flipped copy of the other?',
        content:
          'Multiply the first vector by $-3$: $(-3)\\begin{bmatrix}2\\\\ -1\\\\ 4\\end{bmatrix} = \\begin{bmatrix}-6\\\\ 3\\\\ -12\\end{bmatrix}$. It’s an exact scalar multiple (a copycat!), so **Dependent**.',
      },
      {
        title: 'Set 2: Count vectors vs height',
        content:
          'There are **3** vectors, each only **2** numbers tall ($3 > 2$). Whenever you have more vectors than entries, it is automatically **Dependent**!',
      },
      {
        title: 'Set 3: The standard East / North / Up arrows',
        content:
          '$\\begin{bmatrix}1\\\\ 0\\\\ 0\\end{bmatrix}, \\begin{bmatrix}0\\\\ 1\\\\ 0\\end{bmatrix}, \\begin{bmatrix}0\\\\ 0\\\\ 1\\end{bmatrix}$ each point purely along their own axis. You can’t build $z$ out of $x$ and $y$, so **Independent**.',
      },
      {
        title: 'Set 4: Spot the zero vector',
        content:
          'The 3rd vector is $\\begin{bmatrix}0\\\\ 0\\\\ 0\\end{bmatrix}$. Any set containing the zero vector is instantly **Dependent**!',
      },
      {
        title: 'Set 5: Three 3D vectors — row reduce step by step',
        content:
          'Put the three vectors side-by-side as columns of a $3\\times 3$ matrix:\n$$\\begin{bmatrix}2 & 1 & 0\\\\ -1 & 3 & 4\\\\ 0 & 5 & -2\\end{bmatrix}$$\n1. Knock out `-1` in Row 2 using $R_2 \\to 2R_2 + R_1$:\n   - Col 1: $2(-1) + 2 = 0$\n   - Col 2: $2(3) + 1 = 7$\n   - Col 3: $2(4) + 0 = 8$\n   Matrix is now $\\begin{bmatrix}2 & 1 & 0\\\\ 0 & 7 & 8\\\\ 0 & 5 & -2\\end{bmatrix}$.\n2. Knock out `5` in Row 3 using $R_3 \\to 7R_3 - 5R_2$:\n   Row 3 becomes $[0,\\; 7(5) - 5(7),\\; 7(-2) - 5(8)] = [0,\\; 0,\\; -54]$.\nEvery column has a nonzero pivot (`2`, `7`, `-54`), so nobody is a copycat $\\implies$ **Independent**.',
      },
      {
        title: 'Set 6: Count vectors vs height again',
        content:
          'There are **6** vectors, each only **2** numbers tall ($6 > 2$) $\\implies$ **Dependent**.',
      },
    ],
    tags: ['linear-independence', 'vectors', 'pivots'],
  },
  {
    id: 'q20',
    examQuestionNumber: '20 of 33',
    sessionId: 's07',
    day: 4,
    title: 'Classify Matrices: Echelon, Reduced Echelon, or Neither',
    difficulty: 'Medium',
    images: [
      { filename: '0efd7a84-b56e-4441-a9fe-bdbe5fc22fbe.jpg', label: 'Q20 Top View (Headers + A–D)' },
      { filename: '8ee73c72-43ba-42d4-b82a-48fbf3020f99.jpg', label: 'Q20 Scrolled View (All A–F)' },
    ],
    prompt:
      'Determine whether each matrix **A** through **F** below is in **Echelon Form**, **Reduced Echelon Form**, or **Neither**:\n\n| Matrix | Entries |\n|---|---|\n| **A** | $\\begin{bmatrix}1 & 3 & -2\\\\ 0 & 1 & 5\\\\ 0 & 0 & 0\\end{bmatrix}$ |\n| **B** | $\\begin{bmatrix}0 & 1 & -2\\\\ 0 & 0 & 5\\\\ 1 & 0 & 3\\end{bmatrix}$ |\n| **C** | $\\begin{bmatrix}1 & 0 & 0 & 7\\\\ 0 & 1 & 0 & -2\\\\ 0 & 0 & 1 & 3\\end{bmatrix}$ |\n| **D** | $\\begin{bmatrix}1 & 0 & 3\\\\ 0 & 1 & -4\\\\ 0 & 0 & 0\\\\ 0 & 0 & 7\\end{bmatrix}$ |\n| **E** | $\\begin{bmatrix}0 & 1 & -3 & 2\\\\ 0 & 0 & 1 & 4\\\\ 0 & 0 & 0 & 0\\end{bmatrix}$ |\n| **F** | $\\begin{bmatrix}1 & 0 & 5 & 0\\\\ 0 & 1 & -2 & 0\\\\ 0 & 0 & 0 & 1\\end{bmatrix}$ |',
    wiseFlowFormatHint: 'Radio selection for each matrix A–F',
    finalAnswer:
      'A: **Echelon**, B: **Neither**, C: **Reduced Echelon**, D: **Neither**, E: **Echelon**, F: **Reduced Echelon**',
    steps: [
      {
        title: 'Quick Mental Checklist',
        content:
          '- **Staircase test (Echelon):** (1) Zero rows at bottom? (2) First nonzero entry in each row steps strictly right? (3) Only zeros below each leading entry? If ANY fails $\\to$ **Neither**.\n- **Ultra-clean test (Reduced Echelon):** Passes Echelon, PLUS every leading entry is `1` AND has **only zeros above it**.',
      },
      {
        title: 'Matrix A & Matrix E → Echelon Form',
        content:
          '- **A:** Zero row at bottom, staircase steps right (col 1, col 2), zeros below. Fails RREF because `3` sits *above* row 2’s leading `1` $\\implies$ **Echelon Form**.\n- **E:** Zero row at bottom, staircase steps right (col 2, col 3), zeros below. Fails RREF because `-3` sits *above* row 2’s leading `1` $\\implies$ **Echelon Form**.',
      },
      {
        title: 'Matrix B & Matrix D → Neither',
        content:
          '- **B:** Row 3 starts with `1` in col 1—that steps **left** instead of right! $\\implies$ **Neither**.\n- **D:** Row 3 is all zeros `[0 0 0]`, sitting *above* nonzero row 4 `[0 0 7]` $\\implies$ **Neither**.',
      },
      {
        title: 'Matrix C & Matrix F → Reduced Echelon Form',
        content:
          '- **C:** Leading `1`s in cols 1, 2, 3, with `0`s both above and below each leading `1` $\\implies$ **Reduced Echelon Form**.\n- **F:** Leading `1`s are in cols 1, 2, and 4. Look above and below each leading `1`: ALL zeros! (`5` and `-2` are in col 3, which has no leading `1`, so that’s totally fine!) $\\implies$ **Reduced Echelon Form**.',
      },
    ],
    tags: ['echelon-form', 'rref', 'pivots'],
  },
  {
    id: 'q28',
    examQuestionNumber: '28 of 33',
    sessionId: 's07',
    day: 4,
    title: 'Solve 3×3 Linear System via RREF / np.linalg.solve',
    difficulty: 'Core',
    images: [
      { filename: '43fa83ae-7702-49d7-bdcf-96f05f6749a4.jpg', label: 'Q28 Screenshot' },
    ],
    prompt:
      'Consider the linear system:\n$$\\begin{cases} x_1 + 2x_3 = 4 \\\\ x_2 - 3x_3 = 0 \\\\ 2x_2 - 5x_3 = 2 \\end{cases}$$\nThe system is solved in Python with `A = np.array([[1, 0, 2], [0, 1, -3], [0, 2, -5]])`, `b = np.array([4, 0, 2])`, `x = np.linalg.solve(A, b)`.\n\nSet up $[A \\mid \\mathbf{b}]$, row reduce to reduced echelon form, and determine $(x_1, x_2, x_3)$.',
    wiseFlowFormatHint: 'Three integers between 0 and 99',
    finalAnswer: '$x_1 = 0,\\; x_2 = 6,\\; x_3 = 2$',
    steps: [
      {
        title: 'Pack the equations into an augmented matrix',
        content:
          'Put `0` wherever a variable is missing (notice row 1 has no $x_2$, rows 2–3 have no $x_1$):\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 1 & -3 & 0 \\\\ 0 & 2 & -5 & 2 \\end{array}\\right]$$',
      },
      {
        title: 'Clear the 2 in row 3, col 2 ($r_3 \\to r_3 - 2r_2$)',
        content:
          'Subtract $2 \\times \\text{Row 2}$ from Row 3: `[0, 2, -5 | 2] - [0, 2, -6 | 0] = [0, 0, 1 | 2]`.\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 2 & 4 \\\\ 0 & 1 & -3 & 0 \\\\ 0 & 0 & 1 & 2 \\end{array}\\right]$$ Look! Row 3 already says **$x_3 = 2$**.',
      },
      {
        title: 'Clean upward to RREF ($r_2 \\to r_2 + 3r_3$, $r_1 \\to r_1 - 2r_3$)',
        content:
          '- Row 2: `[0, 1, -3 | 0] + [0, 0, 3 | 6] = [0, 1, 0 | 6]` $\\implies x_2 = 6$.\n- Row 1: `[1, 0, 2 | 4] - [0, 0, 2 | 4] = [1, 0, 0 | 0]` $\\implies x_1 = 0$.\nAnswer: $x_1 = 0,\\; x_2 = 6,\\; x_3 = 2$.',
      },
    ],
    tags: ['rref', 'gaussian-elimination', 'numpy'],
  },
  {
    id: 'q29',
    examQuestionNumber: '29 of 33',
    sessionId: 's08',
    day: 4,
    title: 'Parametric Vector Form from Augmented Matrix',
    difficulty: 'Hard',
    images: [
      { filename: '7ad18a99-e092-4c1f-98b3-13a728f2f3e5.jpg', label: 'Q29 Screenshot' },
    ],
    prompt:
      'The augmented matrix of a linear system in $x_1, x_2, x_3$ is:\n$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\\\ 2 & 5 & 1 & 12 \\end{array}\\right]$$\nThe system has infinitely many solutions with $x_3$ as a free variable. Row reduce to RREF and write the solution set in parametric vector form (note the pre-printed minus sign on $-v_1$):\n\n$$\\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} p_1 \\\\ p_2 \\\\ p_3 \\end{bmatrix} + x_3 \\begin{bmatrix} -v_1 \\\\ v_2 \\\\ v_3 \\end{bmatrix}$$',
    wiseFlowFormatHint: 'Non-negative integers between 0 and 99 (minus sign on -v_1 is pre-printed!)',
    finalAnswer: '$p_1 = 1,\\; p_2 = 2,\\; p_3 = 0,\\; v_1 = 3,\\; v_2 = 1,\\; v_3 = 1$',
    steps: [
      {
        title: 'Zero out the 2 under the first pivot ($r_2 \\to r_2 - 2r_1$)',
        content:
          'Subtract $2\\times$ Row 1 from Row 2: `[2, 5, 1 | 12] - [2, 4, 2 | 10] = [0, 1, -1 | 2]`.\n$$\\left[\\begin{array}{ccc|c} 1 & 2 & 1 & 5 \\\\ 0 & 1 & -1 & 2 \\end{array}\\right]$$',
      },
      {
        title: 'Zero out the 2 above the second pivot ($r_1 \\to r_1 - 2r_2$)',
        content:
          'Subtract $2\\times$ Row 2 from Row 1: `[1, 2, 1 | 5] - [0, 2, -2 | 4] = [1, 0, 3 | 1]`.\n$$\\left[\\begin{array}{ccc|c} 1 & 0 & 3 & 1 \\\\ 0 & 1 & -1 & 2 \\end{array}\\right]$$',
      },
      {
        title: 'Turn both rows back into equations and solve for x₁, x₂',
        content:
          '- Row 1 says $x_1 + 3x_3 = 1 \\implies x_1 = 1 - 3x_3$\n- Row 2 says $x_2 - 1x_3 = 2 \\implies x_2 = 2 + 1x_3$\n- Free variable: $x_3 = 0 + 1x_3$',
      },
      {
        title: 'Split into constant vector + x₃ × direction vector',
        content:
          '$$\\begin{bmatrix} x_1 \\\\ x_2 \\\\ x_3 \\end{bmatrix} = \\begin{bmatrix} 1 \\\\ 2 \\\\ 0 \\end{bmatrix} + x_3 \\begin{bmatrix} -3 \\\\ 1 \\\\ 1 \\end{bmatrix}$$ Because the `-` in `-v₁` is pre-printed, type $p_1=1, p_2=2, p_3=0, v_1=3, v_2=1, v_3=1$.',
      },
    ],
    tags: ['parametric-vector-form', 'rref', 'free-variables'],
  },

  // ================= DAY 5: SESSIONS 09 & 10 =================
  {
    id: 'q26',
    examQuestionNumber: '26 of 33',
    sessionId: 's09',
    day: 5,
    title: 'Matrix Product C = A Bᵀ (NumPy Code Trace)',
    difficulty: 'Medium',
    images: [
      { filename: '66042cec-482b-4a4f-94b2-6f78e1e7d612.jpg', label: 'Q26 Screenshot' },
    ],
    prompt:
      'Consider the following Python code (`@` is matrix product and `B.T` is $B^T$):\n```python\nimport numpy as np\nA = np.array([[1, 2, 0], [3, -1, 2]])\nB = np.array([[2, 1, 1], [0, 1, 3]])\nC = A @ B.T\n```\nDetermine the $2\\times 2$ matrix $C = AB^T$ computed by the code.',
    wiseFlowFormatHint: 'Four integers between 0 and 99 for c₁₁, c₁₂, c₂₁, c₂₂',
    finalAnswer: '$C = \\begin{bmatrix} 4 & 2 \\\\ 7 & 5 \\end{bmatrix}$ ($c_{11}=4, c_{12}=2, c_{21}=7, c_{22}=5$)',
    steps: [
      {
        title: 'Flip rows into columns to get $B^T$',
        content:
          'Row 1 of $B$ (`[2, 1, 1]`) becomes Column 1 of $B^T$, and Row 2 (`[0, 1, 3]`) becomes Column 2:\n$$B^T = \\begin{bmatrix} 2 & 0 \\\\ 1 & 1 \\\\ 1 & 3 \\end{bmatrix}$$',
      },
      {
        title: 'Multiply Row of A × Column of Bᵀ for each of the 4 entries',
        content:
          '- $c_{11}$ (Row 1 of $A$ · Col 1 of $B^T$): $1(2) + 2(1) + 0(1) = 2 + 2 + 0 = 4$\n- $c_{12}$ (Row 1 of $A$ · Col 2 of $B^T$): $1(0) + 2(1) + 0(3) = 0 + 2 + 0 = 2$\n- $c_{21}$ (Row 2 of $A$ · Col 1 of $B^T$): $3(2) + (-1)(1) + 2(1) = 6 - 1 + 2 = 7$\n- $c_{22}$ (Row 2 of $A$ · Col 2 of $B^T$): $3(0) + (-1)(1) + 2(3) = 0 - 1 + 6 = 5$',
      },
    ],
    tags: ['matrix-multiplication', 'transpose', 'numpy'],
  },
  {
    id: 'q27',
    examQuestionNumber: '27 of 33',
    sessionId: 's09',
    day: 5,
    title: 'Singular Parameter k & 2×2 Matrix Inverse',
    difficulty: 'Medium',
    images: [
      { filename: '550a06eb-c1a2-485c-8216-9e94a7bdde3a.jpg', label: 'Q27 Top View' },
      { filename: '1181be55-1c20-4fdb-b84e-edbb75209c98.jpg', label: 'Q27 Scrolled View (Part b)' },
    ],
    prompt:
      'Consider $A = \\begin{bmatrix} k & 6 \\\\ 2 & 4 \\end{bmatrix}$, where $k \\in \\mathbb{R}$. A program computes $A^{-1}$ with `np.linalg.inv(A)`, raising `LinAlgError: Singular matrix` if $A$ is not invertible.\n\na. For which value of $k$ is $A$ not invertible?\n\nb. Now let $k = 5$. Determine $A^{-1}$ in the form below, where $p = \\det(A)$ (all signs pre-printed, enter positive integers):\n\n$$A^{-1} = \\frac{1}{p}\\begin{bmatrix} q & -r \\\\ -s & t \\end{bmatrix}$$',
    wiseFlowFormatHint: 'Positive integers 0–99 (minus signs on -r and -s are pre-printed)',
    finalAnswer: '(a) $k = 3$; (b) $p = 8,\\; q = 4,\\; r = 6,\\; s = 2,\\; t = 5$',
    steps: [
      {
        title: 'Part (a): When is a 2×2 matrix NOT invertible (singular)?',
        content:
          'When its determinant $ad - bc$ equals $0$ (because you can’t divide by $0$ in the inverse formula!):\n$$(k)(4) - (6)(2) = 0 \\implies 4k - 12 = 0 \\implies 4k = 12 \\implies k = 3$$',
      },
      {
        title: 'Part (b): Plug in $k = 5$ and compute $\\det(A)$',
        content:
          'Now $A = \\begin{bmatrix} 5 & 6 \\\\ 2 & 4 \\end{bmatrix}$, so:\n$$p = \\det(A) = (5)(4) - (6)(2) = 20 - 12 = 8$$',
      },
      {
        title: 'Use the 2×2 inverse swap-and-negate shortcut',
        content:
          'Swap the main diagonal (`5` and `4`), put minus signs on the other two (`6` and `2`), and divide by $8$:\n$$A^{-1} = \\frac{1}{8}\\begin{bmatrix} 4 & -6 \\\\ -2 & 5 \\end{bmatrix}$$ Since `-r` and `-s` already have minus signs printed, enter positive integers: $p=8, q=4, r=6, s=2, t=5$.',
      },
    ],
    tags: ['determinant', 'matrix-inverse', 'singular-matrix'],
  },
  {
    id: 'q33',
    examQuestionNumber: '33 of 33',
    sessionId: 's09',
    day: 5,
    title: 'NumPy Matrix Indexing, Slicing, Transpose & Product',
    difficulty: 'Medium',
    images: [
      { filename: '232206db-5449-47cb-9a69-416f7211a26c.jpg', label: 'Q33 Screenshot' },
    ],
    prompt:
      'Consider the following Python code (NumPy numbers rows and columns from `0` and `@` is the matrix product):\n```python\nimport numpy as np\nM = np.array([[2, 7, 1], [5, 3, 8], [4, 6, 9]])\na = M[1, 2]\nb = M[:, 0].sum()\nc = M.T[0, 2]\ny = M @ np.array([1, 0, 1])\n```\nDetermine the values of `a`, `b`, `c`, and `y[1]`.',
    wiseFlowFormatHint: 'Four integers between 0 and 99',
    finalAnswer: '$a = 8,\\; b = 11,\\; c = 4,\\; y[1] = 13$',
    steps: [
      {
        title: 'Write $M$ as a grid with 0-based row/column labels',
        content:
          '- Row 0: `[2, 7, 1]`\n- Row 1: `[5, 3, 8]`\n- Row 2: `[4, 6, 9]`\n(Remember: columns are also labeled Col 0, Col 1, Col 2!)',
      },
      {
        title: 'Trace a, b, and c one line at a time',
        content:
          '- `a = M[1, 2]` = Row 1, Col 2 = **`8`**.\n- `b = M[:, 0].sum()` = `:` means "all rows", `0` means Col 0 (`[2, 5, 4]`). Sum $= 2 + 5 + 4 =$ **`11`**.\n- `c = M.T[0, 2]` = Transpose swaps row & col, so `M.T[0, 2]` is the same as `M[2, 0]` = Row 2, Col 0 = **`4`**.',
      },
      {
        title: 'Trace `y[1]` from `M @ [1, 0, 1]`',
        content:
          'Entry `1` of `M @ v` is Row 1 of `M` (`[5, 3, 8]`) dot-multiplied with `[1, 0, 1]`:\n$$y[1] = 5(1) + 3(0) + 8(1) = 5 + 0 + 8 = 13$$',
      },
    ],
    tags: ['numpy', 'matrix-vector-product', 'indexing'],
  },
  {
    id: 'q21a',
    examQuestionNumber: '21 of 33 (Variant A)',
    sessionId: 's10',
    day: 5,
    title: 'Derivative with Negative Power at x = 1',
    difficulty: 'Core',
    images: [
      { filename: '27a2a6bd-f5ed-49fa-b530-9497e95f3759.jpg', label: 'Q21 Variant A Screenshot' },
    ],
    prompt:
      'Given the function $f(x) = x^{-2} + 3x$. Find the derivative $f\'(x)$ and calculate its value at $x = 1$. Input only the number.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$1$',
    steps: [
      {
        title: 'Apply the Power Rule to each term',
        content:
          'Power rule: bring the exponent to the front and subtract $1$ from the exponent:\n- $x^{-2} \\to -2\\cdot x^{-2 - 1} = -2x^{-3}$\n- $3x = 3x^1 \\to 3\\cdot 1 x^{0} = 3$\nSo $f\'(x) = -2x^{-3} + 3$.',
      },
      {
        title: 'Plug in $x = 1$',
        content:
          '$1$ to any power is still $1$, so:\n$$f\'(1) = -2(1)^{-3} + 3 = -2 + 3 = 1$$',
      },
    ],
    tags: ['power-rule', 'derivatives'],
  },
  {
    id: 'q21b',
    examQuestionNumber: '21/22 of 33 (Variant B)',
    sessionId: 's10',
    day: 5,
    title: 'Quotient Rule Derivative at x = 2',
    difficulty: 'Hard',
    images: [
      { filename: '049d0387-9d47-44de-8752-7c4bb56af2bc.jpg', label: 'Q21 Variant B Screenshot' },
    ],
    prompt:
      'Given the function $f(x) = \\dfrac{x^3}{2x - 1}$. Find the derivative $f\'(x)$ and calculate its value at $x = 2$. Input the numerator in the fraction below:\n\n$$\\frac{\\square}{9}$$',
    wiseFlowFormatHint: 'Integer numerator over pre-printed denominator 9',
    finalAnswer: '$\\frac{20}{9}$ (numerator: `20`)',
    steps: [
      {
        title: 'Differentiate the top and bottom pieces separately first',
        content:
          '- Top: $u = x^3 \\implies u\' = 3x^2$\n- Bottom: $v = 2x - 1 \\implies v\' = 2$',
      },
      {
        title: 'Plug into the Quotient Rule: (u\'v − uv\') / v²',
        content:
          '$$f\'(x) = \\frac{(3x^2)(2x - 1) - (x^3)(2)}{(2x - 1)^2}$$',
      },
      {
        title: 'Plug in $x = 2$ right away (easier than expanding first!)',
        content:
          '- $3(2)^2 = 3(4) = 12$\n- $2(2) - 1 = 3$\n- $(2)^3 = 8$\nSo the numerator is $12(3) - 8(2) = 36 - 16 = \\mathbf{20}$, and the denominator is $3^2 = 9$. Answer: `20`.',
      },
    ],
    tags: ['quotient-rule', 'derivatives'],
  },
  {
    id: 'q23a',
    examQuestionNumber: '23 of 33 (Variant A)',
    sessionId: 's10',
    day: 5,
    title: 'Exponential Chain Rule Derivative at x = 0',
    difficulty: 'Core',
    images: [
      { filename: '67b4eea1-8da6-40ad-acc8-cb879287aee5.jpg', label: 'Q23 Variant A Screenshot' },
    ],
    prompt:
      'Given the function $f(x) = e^{2x}$. Find the derivative $f\'(x)$ and calculate its value at $x = 0$. Input only the number.',
    wiseFlowFormatHint: 'Single integer',
    finalAnswer: '$2$',
    steps: [
      {
        title: 'Apply the Chain Rule to $e^{\\text{stuff}}$',
        content:
          'Rule: the derivative of $e^{\\text{stuff}}$ is $e^{\\text{stuff}} \\times (\\text{stuff})\'$.\nHere $\\text{stuff} = 2x$, whose derivative is $2$, so:\n$$f\'(x) = e^{2x} \\cdot 2 = 2e^{2x}$$',
      },
      {
        title: 'Plug in $x = 0$',
        content:
          'Remember: anything to the power $0$ equals **$1$** ($e^0 = 1$). So $f\'(0) = 2\\cdot e^0 = 2\\cdot 1 = 2$.',
      },
    ],
    tags: ['exponential-derivative', 'chain-rule'],
  },

  // ================= DAY 6: SESSIONS 11 & 12 =================
  {
    id: 'q23b',
    examQuestionNumber: '23/24 of 33 (Variant B)',
    sessionId: 's11',
    day: 6,
    title: 'Evaluate Multivariable Gradient ∇f(1, 2)',
    difficulty: 'Core',
    images: [
      { filename: '1e118bc9-21db-4956-83b4-a1e3f29673c7.jpg', label: 'Q23 Variant B Screenshot' },
    ],
    prompt:
      'Let $f(x, y) = 3x^2 + 4xy - y^2$. Evaluate the gradient $\\nabla f(1, 2)$:\n\n$$\\nabla f(1, 2) = (\\square,\\; \\square)$$',
    wiseFlowFormatHint: 'Two integers',
    finalAnswer: '$\\nabla f(1, 2) = (14, 0)$',
    steps: [
      {
        title: 'Step 1: Find $\\frac{\\partial f}{\\partial x}$ (pretend $y$ is a frozen constant number!)',
        content:
          'Look at $3x^2 + 4xy - y^2$ while pretending $y$ is just a plain number:\n- $3x^2 \\to 6x$\n- $4xy = (4y)\\cdot x \\to 4y$\n- $-y^2$ has no $x$ in it at all, so its derivative is $0$\nThus $\\frac{\\partial f}{\\partial x} = 6x + 4y$.',
      },
      {
        title: 'Step 2: Find $\\frac{\\partial f}{\\partial y}$ (now pretend $x$ is frozen!)',
        content:
          '- $3x^2$ has no $y$, so its derivative is $0$\n- $4xy = (4x)\\cdot y \\to 4x$\n- $-y^2 \\to -2y$\nThus $\\frac{\\partial f}{\\partial y} = 4x - 2y$.',
      },
      {
        title: 'Step 3: Plug in $x = 1, y = 2$',
        content:
          '- First slot: $6(1) + 4(2) = 6 + 8 = 14$\n- Second slot: $4(1) - 2(2) = 4 - 4 = 0$\nSo $\\nabla f(1, 2) = (14, 0)$.',
      },
    ],
    tags: ['partial-derivatives', 'gradient'],
  },
  {
    id: 'q24',
    examQuestionNumber: '24 of 33',
    sessionId: 's11',
    day: 6,
    title: 'Loss Gradient & One Gradient Descent Step',
    difficulty: 'Medium',
    images: [
      { filename: 'bc9a6328-17f8-4531-901d-68fabea1455b.jpg', label: 'Q24 Screenshot' },
    ],
    prompt:
      'Given a loss function $L(w_1, w_2) = w_1^2 + 2w_2^2$, you are at $(w_1, w_2) = (2, 1)$ with learning rate $\\eta = 0.1$.\n\na. Compute the gradient $\\nabla L(2, 1)$.\n\nb. Compute the updated parameters after one gradient descent step. State answers as integers or decimals with at most one decimal place (use `.` separator).',
    wiseFlowFormatHint: 'Integers or 1-decimal numbers with dot separator',
    finalAnswer: '(a) $\\nabla L(2, 1) = (4, 4)$; (b) Updated $(w_1, w_2) = (1.6, 0.6)$',
    steps: [
      {
        title: 'Part (a): Find both slopes and plug in (2, 1)',
        content:
          '- Freeze $w_2$: $\\frac{\\partial L}{\\partial w_1} = 2w_1$. At $w_1 = 2$, that’s $2(2) = 4$.\n- Freeze $w_1$: $\\frac{\\partial L}{\\partial w_2} = 4w_2$. At $w_2 = 1$, that’s $4(1) = 4$.\nSo $\\nabla L(2, 1) = (4, 4)$ (uphill direction).',
      },
      {
        title: 'Part (b): Walk DOWNHILL by subtracting η × gradient',
        content:
          'To lower the loss, subtract $0.1 \\times (4, 4) = (0.4, 0.4)$ from your current position $(2, 1)$:\n- New $w_1 = 2 - 0.1(4) = 2 - 0.4 = 1.6$\n- New $w_2 = 1 - 0.1(4) = 1 - 0.4 = 0.6$\nUpdated parameters: `(1.6, 0.6)`.',
      },
    ],
    tags: ['gradient-descent', 'optimization', 'partial-derivatives'],
  },
];
