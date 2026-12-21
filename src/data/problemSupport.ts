export interface ProblemSupportInfo {
  hints: string[];
  helpText: string;
}

export const PROBLEM_SUPPORT: Record<string, ProblemSupportInfo> = {
  q01: {
    hints: [
      'Recall the translation rule: $b^y = x \\iff \\log_b(x) = y$.',
      'In $2^6 = 64$, the base is $2$ (that goes in the subscript of $\\log$), and the exponent is $6$ (that goes alone on the left!).',
    ],
    helpText:
      'Think of $\\log_b(x)$ as asking *"What exponent do I put on $b$ to get $x$?"* Here the base is $2$, the result is $64$, and the exponent is $6$. Just place each number into $\\text{exponent} = \\log_{\\text{base}}(\\text{result})$.',
  },
  q02: {
    hints: [
      'Look at where the red curve crosses the horizontal $x$-axis ($y = 0$). It crosses right at $x = 4$.',
      'For ANY base, $\\log(\\text{something}) = 0$ ONLY when $\\text{something} = 1$! So plug $x = 4$ into $\\frac{2x+1}{\\square}$ and set it equal to $1$.',
    ],
    helpText:
      'Whenever you see a graph of a log function, the easiest point to use is the **$x$-intercept** (where the height is $0$). Since $\\log(1) = 0$, whatever is inside the parentheses must equal $1$ at $x = 4$. Solve $\\frac{2(4)+1}{\\square} = 1$.',
  },
  q03: {
    hints: [
      'Start by undoing the $+ 7$ on the outside: subtract $7$ from both sides of the equation.',
      'Next, undo the $\\div 2$ by multiplying both sides by $2$, leaving $\\sqrt{x + 4} = 6$. Now square both sides!',
    ],
    helpText:
      'Solving an equation is like unwrapping a gift from the **outside in**. Outside the square root we have $\\div 2$ and $+ 7$. Undo $+ 7$ first (subtract $7$), undo $\\div 2$ second (multiply by $2$), then square both sides to remove $\\sqrt{\\phantom{x}}$.',
  },
  q04: {
    hints: [
      'A number is excluded from the domain if it makes ANY denominator (bottom of a fraction) equal to $0$.',
      'Check all three denominators separately: $x^2 - 9 = 0$, $x - 4 = 0$, and $x^2 - 1 = 0$. Remember $x^2 = 9$ has TWO answers ($+3$ and $-3$)!',
    ],
    helpText:
      'For fraction functions, the ONLY rule you need to worry about is: **never divide by zero**. Set each of the three denominators equal to $0$ and solve for $x$. Put the two $\\pm$ pairs in ascending order (`1`, then `3`), and `4` in the last box.',
  },
  q05: {
    hints: [
      'Count the 9 bits of `101010110` from **right to left**, starting at $2^0$ on the far right.',
      'Write out all powers: $2^8\\, 2^7\\, 2^6\\, 2^5\\, 2^4\\, 2^3\\, 2^2\\, 2^1\\, 2^0$ directly above the bits `1 0 1 0 1 0 1 1 0`.',
    ],
    helpText:
      'Binary works just like base 10, except each column is a power of $2$ starting with $2^0$ on the far right. Note that the question skipped the $2^5$ and $2^3$ terms because their bits are `0`—just fill in the bits for $2^7, 2^4, 2^1, 2^0$.',
  },
  q06: {
    hints: [
      'Look VERY closely at the exponents in the question—they are scrambled out of order ($16^{\\square}$, $16^1$, $16^3$, $16^2$)!',
      'In $1687_{16}$ from right to left: `7` is in the $16^0$ place, `8` is in the $16^1$ place, `6` is in the $16^2$ place, `1` is in the $16^3$ place.',
    ],
    helpText:
      'Every digit in a 4-digit hex number multiplies a power of $16$: leftmost is $16^3$, then $16^2$, then $16^1$, and rightmost is $16^0$. Match each digit `1, 6, 8, 7` to its matching power in the scrambled expression.',
  },
  q07: {
    hints: [
      'Convert both numbers into normal base-10 numbers first, then multiply them.',
      'In binary, `110` has place values `4, 2, 1`. In hex, `A` is the first letter after `9` (`10`).',
    ],
    helpText:
      'Because the question asks for the answer in decimal, you don’t need to multiply in binary or hex! Just translate $110_2$ to decimal, translate $A_{16}$ to decimal, and multiply those two normal numbers.',
  },
  q08a: {
    hints: [
      'You only need the final answer in decimal, so convert $1101_2$ and $111_2$ to decimal first!',
      '$1101_2 = 8 + 4 + 0 + 1 = 13$, and $111_2 = 4 + 2 + 1 = 7$. Now multiply $13 \\times 7$.',
    ],
    helpText:
      'Whenever a question gives binary numbers and asks for a **decimal** answer, the fastest & safest method is: convert each binary number into normal decimal ($2^0=1, 2^1=2, 2^2=4, 2^3=8$), then multiply normally.',
  },
  q08b: {
    hints: [
      'Don’t convert this 16-bit number to decimal! Use the 4-bit nibble shortcut: split `1101101111110101` into 4 chunks of 4 bits.',
      'From left to right (16 bits divides cleanly into 4 groups of 4): `1101 | 1011 | 1111 | 0101`. Convert each 4-bit chunk to 0–15, using `A=10..F=15`.',
    ],
    helpText:
      'Every 4 binary bits equal exactly 1 hex digit! Each 4-bit chunk has weights `8, 4, 2, 1`. Add the weights where there is a `1`. If the chunk adds to $10$–$15$, use `A=10, B=11, C=12, D=13, E=14, F=15`.',
  },
  q09: {
    hints: [
      'Break $(A \\cup B) - (A^c \\cup C)$ into two helper columns: Column 1 = $A \\cup B$, Column 2 = $A^c \\cup C$.',
      'Remember $X - Y$ equals `1` ONLY when $X = 1$ AND $Y = 0$! (If $Y = 1$, it gets subtracted away to `0`.)',
      'Once you fill all 8 rows, read the 8 bits from top to bottom as one binary number (e.g. `00001010`) and convert to decimal.',
    ],
    helpText:
      'Take it one row at a time (`0` = not in set, `1` = in set). First check if the item is in $A \\cup B$ (either $A=1$ or $B=1$). Next check if it is in $A^c \\cup C$ (either $A=0$ or $C=1$). Finally, keep `1` ONLY if the first is `1` and the second is `0`.',
  },
  q11: {
    hints: [
      '$A \\cup B$ means "has environmental toxin OR has DNA defects (or both)".',
      'Don’t double-count the 156 fish that have BOTH! Either add the 3 "Yes" cells ($156 + 7 + 5$), or compute $|A| + |B| - |A \\cap B|$.',
    ],
    helpText:
      'Look at the $2\\times 2$ core of the table: only the bottom-right cell (`132`) has **neither** toxin nor DNA defects. Everyone else (all other 3 cells) is in $A \\cup B$! You can simply do $300 - 132$, or $161 + 163 - 156$.',
  },
  q12: {
    hints: [
      'Look carefully at circle $B$ sitting *inside* circle $A$! That means everything in $B$ (`1, 2, 3, 4`) is ALSO inside $A$.',
      'Count $|A|$ (all 14 numbers `1..14`) and count $|B \\cup C|$ ($4 + 3 = 7$). Then multiply $|A| \\times |B \\cup C|$.',
    ],
    helpText:
      'Two steps here: (1) Remember that nested circles mean $B$’s elements belong to $A$ too, so $|A| = 14$. (2) The Cartesian product $X \\times Y$ pairs every item in $X$ with every item in $Y$, so its size is $|X| \\times |Y|$.',
  },
  q13: {
    hints: [
      'First gather everything in $A \\cup B$ (everything inside circle $A$ or circle $B$).',
      'Now cross out any letter that sits inside circle $C$ (`g, h, i, j, k`). Count how many letters are left!',
    ],
    helpText:
      '$(A \\cup B) - C$ literally means: *"Take all letters inside circles $A$ and $B$, then erase anything that touches circle $C$."* Just count the letters sitting in the top part of $A$ and $B$ outside $C$.',
  },
  q14a: {
    hints: [
      'How many choices do you have for the 1st digit? Since `0` through `9` are all allowed, that’s 10 choices.',
      'Since digits CAN repeat ("appear more than once"), every single one of the 5 slots has 10 choices. Multiply them!',
    ],
    helpText:
      'Use the Multiplication Rule: draw 5 blank slots for the 5 digits. Write `10` in each slot (digits `0–9`, repeats allowed), then multiply $10 \\times 10 \\times 10 \\times 10 \\times 10$.',
  },
  q16: {
    hints: [
      'For ONE validation to pass, **at least one** of its two tests must pass. Use the opposite trick: $P(\\text{pass}) = 1 - P(\\text{both fail})$.',
      'For Validation 1: $P(\\text{fail 1}) = 1 - 0.8 = 0.2$, $P(\\text{fail 2}) = 1 - 0.7 = 0.3$. Both fail $= 0.2 \\times 0.3 = 0.06$, so $P(V_1) = 0.94$. Do the same for $V_2$ and $V_3$.',
      'Now ALL THREE validations must pass, so multiply $P(V_1) \\times P(V_2) \\times P(V_3)$ without rounding until the end!',
    ],
    helpText:
      'Break this into 2 layers: (1) Inside each validation, it’s an **OR** ("at least one test passes"), so use $1 - (1 - p_1)(1 - p_2)$. (2) Across the 3 validations, it’s an **AND** ("all three pass"), so multiply the 3 validation probabilities together!',
  },
  q14b: {
    hints: [
      'Pretend there are 100 students! Then 30 get 12 in MSE, 30 get 12 in PRO1, and 70 do NOT get 12 in PRO1.',
      'Of the 30 who got 12 in PRO1, 40% ($0.4 \\times 30 = 12$) also got 12 in MSE. Subtract those 12 from the 30 MSE-12 students to find how many MSE-12 students are in the remaining 70!',
    ],
    helpText:
      'Whenever decimals like `0.3` and `0.4` feel confusing, multiply everything by `100` people! Find how many got 12 in BOTH (`0.4 × 30 = 12`), subtract from the total MSE-12 group (`30 - 12 = 18`), and divide by the "not 12 in PRO1" group (`70`).',
  },
  q15: {
    hints: [
      'Watch out for the word **"NO"**! 25% have **no** health issues $\\implies 75\\%$ **do** have health issues.',
      'Split into the two groups: $0.70 \\times 0.75$ (regular doctor) $+\\; 0.30 \\times 0.95$ (remaining 30%).',
    ],
    helpText:
      'Draw two branches: Branch 1 is 70% of Danes (where $100\\% - 25\\% = 75\\%$ have health issues). Branch 2 is the remaining 30% (where $100\\% - 5\\% = 95\\%$ have health issues). Multiply along each branch and add them together!',
  },
  q18: {
    hints: [
      '"Given it does not have DNA defects" means ONLY look at the `DNA defects = No` row (total = $137$). Ignore the rest of the table!',
      'In that row, $5$ fish have environmental toxin (`Yes`). Divide $5 / 137$ and round to 3 decimal places.',
    ],
    helpText:
      'Conditional probability from a table is super direct: whatever comes AFTER **"given"** picks your row or column. Here "does not have DNA defects" picks Row 2 (total $137$). Just take `5 / 137`.',
  },
  q30: {
    hints: [
      'For the median, **SORT** `4, 8, 6, 5, 3, 10` first! Since there are 6 numbers, average the 3rd and 4th values.',
      'For sample variance $s^2$: find each difference $(x_i - \\bar{x})$, square them, add them up, and divide by **$n - 1 = 5$** (NOT $6$!).',
      'In NumPy, `np.var(x)` divides by $n$, so you need `ddof=1` for sample variance.',
    ],
    helpText:
      'Three quick steps: (1) Mean = sum / 6. (2) Median = sort first, average the middle two numbers. (3) Sample variance $s^2$ = sum of squared distances from the mean, divided by $n - 1 = 5$. Remember `ddof=1` in NumPy!',
  },
  q31: {
    hints: [
      'First, sort all 10 numbers smallest to largest: `120, 135, 140, 150, 155, 160, 170, 180, 190, 390`.',
      'Split into the lower 5 numbers and upper 5 numbers. $Q_1$ is the middle of the lower 5; $Q_3$ is the middle of the upper 5.',
      'Compute $IQR = Q_3 - Q_1$, then upper fence $= Q_3 + 1.5 \\cdot IQR$. Count how many numbers in the list are bigger than that fence.',
    ],
    helpText:
      'Do NOT compute $Q_1$ or $Q_3$ before sorting! Once sorted into 10 numbers, split cleanly into 5 lower and 5 upper. Find the middle of each half, compute $IQR = Q_3 - Q_1$, and check the fences $[Q_1 - 1.5\\cdot IQR,\\; Q_3 + 1.5\\cdot IQR]$.',
  },
  q32: {
    hints: [
      'For service B (`60, 40, 60, 40, 50`), the mean is `50`. Compute $s_B = \\sqrt{\\frac{\\sum (x_i - 50)^2}{5 - 1}}$ (divide by $4$!).',
      'Coefficient of variation is $CV = \\frac{s}{\\bar{x}} \\times 100\\%$. Compute it for both A and B.',
      'For part (b), recall what denominator `np.std(b)` uses when you don’t specify `ddof=1`.',
    ],
    helpText:
      'Notice the pattern! Sample std dev divides by $n - 1 = 4$, giving $s_B = 10$. Then $CV$ just turns spread into a percentage of the mean ($s / \\bar{x} \\times 100\\%$). Part (b) tests the classic NumPy gotcha: `np.std` defaults to dividing by $n$ instead of $n - 1$.',
  },
  q19: {
    hints: [
      'Check the 3 instant "Dependent" shortcuts first: (1) Contains zero vector $\\mathbf{0}$? (2) More vectors than height ($p > n$)? (3) One vector is a multiple of another?',
      'Shortcuts immediately solve Sets 1, 2, 4, and 6 (all Dependent!), and Set 3 is the standard basis $I_3$ (Independent).',
      'Only Set 5 (three 3D vectors) needs row reduction to verify there is a pivot in every column.',
    ],
    helpText:
      'You don’t need heavy algebra for 5 of the 6 rows! Look for: (a) a zero vector $\\mathbf{0}$, (b) more vectors than rows (e.g. 3 vectors of height 2), or (c) one vector being a multiple of another. Any of those immediately means **Dependent**!',
  },
  q20: {
    hints: [
      'Check the 3 Echelon rules FIRST: (1) Zero rows at the bottom? (2) Pivots move strictly right as you go down? (3) Only zeros below pivots? Matrices B and D break these!',
      'Next check the 2 extra Reduced Echelon rules on the survivors (A, C, E, F): is every pivot `1`, with ONLY zeros **above** each pivot too?',
      'Careful on Matrix F: col 3 has `5` and `-2`, which is totally fine because col 3 has NO pivot!',
    ],
    helpText:
      'Test every matrix in two stages: Stage 1 ("Is it a valid staircase?") kicks out **B** (pivot jumps left) and **D** (zero row above nonzero row) as **Neither**. Stage 2 checks if there are nonzero numbers *above* any leading `1`—that separates **Echelon** (A, E) from **Reduced Echelon** (C, F).',
  },
  q28: {
    hints: [
      'Write the $3\\times 4$ augmented matrix, putting `0` for any missing variable (row 1 has $0\\cdot x_2$, rows 2–3 have $0\\cdot x_1$).',
      'Notice row 1 already has pivot `1` and zeros below it! Just do $r_3 \\to r_3 - 2r_2$ to find $x_3$ immediately.',
    ],
    helpText:
      'Row 1 is already clean in column 1! Focus on rows 2 and 3 first to eliminate $x_2$ ($r_3 - 2r_2$). Once you get $x_3 = 2$, plug it back into row 2 and row 1 (or do upward row operations) to read $x_2$ and $x_1$.',
  },
  q29: {
    hints: [
      'Step 1: Eliminate the `2` below the first pivot using $r_2 \\to r_2 - 2r_1$.',
      'Step 2: Eliminate the `2` above the second pivot using $r_1 \\to r_1 - 2r_2$.',
      'Step 3: Rewrite $x_1$ and $x_2$ in terms of $x_3$, and remember $x_3 = 0 + 1\\cdot x_3$! Watch the pre-printed minus on `-v₁`.',
    ],
    helpText:
      'Reduce all the way to RREF so the first two columns look like $\\begin{bmatrix}1 & 0\\\\ 0 & 1\\end{bmatrix}$. Then move the $x_3$ terms to the right side of the equals sign. Constants go into $\\mathbf{p}$; coefficients of $x_3$ go into the direction vector.',
  },
  q26: {
    hints: [
      'First write down $B^T$ by turning Row 1 of $B$ into Column 1, and Row 2 of $B$ into Column 2 ($B^T$ is $3\\times 2$).',
      'Now multiply $A$ ($2\\times 3$) by $B^T$ ($3\\times 2$): each entry $c_{ij}$ is (Row $i$ of $A$) dot (Column $j$ of $B^T$).',
    ],
    helpText:
      'Remember `B.T` means transpose: flip $B$’s rows into columns. Then to fill the $2\\times 2$ matrix $C$, walk across Row $i$ of $A$ and down Column $j$ of $B^T$, multiplying pairs and adding them up.',
  },
  q27: {
    hints: [
      'In part (a), a $2\\times 2$ matrix is singular (not invertible) when its determinant $ad - bc = 0$. Solve $4k - 12 = 0$.',
      'In part (b), set $k = 5$, compute $p = \\det(A) = 5(4) - 6(2)$, then swap the diagonal (`5` and `4`) and negate the off-diagonal (`6` and `2`).',
    ],
    helpText:
      'For any $2\\times 2$ matrix $\\begin{bmatrix}a & b\\\\ c & d\\end{bmatrix}$, $\\det = ad - bc$. If $\\det = 0$, no inverse exists (`LinAlgError`). Otherwise $A^{-1} = \\frac{1}{\\det}\\begin{bmatrix}d & -b\\\\ -c & a\\end{bmatrix}$. Watch the pre-printed minus signs!',
  },
  q33: {
    hints: [
      'NumPy starts counting rows and columns at **`0`**! So `M[1, 2]` means 2nd row, 3rd column.',
      '`M[:, 0]` grabs every row in column `0`. `M.T[0, 2]` is the same as `M[2, 0]`.',
      '`y[1]` is the dot product of Row `1` of `M` (`[5, 3, 8]`) with `[1, 0, 1]`.',
    ],
    helpText:
      'Label the rows `0, 1, 2` and columns `0, 1, 2` on paper first so you don’t get off-by-one! Remember `.T` swaps row and column indices, and `M @ v` takes each row of `M` dotted with `v`.',
  },
  q21a: {
    hints: [
      'Use the Power Rule on both terms: $\\frac{d}{dx}(x^{-2}) = -2x^{-3}$ and $\\frac{d}{dx}(3x) = 3$.',
      'Now plug in $x = 1$. Remember $1^{-3} = 1$!',
    ],
    helpText:
      'Apply the Power Rule ($x^n \\to n x^{n-1}$) carefully to the negative exponent: $-2 - 1 = -3$. Then substitute $x = 1$ into your derivative formula.',
  },
  q21b: {
    hints: [
      'Because $x^3$ is divided by $(2x - 1)$, you MUST use the Quotient Rule: $\\frac{u\'v - uv\'}{v^2}$.',
      'Let $u = x^3$ ($u\' = 3x^2$) and $v = 2x - 1$ ($v\' = 2$). Plug in $x = 2$ right into the numerator $u\'v - uv\'$!',
    ],
    helpText:
      'Don’t differentiate top and bottom separately! Use $(u\'v - uv\') / v^2$. Tip: you don’t even need to simplify the algebra first—just plug $x = 2$ directly into $3x^2(2x - 1) - x^3(2)$ to get the numerator!',
  },
  q23a: {
    hints: [
      'Use the Chain Rule for exponentials: $\\frac{d}{dx}(e^{g(x)}) = e^{g(x)}\\cdot g\'(x)$.',
      'Here $g(x) = 2x$, so $g\'(x) = 2$. Then plug in $x = 0$ (remember $e^0 = 1$!).',
    ],
    helpText:
      'Never use the Power Rule on $e^{2x}$! The derivative of $e^{\\text{stuff}}$ keeps $e^{\\text{stuff}}$ unchanged and multiplies by the derivative of the exponent (`2`). Finally, remember $e^0 = 1$, not $0$.',
  },
  q23b: {
    hints: [
      'For $\\frac{\\partial f}{\\partial x}$, pretend $y$ is just a plain constant number! Then $(3x^2)\'=6x$, $(4xy)\'=4y$, $(-y^2)\'=0$.',
      'For $\\frac{\\partial f}{\\partial y}$, pretend $x$ is frozen! Then plug in $(1, 2)$ into both partials.',
    ],
    helpText:
      'The gradient $\\nabla f(1, 2)$ just puts two numbers in parentheses: `(x-partial at (1,2), y-partial at (1,2))`. When differentiating w.r.t. $x$, any term without an $x$ vanishes to $0$.',
  },
  q24: {
    hints: [
      'Compute $\\frac{\\partial L}{\\partial w_1} = 2w_1$ and $\\frac{\\partial L}{\\partial w_2} = 4w_2$, then plug in $(2, 1)$ to get $\\nabla L(2, 1)$.',
      'For Gradient Descent, **SUBTRACT** $\\eta \\nabla L(2, 1) = 0.1 \\times (4, 4)$ from $(2, 1)$.',
    ],
    helpText:
      'Part (a) asks for the gradient vector at $(2, 1)$. Part (b) moves **downhill** by subtracting learning rate $\\eta = 0.1$ times that gradient from your starting point $(2, 1)$. Use dots (`.`) for decimals!',
  },
  // Warm-up problems
  w04a: {
    hints: [
      'Ask the two counting questions: Can the same person be chosen twice? (No.) Does order matter for a plain 3-person group? (No!)',
      'Because order does NOT matter, use Combinations: $\\binom{15}{3} = \\frac{15 \\times 14 \\times 13}{3 \\times 2 \\times 1}$.',
    ],
    helpText:
      'Picking a team or group where everyone has the same role means order doesn’t matter, so use $\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$. Divide by $3! = 6$ so you don’t count the same trio in different orders.',
  },
  w04b: {
    hints: [
      'List all equally likely pairs $(X_1, X_2)$ where $X_1 + X_2 = 7$: $(1,6), (2,5), \\dots, (6,1)$.',
      'There are $6 \\times 6 = 36$ total possible rolls for two dice. Count how many pairs sum to $7$ and simplify the fraction!',
    ],
    helpText:
      'Each die has $6$ sides, so two dice give $6 \\times 6 = 36$ equally likely pairs. Write out every pair that adds to $7$, divide that count by $36$, and reduce the fraction.',
  },
  w05a: {
    hints: [
      'Start with the probability you want to flip: $P(\\text{Disease} \\mid \\text{Positive}) = \\frac{P(\\text{Positive and Disease})}{P(\\text{Positive})}$.',
      'Total $P(\\text{Positive}) = P(\\text{Pos} \\mid D)P(D) + P(\\text{Pos} \\mid D^c)P(D^c) = 0.90(0.02) + 0.05(0.98)$.',
    ],
    helpText:
      'Imagine **1,000 people**: $20$ have the disease ($2\\%$), $980$ don’t. Out of the $20$ sick people, $90\\%$ ($18$) test positive. Out of the $980$ healthy people, $5\\%$ ($49$) falsely test positive! Now divide $18 / (18 + 49)$.',
  },
  w07a: {
    hints: [
      'Row 3 is $[0 \\;\\; 0 \\;\\; 0 \\mid 5]$, which translates to the equation $0x_1 + 0x_2 + 0x_3 = 5$.',
      'Can $0$ ever equal $5$? No! What does the Existence Theorem say when a matrix has `[0 0 ... 0 | b]` with $b \\neq 0$?',
    ],
    helpText:
      'Always read the bottom row of an augmented matrix as an equation! A row of zeros on the left equal to a nonzero number on the right means $0 = 5$, which is impossible—so the system has **no solution**.',
  },
  w08a: {
    hints: [
      'Compute $2\\mathbf{v}_1 + 3\\mathbf{v}_2$ coordinate by coordinate (top row, middle row, bottom row).',
      'Top: $2(1) + 3(3)$. Middle: $2(-2) + 3(0)$. Bottom: $2(4) + 3(2)$.',
    ],
    helpText:
      'A linear combination works just like normal arithmetic, repeated once for each row! Multiply every number inside $\\mathbf{v}_1$ by $2$, multiply every number inside $\\mathbf{v}_2$ by $3$, then add matching rows.',
  },
  w10a: {
    hints: [
      'If you plug $x = 2$ straight in, you get $\\frac{2 - 2}{4 - 6 + 2} = \\frac{0}{0}$ (indeterminate!).',
      'Either factor the bottom ($x^2 - 3x + 2 = (x-2)(x-1)$) and cancel $(x-2)$, OR use L’Hôpital’s Rule (differentiate top and bottom separately)!',
    ],
    helpText:
      'Whenever direct substitution gives $\\frac{0}{0}$, the top and bottom share a factor causing the zero! Factor $x^2 - 3x + 2$ into $(x-2)(x-1)$, cancel $(x-2)$, and then plug $x = 2$ into $\\frac{1}{x-1}$.',
  },
  w11a: {
    hints: [
      'First find stationary points by setting the first derivative $f\'(x) = 0$: $6 - 2x = 0 \\implies x = 3$.',
      'Next compute the second derivative $f\'\'(x) = -2$. Since $f\'\'(3) < 0$ (curves downward like a frown $\\cap$), is $x = 3$ a max or min?',
    ],
    helpText:
      'Two steps to classify a curve’s peak or valley: (1) Solve $f\'(x) = 0$ to find where the slope is flat. (2) Check the sign of $f\'\'(x)$ there: negative ($< 0$) = frown $\\cap$ = **local maximum**; positive ($> 0$) = smile $\\cup$ = **local minimum**.',
  },
  // Paper 36
  'p36-q01': {
    hints: [
      'Imagine $100$ students: $30$ get $12$ in MSE, $30$ get $12$ in SDJ1, and $70$ do **not** get $12$ in SDJ1.',
      'Of the $30$ with $12$ in SDJ1, $40\\%$ ($0.4 \\times 30 = 12$) also got $12$ in MSE. Subtract those $12$ from $30$ to see how many MSE-$12$ students are in the remaining $70$!',
    ],
    helpText:
      'Whenever decimals feel abstract, scale everything to **$100$ students**! Find how many got $12$ in **both** ($0.4 \\times 30 = 12$), subtract from the total MSE-$12$ group ($30 - 12 = 18$), and divide by the "NOT $12$ in SDJ1" group ($70$).',
  },
  'p36-q02': {
    hints: [
      'Use the translation rule: $\\text{base}^{\\text{exponent}} = \\text{result} \\iff \\text{exponent} = \\log_{\\text{base}}(\\text{result})$.',
      'In $7^2 = 49$, the base is $7$ (subscript), the exponent is $2$ (left box), and the result is $49$ (inside parentheses).',
    ],
    helpText:
      'A logarithm just asks *"What exponent goes on the base?"* Place the exponent on the left ($2$), the base in the little subscript ($7$), and the result inside ($49$).',
  },
  'p36-q04': {
    hints: [
      'In $(h \\circ g)(x) = h(g(x))$, the input $x$ goes into $g(x) = \\frac{x}{x-4}$ FIRST—so immediately ban $x = 4$ (division by zero!).',
      'Next, prevent the outer denominator $g(x) + 5$ from hitting zero: solve $\\frac{x}{x-4} + 5 = 0$.',
    ],
    helpText:
      'For a composite function $h(g(x))$, you must check **two** danger zones: (1) any $x$ that breaks the inner function $g(x)$, and (2) any $x$ whose output $g(x)$ breaks the outer function $h$.',
  },
  'p36-q05': {
    hints: [
      '"Given that there is no environmental toxin" locks you into the **Toxin: No** column (total $= 139$). Ignore the other column!',
      'In that column, $7$ fish have DNA defects. Compute $7 / 139$ and round to $2$ decimal places.',
    ],
    helpText:
      'In any contingency table, the condition after **"given"** picks one row or column. Here **Toxin: No** is Column 2 (total $139$). Divide $7 / 139 \\approx 0.0504$. Notice WiseFlow `0,0[ ]` only wants `5`.',
  },
  'p36-q06': {
    hints: [
      'Start from $P(B \\mid A) = \\frac{P(A \\cap B)}{P(A)}$ and multiply both sides by $P(A)$.',
      'Multiply $P(B \\mid A) \\cdot P(A) = 0.3 \\times 0.5$.',
    ],
    helpText:
      'Think of conditional probability as two steps: first $A$ happens ($50\\%$), and *then* $B$ happens among those ($30\\%$ of the $50\\%$). Just multiply $0.5 \\times 0.3$, then drop the `0.` for WiseFlow `0,[ ]`.',
  },
  'p36-q07': {
    hints: [
      'Out of $6 \\times 6 = 36$ pairs, it is faster to count the matching **doubles** $(1,1), \\dots, (6,6)$ ($6$ pairs) and subtract from $36$.',
      'Or roll one die at a time: whatever number the 1st die shows, $5$ out of $6$ choices on the 2nd die are different ($\\frac{5}{6}$).',
    ],
    helpText:
      'Either count $36 - 6 = 30$ non-doubles out of $36$, or notice the 2nd roll simply has a $5/6$ chance of avoiding the 1st roll’s number. Round $5/6 \\approx 0.8333$ to two decimals.',
  },
  'p36-q08': {
    hints: [
      'Event $A$ (1st roll $< 3$) means 1st roll is $1$ or $2$ ($12$ pairs out of $36$). Event $B$ (doubles) has $6$ pairs.',
      'The overlap $A \\cap B$ has only $(1,1)$ and $(2,2)$ ($2/36$). Use $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$.',
    ],
    helpText:
      'Keep the denominator at $36$ until the very end! Find $|A| = 12$, $|B| = 6$, and $|A \\cap B| = 2$. Then $P(A \\cap B) = 2/36$ and $P(A \\cup B) = (12 + 6 - 2)/36 = 16/36$.',
  },
  'p36-q09': {
    hints: [
      'Pick the $3$ distinct officer roles (Chair, Vice-Chair, Secretary) first: $15 \\times 14 \\times 13$ ways.',
      'Then pick the $2$ ordinary members from the remaining $12$ people where order does NOT matter: $\\binom{12}{2} = \\frac{12 \\times 11}{2}$.',
    ],
    helpText:
      'Split the committee into two stages: **titled roles** use permutations ($15 \\times 14 \\times 13$) because swapping Chair and Secretary makes a different board; **ordinary members** use combinations ($\\binom{12}{2}$) because order doesn’t matter. Multiply the two numbers!',
  },
  'p36-q10': {
    hints: [
      'Apply the logarithm Power Rule: $\\log(a^k) = k \\cdot \\log(a)$.',
      'Here the exponent inside the log is $66$—bring it straight out front!',
    ],
    helpText:
      'Exponents inside a logarithm jump out to the front as a multiplier: $\\log(11^{66}) = 66\\cdot\\log(11)$. No calculator needed!',
  },
  'p36-q11': {
    hints: [
      'Can "2nd roll is odd" and "both rolls are even" happen at the same time? No—they are disjoint ($P(A \\cap B) = 0$)!',
      'Count $A$ ($6 \\times 3 = 18$ out of $36$) and $B$ ($3 \\times 3 = 9$ out of $36$), then add them.',
    ],
    helpText:
      'Always check if two events overlap before using Inclusion–Exclusion. Since "both even" forces the 2nd roll to be even, it can NEVER overlap with "2nd roll odd". Just add $P(A) + P(B) = 18/36 + 9/36$.',
  },
  'p36-q12': {
    hints: [
      'Remember the Inverse Swap Rule: $\\text{Range}(f^{-1}) = \\text{Domain}(f)$!',
      'So you do NOT need to solve for $f^{-1}(x)$—just find what $x$ makes the denominator $6x - 24 = 0$ in $f(x)$.',
    ],
    helpText:
      'Because $f^{-1}$ reverses inputs and outputs, every valid input of $f$ becomes an output of $f^{-1}$. Don’t fall for the $+76$ vertical shift—just set $6x - 24 = 0$ to find the single excluded $x$!',
  },
  'p36-q13': {
    hints: [
      'A string in $A \\cap B$ has $7$ bits total AND ends in `000`: `_ _ _ _ 0 0 0`.',
      'How many bit slots remain free? Each of the first $7 - 3 = 4$ slots has $2$ choices (`0` or `1`).',
    ],
    helpText:
      'Fix the last $3$ digits to `000` and count how many choices exist for the remaining $4$ slots on the left. Multiply $2 \\times 2 \\times 2 \\times 2 = 2^4$.',
  },
  'p36-q14': {
    hints: [
      'Ignore fonts, images, and phrases—only color ($3$ options) and size ($4$ options) matter here.',
      'Compute $P(\\text{not blue}) = 2/3$ and $P(\\text{not smallest size}) = 3/4$, then multiply them because the choices are independent.',
    ],
    helpText:
      'Independent categories don’t affect each other. Multiply the fraction of allowed colors ($2/3$) by the fraction of allowed sizes ($3/4$). In WiseFlow `0,[ ]`, enter `50` for `0.50`.',
  },
  'p36-q15': {
    hints: [
      'Picture $1{,}000$ emails: $250$ are spam ($50\\% \\times 250 = 125$ have `"free"`) and $750$ are valid ($4\\% \\times 750 = 30$ have `"free"`).',
      'Out of all $30 + 125 = 155$ emails with `"free"`, divide the $30$ valid ones by $155$.',
    ],
    helpText:
      'Use the **1,000-email table** trick instead of memorizing Bayes’ formula! Count how many valid emails contain `"free"` ($30$), count how many spam emails contain `"free"` ($125$), and divide $30 / (30 + 125)$.',
  },
  'p36-q16': {
    hints: [
      'Look at where the curve crosses the $x$-axis ($y = 0$): right at $(2, 0)$.',
      'Since $\\log(\\text{inside}) = 0$ only when $\\text{inside} = 1$, plug $x = 2$ into $\\frac{3x+2}{\\square}$ and set it equal to $1$.',
    ],
    helpText:
      'Every log graph problem works the same way: find the $x$-intercept where $y = 0$, plug that $x$ into the fraction inside $\\log(\\dots)$, and set the fraction equal to $1$!',
  },
  'p36-q17': {
    hints: [
      'For each validation, use the opposite trick: $P(\\text{at least one passes}) = 1 - P(\\text{both fail}) = 1 - (1-p_1)(1-p_2)$.',
      'Compute $P(V_1) = 0.94$, $P(V_2) = 0.97$, and $P(V_3) = 0.8425$, then multiply all three WITHOUT rounding early!',
    ],
    helpText:
      'Break it into two layers: inside each validation it’s an **OR** (use $1 - \\text{both fail}$); across the three validations it’s an **AND** (multiply $P(V_1)P(V_2)P(V_3)$). Only round to 2 decimal places at the very last step!',
  },
  'p36-q18': {
    hints: [
      'Watch the word **"no"**! $40\\%$ have *no* issues means $60\\%$ ($0.60$) **do** have issues; $5\\%$ have *no* issues means $95\\%$ ($0.95$) **do** have issues.',
      'Add the two branches: $(0.60 \\times 0.60) + (0.40 \\times 0.95)$.',
    ],
    helpText:
      'Flip both "no health issues" rates ($1 - 0.40 = 0.60$ and $1 - 0.05 = 0.95$) before using the Law of Total Probability: $0.60(0.60) + 0.40(0.95)$.',
  },
  'p36-q19': {
    hints: [
      'Subtract $4x$ from both sides to get all $x$ terms on one side: $-3 = 2x - 9$.',
      'Add $9$ to both sides ($6 = 2x$), then divide by $2$.',
    ],
    helpText:
      'Move all $x$ terms to one side and plain numbers to the other side, then divide. Always plug your answer back into both sides ($4x - 3$ and $6x - 9$) to verify they match!',
  },
  'p36-q20': {
    hints: [
      'The common denominator of $(a - b)$ and $(a + b)$ is $(a - b)(a + b) = a^2 - b^2$.',
      'Rewrite $\\frac{1}{a-b} + \\frac{1}{a+b} = \\frac{a+b}{a^2-b^2} + \\frac{a-b}{a^2-b^2}$ and add the tops—notice the $b$ and $-b$ cancel!',
    ],
    helpText:
      'Cross-multiply the denominators to get $(a+b) + (a-b)$ over $a^2 - b^2$. Simplify the numerator ($2a$) and compare it to $\\frac{a}{a^2-b^2} \\cdot \\square$.',
  },
  'p36-q21': {
    hints: [
      'Convert both numbers to normal decimal first: $2A_{16} = 2(16) + 10 = 42$ and $11010_2 = 16 + 8 + 2 = 26$.',
      'Add in decimal ($42 + 26 = 68$), then write $68$ as powers of $2$ ($64 + 4$).',
    ],
    helpText:
      'Mixed-base addition is safest when you convert both to decimal first ($42 + 26 = 68$), then convert $68$ back to binary by picking powers of $2$ ($64, 32, 16, 8, 4, 2, 1$).',
  },
  'p36-q23': {
    hints: [
      'Add column by column from right to left, remembering hex carries every time a column reaches **$16$** (not $10$!).',
      'Right column: $A + 7 = 10 + 7 = 17 = 1\\times 16 + 1$ — write `1` and carry `1` to the middle column!',
    ],
    helpText:
      'In hex, $A=10$. Whenever a column adds to $16$ or more, subtract $16$, write down the remainder, and carry $1$ left. You can also double-check by converting $12A_{16}$ and $37_{16}$ to decimal!',
  },
  'p36-q24': {
    hints: [
      'Combine the conditions: $n$ must be an **even** integer with $3 < n < 18$.',
      'List them carefully starting at $4$ and stopping before $18$: $\\{4, 6, 8, 10, 12, 14, 16\\}$.',
    ],
    helpText:
      'Read strict inequalities carefully: $n > 3$ starts at $4$, and $n < 18$ stops at $16$ (do not include $18$!). Count how many even integers are in $\\{4, 6, 8, 10, 12, 14, 16\\}$.',
  },
  'p36-q25': {
    hints: [
      'First find $A \\cap B$ (letters inside BOTH circle $A$ and circle $B$): `b, g, h`.',
      'Now take the union ($\\cup$) with ALL letters inside circle $C$ (`g, h, i, j, k, l, m, n`), without counting `g` or `h` twice!',
    ],
    helpText:
      'Work inside parentheses first: find the football-shaped overlap $A \\cap B$, then combine it with every letter in circle $C$. Count unique letters carefully!',
  },
  'p36-q26': {
    hints: [
      'Check Echelon rules first: zero rows MUST be at the bottom (C fails!), and pivots must step strictly right (D fails!).',
      'For the survivors, check RREF: every pivot must be `1` with ONLY zeros **above** and below it (H has nonzero entries above pivots!).',
    ],
    helpText:
      'Remember: non-pivot columns (like col 3 in A or col 2 in E) ARE allowed to have nonzero entries! You only need `0`s above and below the **leading `1`s** (pivots).',
  },
  'p36-q27': {
    hints: [
      'Test each trap rule: (A) zero vector $\\to$ dependent; (B) $(3\\times 2)(2\\times 5) = 3\\times 5$; (C) parallel vectors span only a 1D line.',
      'On (E), a row of zeros in the coefficient matrix can still be consistent if the right-hand side is $0$ ($0 = 0$)!',
    ],
    helpText:
      'Be super strict on quantifiers: "necessarily inconsistent" means *always* inconsistent (false if $0=0$ is possible), and two parallel vectors lie on a single line through the origin, never a 2D plane.',
  },
  'p36-q28': {
    hints: [
      'With $11$ sorted numbers, the 6th value ($250$) is the median. Exclude $250$, leaving $5$ numbers below and $5$ numbers above.',
      'Find $Q_1$ (middle of lower $5$), $Q_3$ (middle of upper $5$), $IQR = Q_3 - Q_1$, then compare $1200$ against the mild fence ($Q_3 + 1.5\\cdot IQR$) and extreme fence ($Q_3 + 3\\cdot IQR$).',
    ],
    helpText:
      'Because $n=11$ is odd, exclude the middle number ($250$) before finding $Q_1$ and $Q_3$. Then check both fences: mild starts above $Q_3 + 1.5\\cdot IQR$, and extreme starts above $Q_3 + 3\\cdot IQR$.',
  },
  'p36-q29': {
    hints: [
      'Outer dimensions give product size: $(3\\times 3) \\times (3\\times 2) \\to 3\\times 2$.',
      '1-based math index $c_{21}$ means **Row 2** of $A$ (`[2, 0, 1]`) dotted with **Col 1** of $B$ (`[2, 0, 2]`).',
    ],
    helpText:
      'Do NOT confuse math’s 1-based $c_{21}$ (Row 2, Col 1) with Python’s 0-based `C[2, 1]`! Multiply Row 2 of $A$ by Col 1 of $B$ pair-by-pair and sum.',
  },
  // Paper 64
  'p64-q01': {
    hints: [
      'Set $\\frac{\\sqrt{x+3}}{4} + 8 = 9$, then subtract $8$ first and multiply by $4$ second.',
      'Square both sides of $\\sqrt{x+3} = 4$ to clear the square root.',
    ],
    helpText:
      'Unwrap the equation from the **outside in**: undo $+8$ (subtract $8$), undo $\\div 4$ (multiply by $4$), then square both sides before subtracting $3$.',
  },
  'p64-q02': {
    hints: [
      'Only the denominator $x^2 - 4$ can break the function—set $x^2 - 4 = 0$.',
      'Remember $x^2 = 4$ gives both $+2$ and $-2$, and the template `{-□, □}` already prints the minus sign!',
    ],
    helpText:
      'Set the denominator equal to $0$: $x^2 = 4 \\implies x = \\pm 2$. Watch WiseFlow’s template: since `-` is pre-printed before the first box, both boxes take `2`.',
  },
  'p64-q03': {
    hints: [
      'Can the fraction $\\frac{3}{-2x+6}$ ever equal $0$? No—because the numerator is $3 \\neq 0$!',
      'Since the fraction can never be $0$, $g(x) = \\frac{3}{-2x+6} + 4$ can never equal $0 + 4 = 4$.',
    ],
    helpText:
      'For any function $g(x) = \\frac{a}{bx+c} + d$ (with $a \\neq 0$), the fraction part can hit every number EXCEPT $0$, so $g(x)$ can hit every number EXCEPT the horizontal asymptote $d$.',
  },
  'p64-q04': {
    hints: [
      'Ignore $2^x$ and $+8$—they never break! Focus solely on $x^2 - 9x + 18 = 0$.',
      'Find two numbers that multiply to $+18$ and add to $-9$ ($-3$ and $-6$), then order the excluded roots ascending.',
    ],
    helpText:
      'Factor $x^2 - 9x + 18 = (x - 3)(x - 6) = 0$. Both roots cause division by zero, so exclude `3` and `6` in ascending order.',
  },
  'p64-q05': {
    hints: [
      '$(f \\circ g)(3)$ means $f(g(3))$: compute the inner function $g(3) = \\log_3(3)$ first.',
      'Since $3^1 = 3$, $g(3) = 1$. Now plug $1$ into $f(x) = \\frac{1}{x} + x$.',
    ],
    helpText:
      'Always work **inside-out** on function compositions: evaluate $g(3) = \\log_3(3) = 1$ first, then drop that output into $f(1)$.',
  },
  'p64-q06': {
    hints: [
      'Evaluate the inner function $g(0) = \\frac{0}{0 - 7} = 0$ first ($0$ divided by $-7$ is $0$!).',
      'Feed $0$ into $h(x) = \\frac{1}{x + 8}$ to get $\\frac{1}{8}$.',
    ],
    helpText:
      'Zero on TOP of a fraction equals $0$ (only zero on the BOTTOM is illegal). Plug $g(0) = 0$ into $h(0)$, and enter just the denominator `8` since `1/` is pre-printed.',
  },
  'p64-q07': {
    hints: [
      'List powers of $2$ up to $68$: $64, 32, 16, 8, 4, 2, 1$.',
      '$68 = 64 + 4$, so put `1` in the $64$ and $4$ spots and `0` in all the rest.',
    ],
    helpText:
      'Subtract the biggest power of $2$ that fits ($68 - 64 = 4$), mark `1` for each power used ($64$ and $4$) and `0` for every skipped power ($32, 16, 8, 2, 1$).',
  },
  'p64-q08a': {
    hints: [
      'Count the bits: `101010111010100` has **$15$** bits! Pad ONE `0` on the far LEFT so you get four 4-bit groups.',
      'Convert `0101 | 0101 | 1101 | 0100` using weights `8, 4, 2, 1` (with `13 = D`).',
    ],
    helpText:
      'Always group binary bits in 4s **from right to left**. When the bit length isn’t a multiple of $4$ ($15$ bits here), add leading `0`s on the far left—never on the right!',
  },
  'p64-q08b': {
    hints: [
      'In $1308_{16}$ from right to left: `8` $\\to 16^0$, `0` $\\to 16^1$, `3` $\\to 16^2$, `1` $\\to 16^3$.',
      'Read the scrambled template carefully: $3 \\times 16^{\\square}$ takes exponent `2`, then match the coefficients for $16^3, 16^0, 16^1$.',
    ],
    helpText:
      'Write out $1\\cdot 16^3 + 3\\cdot 16^2 + 0\\cdot 16^1 + 8\\cdot 16^0$ on scratch paper first, then match each scrambled blank in order.',
  },
  'p64-q10': {
    hints: [
      'Convert $111_2$ ($4 + 2 + 1 = 7$) and $E_{16}$ (`A=10..E=14`) to decimal first.',
      'Multiply $7 \\times 14$.',
    ],
    helpText:
      'Since the target answer is in decimal, translate both numbers into base $10$ first and multiply normally.',
  },
  'p64-q11a': {
    hints: [
      'Use the Complement Rule: $P(\\text{at least one odd}) = 1 - P(\\text{all } 3 \\text{ rolls are even})$.',
      '$P(\\text{even}) = 1/2$, so all $3$ even $= (1/2)^3 = 1/8 = 0.125$. Subtract from $1$ and round $0.875$ to 2 decimal places.',
    ],
    helpText:
      '"At least one" almost always means use $1 - P(\\text{none})$. Since each roll is even with chance $1/2$, $1 - (1/2)^3 = 7/8 = 0.875$, which rounds to `0.88`.',
  },
  'p64-q11b': {
    hints: [
      'An $11$-digit code (digits $0$–$9$, repeats allowed) has $10^{11}$ total codes.',
      '$100\\text{ million} = 10^8$. Divide $10^8 / 10^{11} = 10^{8 - 11} = 10^{-3}$.',
    ],
    helpText:
      'Count total $11$-digit strings as $10^{11}$, write $100\\text{ million}$ as $10^8$, and subtract exponents ($8 - 11 = -3$). Because the minus sign is pre-printed in $10^{-\\square}$, enter `3`.',
  },
  'p64-q13': {
    hints: [
      'Find the missing marginals first: Suburban $= 478 - 149 - 178 = 151$, Social $= 478 - 247 - 141 = 90$.',
      'For Grades, Rural $+$ Suburban $= 247 - 103 = 144$, and $S = R + 30 \\implies R = 57, S = 87$. Fill the rest by subtraction.',
      'Watch the denominators: (b) overall $478$, (c) Social row $90$, (d) Suburban column $151$. In (e), compare $57/149$ vs $247/478$.',
    ],
    helpText:
      'Build the $3\\times 3$ table from the row/column totals outward, using $R + (R+30) = 144$ to split Rural vs Suburban Grades. Then watch which subgroup sits in each denominator: joint uses $478$, conditional uses the **given** row or column total!',
  },
  'p64-q14': {
    hints: [
      'First find $P(A^c) = 1 - 0.9 = 0.1$, then compute $P(B) = (0.3)(0.9) + (0.5)(0.1) = 0.32$.',
      'Flip the conditional with Bayes: $P(A \\mid B) = \\frac{P(B \\mid A)P(A)}{P(B)} = \\frac{0.27}{0.32}$.',
    ],
    helpText:
      'Use the Law of Total Probability in (a) to combine the $A$ branch ($0.27$) and the $A^c$ branch ($0.05$). In (b), divide the $A$ branch ($0.27$) by the total $P(B) = 0.32$ and round to 4 decimal places.',
  },
  'p64-q15': {
    hints: [
      'Event $A$ (1st die odd) has $3 \\times 6 = 18$ outcomes; event $B$ (doubles) has $6$ outcomes.',
      'Only $3$ doubles start with an odd number: $(1,1), (3,3), (5,5)$, so $P(A \\cap B) = 3/36$ and $P(A \\cup B) = (18 + 6 - 3)/36 = 21/36$.',
    ],
    helpText:
      'Always subtract the overlap when finding $P(A \\cup B)$! Notice $3/36 \\approx 0.0833 \\to 0.08$ (enter `8` in `0,0[]`) and $21/36 \\approx 0.5833 \\to 0.58$ (enter `58` in `0,[]`).',
  },
  'p64-q16': {
    hints: [
      '$A = \\{1, 2, \\dots, 120\\}$, and $b \\equiv 0 \\pmod 2$ means $b$ is divisible by $2$ (even numbers).',
      'Removing every even number from $\\{1, \\dots, 120\\}$ leaves all the odd numbers $\\{1, 3, \\dots, 119\\}$.',
    ],
    helpText:
      'Read $b \\equiv 0 \\pmod 2$ as "even number". Taking $A - B$ removes all $60$ even numbers from $\\{1, \\dots, 120\\}$, leaving $60$ odd numbers.',
  },
  'p64-q17': {
    hints: [
      'Combine the conditions: $n$ must be an **even** natural number with $5 < n < 22$.',
      'List them carefully: $\\{6, 8, 10, 12, 14, 16, 18, 20\\}$ (do not include $22$!).',
    ],
    helpText:
      'Check both strict inequalities carefully: $n > 5$ starts at $6$, and $n < 22$ stops at $20$. Count the even numbers in $\\{6, 8, 10, 12, 14, 16, 18, 20\\}$.',
  },
  'p64-q18': {
    hints: [
      'Start with $C - B$: take circle $C$ (`g, h, i, j, k, l, m, n`) and erase everything in circle $B$ (`g, h, i, k`), leaving `j, l, m, n`.',
      'Now unite ($\\cup$) with everything in circle $A$ (`a, b, e, g, h, j`) without double-counting `j`.',
    ],
    helpText:
      'Compute $(C - B)$ inside the parentheses first, then combine with all letters in $A$ and count unique letters.',
  },
  'p64-q19': {
    hints: [
      'Look inside circle $B$ and keep ONLY the elements that ALSO belong to $A$ or $C$.',
      'Equivalently, take all of $B$ and remove the $B$-only outer letters `c, d, f`.',
    ],
    helpText:
      '$B \\cap (A \\cup C)$ asks which elements inside circle $B$ touch either $A$ or $C$. Count the elements in $B \\cap A$ (`b, g, h`) plus $B \\cap C$ (`g, h, i, k`), without counting `g, h` twice!',
  },
  'p64-q20': {
    hints: [
      'Remember operator precedence: $\\cap$ binds **before** $\\cup$, so read this as $\\bigl((A\\cup B)\\cap C\\bigr) \\cup \\bigl((A\\cup \\bar{B})\\cap C\\bigr)$.',
      'Notice when $C = 0$, both halves are $0$; when $C = 1$, either $B=1$ or $\\bar{B}=1$, so the result equals $C$ (`0,1,0,1,0,1,0,1`)!',
    ],
    helpText:
      'Do NOT evaluate left-to-right blindly! $\\cap$ goes before $\\cup$ just like $\\times$ goes before $+$. Once grouped cleanly, convert the 8-bit column `01010101` from binary to decimal.',
  },
  'p64-q21': {
    hints: [
      'Recall the Invertible Matrix Theorem: for an $n \\times n$ matrix, ALL full-rank statements hold together or fail together!',
      'Watch the negated traps in #2 ("linearly **dependent**") and #4 ("**not** invertible")—they contradict the IMT!',
    ],
    helpText:
      'For a square $n \\times n$ matrix, row-equivalent to $I_n$, invertible, pivots in every row, linearly independent columns/rows, spanning $\\mathbb{R}^n$, and unique solutions are ALL equivalent. Watch out for "not invertible" or "dependent" flips!',
  },
  'p64-q22': {
    hints: [
      'Look at the bottom row first: `[0 0 0 | nonzero]` means $0 = \\text{nonzero} \\implies$ **Inconsistent** (M2, M6).',
      'If there is no contradiction: a pivot in all $3$ columns $\\implies$ **Unique** (M1, M5); an all-zero bottom row `[0 0 0 | 0]` $\\implies$ free variable $\\implies$ **Infinitely many** (M3, M4).',
    ],
    helpText:
      'Since these matrices are already in echelon form, you don’t need to row-reduce! Just read the bottom row and count pivots vs variables.',
  },
  'p64-q23': {
    hints: [
      'Rewrite $\\frac{4}{x}$ as $4x^{-1}$ before using the Power Rule.',
      '$f\'(x) = -4x^{-2} = -\\frac{4}{x^2}$. Plug in $x = 2$, and watch the pre-printed minus sign in $-\\square$!',
    ],
    helpText:
      'Use $1/x = x^{-1}$ so the Power Rule applies directly: $4(-1)x^{-2} = -4/x^2$. Because WiseFlow already prints the `-` in $-\\square$, enter `1`.',
  },
  'p64-q24': {
    hints: [
      'Split the fraction first: $\\frac{x^3 + 4}{x} = x^2 + 4x^{-1}$—no Quotient Rule needed!',
      'Differentiate term by term ($2x - 4x^{-2}$) and plug in $x = 2$.',
    ],
    helpText:
      'Whenever a single term sits in the denominator, split the numerator across it first! Differentiating $x^2 + 4x^{-1}$ is much faster and safer than Quotient Rule.',
  },
  'p64-q25': {
    hints: [
      'Write $\\sqrt{4x+9} = (4x+9)^{1/2}$ and apply the Chain Rule: $\\frac{1}{2\\sqrt{4x+9}} \\cdot 4$.',
      'Simplify to $\\frac{2}{\\sqrt{4x+9}}$ and plug in $x = 4$. Remember denominator `5` is pre-printed!',
    ],
    helpText:
      'Don’t forget to multiply by the derivative of the inside ($4$) when using Chain Rule on $\\sqrt{4x+9}$! Simplify $4/2 = 2$, evaluate at $x = 4$, and enter just the numerator `2`.',
  },
  'p64-q26': {
    hints: [
      'For $\\frac{\\partial f}{\\partial x}$, freeze $y$ as a constant: $(2y^2)x \\to 2y^2$.',
      'For $\\frac{\\partial f}{\\partial y}$, freeze $x$ as a constant: $(2x)y^2 \\to 4xy$. Then plug in $(3, 1)$.',
    ],
    helpText:
      'The gradient $\\nabla f(3, 1)$ is just $(\\partial f/\\partial x,\\; \\partial f/\\partial y)$ evaluated at $x=3, y=1$. Freeze the other variable during each partial derivative!',
  },
  'p64-q27a': {
    hints: [
      'To minimize the fraction $\\frac{18}{\\sqrt{81 - x^2 - 9y^2}}$, you want the denominator to be as **large** as possible!',
      'Since $x^2 \\ge 0$ and $9y^2 \\ge 0$, the denominator hits its max ($\\sqrt{81} = 9$) at $(0, 0)$, giving $18 / 9 = 2$.',
    ],
    helpText:
      'Think in reverse for fractions: **biggest** denominator gives **smallest** value ($18/9 = 2$), and as the denominator shrinks toward $0^+$, the output shoots to $+\\infty$.',
  },
  'p64-q27b': {
    hints: [
      'Do NOT invert $A$! Take $\\det$ of both sides of $AX = BC$: $\\det(A)\\det(X) = \\det(B)\\det(C)$.',
      'Compute each $2\\times 2$ determinant ($ad - bc$): $\\det(A) = 6$, $\\det(B) = 8$, $\\det(C) = 3$.',
    ],
    helpText:
      'Use the Determinant Product Rule $\\det(AX) = \\det(A)\\det(X)$ so you only have to calculate three tiny $2\\times 2$ determinants ($ad - bc$).',
  },
  'p64-q29': {
    hints: [
      'Three vectors in $\\mathbb{R}^3$ span $\\mathbb{R}^3$ iff the $3\\times 3$ matrix $[\\mathbf{u}\\;\\mathbf{v}\\;\\mathbf{w}]$ has $3$ pivots (equivalently $\\det \\neq 0$).',
      'Row-reduce (eliminating Column 1 and Column 2) until Row 3 becomes $[0,\\; 0,\\; 3k - 15]$, then set $3k - 15 \\neq 0$.',
    ],
    helpText:
      'Pack $\\mathbf{u}, \\mathbf{v}, \\mathbf{w}$ as columns of a $3\\times 3$ matrix. Row-reduce until the bottom-right pivot is in terms of $k$, then find which value of $k$ makes that pivot collapse to $0$.',
  },
  'p64-q30': {
    hints: [
      'A square matrix is singular iff $\\det(B) = 0$. Expand $\\det(B)$ along Row 1 or Column 1 (Column 1 has a handy `0`!).',
      'Set the determinant $5 - 7a = 0$ and solve for $a$ as an irreducible fraction.',
    ],
    helpText:
      'Singular means not invertible, which always means $\\det(B) = 0$. Watch your alternating signs ($+ - +$) when expanding the $3\\times 3$ determinant!',
  },
  'p64-q31': {
    hints: [
      'Sort the $15$ measurements first: notice `98..102`, a complete gap at `103–104`, and a flat run `105..114`.',
      'Compute $\\bar{x} \\approx 106.33$, $s \\approx 5.30$, and count how many points fall inside $[101.03, 111.63]$ ($8/15 = 53.3\\%$ vs $68.3\\%$ for a normal curve).',
    ],
    helpText:
      'Check both the **Empirical Rule** ($\\approx 68\\%$ should lie within $\\bar{x} \\pm 1s$) AND the **shape** (a true bell curve peaks in the middle, whereas this dataset has a gap at $103$–$104$!).',
  },
  'p64-q32': {
    hints: [
      'Compute the mean ($75 / 15 = 5$) and sum the squared deviations ($\\sum (x_i - 5)^2 = 216$).',
      'Use **sample** std dev ($n - 1 = 14$ in the denominator, `ddof=1`): $s = \\sqrt{216/14} \\approx 3.927922$, then $CV = (s / \\bar{x}) \\times 100\\%$.',
    ],
    helpText:
      'Keep plenty of decimal precision during intermediate steps! Divide by $n - 1 = 14$ (NOT $15$) for $s$, divide by $\\bar{x} = 5$, multiply by $100$, and round to $4$ decimals.',
  },
  'p64-q33': {
    hints: [
      'Mean: add all $20$ numbers ($3107$) and divide by $20$.',
      'Median: the list is already sorted with $n = 20$ (even), so average the 10th ($70$) and 11th ($72$) values.',
    ],
    helpText:
      'Notice how extreme values like `500` and `1200` pull the **mean** way up ($155.35$), while the **median** ($71$) stays centered in the bulk of the data!',
  },
};
