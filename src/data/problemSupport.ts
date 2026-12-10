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
};
