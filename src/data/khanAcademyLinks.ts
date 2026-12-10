import { KhanLink } from '../types';

const KA = {
  domainIntro: {
    title: 'What is the domain of a function?',
    url: 'https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions/x2f8bb11595b61c86:introduction-to-the-domain-and-range-of-a-function/v/domain-of-a-function-intro',
  },
  compositions: {
    title: 'Evaluating composite functions',
    url: 'https://www.khanacademy.org/math/algebra2/x2fc7b031f3ba5967:transformations/x2fc7b031f3ba5967:compositions/v/evaluating-composite-functions',
  },
  logIntro: {
    title: 'Intro to logarithms',
    url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98359efdf:exp-log/x9e81a4f98359efdf:logarithms/a/logarithms-intro',
  },
  logUnit: {
    title: 'Logarithms unit (equations & graphs)',
    url: 'https://www.khanacademy.org/math/algebra2/x2fc7b031f3ba5967:logarithms',
  },
  solveExpLog: {
    title: 'Solving exponential equations with logarithms',
    url: 'https://www.khanacademy.org/math/algebra2/x2fc7b031f3ba5967:eq/x2fc7b031f3ba5967:solve-exp-by-taking-log/v/solving-exponential-equations-with-logarithms',
  },
  binarySystem: {
    title: 'The binary number system',
    url: 'https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:digital-information/xcae6f4a7ff015e7d:v/the-binary-number-system',
  },
  decToBin: {
    title: 'Converting decimal numbers to binary',
    url: 'https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:digital-information/xcae6f4a7ff015e7d:v/converting-decimal-numbers-to-binary',
  },
  hexNumbers: {
    title: 'Hexadecimal numbers',
    url: 'https://www.khanacademy.org/computing/computers-and-internet/xcae6f4a7ff015e7d:digital-information/xcae6f4a7ff015e7d:hexadecimal-numbers/a/hexadecimal-numbers',
  },
  setUnionIntersection: {
    title: 'Intersection and union of sets',
    url: 'https://www.khanacademy.org/math/statistics-probability/probability-library/basic-set-ops/v/intersection-and-union-of-sets',
  },
  vennAddition: {
    title: 'Venn diagrams and the addition rule',
    url: 'https://www.khanacademy.org/math/statistics-probability/probability-library/basic-set-ops/v/venn-diagrams-and-the-addition-rule',
  },
  combinationsIntro: {
    title: 'Intro to combinations',
    url: 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations/combinations-lib/v/introduction-to-combinations',
  },
  permutationsFormula: {
    title: 'Permutation formula & counting',
    url: 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations/permutation-lib/v/permutation-formula',
  },
  countingUnit: {
    title: 'Counting, permutations & combinations',
    url: 'https://www.khanacademy.org/math/statistics-probability/counting-permutations-and-combinations',
  },
  compoundIndependent: {
    title: 'Compound probability of independent events',
    url: 'https://www.khanacademy.org/math/ap-statistics/probability-ap/probability-multiplication-rule/v/compound-probability-of-independent-events',
  },
  conditionalProb: {
    title: 'Calculating conditional probability',
    url: 'https://www.khanacademy.org/math/statistics-probability/probability-library/conditional-probability-library/v/calculating-conditional-probability',
  },
  bayesVisual: {
    title: "Bayes' Theorem visualized",
    url: 'https://www.khanacademy.org/math/ap-statistics/probability-ap/stats-conditional-probability/v/bayes-theorem-visualized',
  },
  spreadVarStd: {
    title: 'Range, variance & standard deviation',
    url: 'https://www.khanacademy.org/math/probability/descriptive-statistics/variance_std_deviation/v/range-variance-and-standard-deviation',
  },
  sampleVariance: {
    title: 'Sample variance (dividing by n - 1)',
    url: 'https://www.khanacademy.org/math/ap-statistics/summarizing-quantitative-data-ap/measuring-spread-quantitative/v/sample-variance',
  },
  iqrOutliers: {
    title: 'Identifying outliers with the 1.5×IQR rule',
    url: 'https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data/box-plots-qa/a/identifying-outliers-with-the-15iqr-rule',
  },
  rref: {
    title: 'Matrices: Reduced row echelon form',
    url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces/matrices-elimination/v/matrices-reduced-row-echelon-form-1',
  },
  linearComboSpan: {
    title: 'Linear combinations and span',
    url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces/linear-combinations-and-spans/v/linear-combinations-and-span',
  },
  parametricLines: {
    title: 'Parametric representations of lines',
    url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces/vectors/v/parametric-representations-of-lines',
  },
  linearIndependence: {
    title: 'Introduction to linear independence',
    url: 'https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces/linear-independence/v/introduction-to-linear-independence',
  },
  matrixMultiply: {
    title: 'Multiplying a matrix by a matrix',
    url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:matrices/x9e81a4f98389efdf:multiplying-matrices-by-matrices/v/multiplying-a-matrix-by-a-matrix',
  },
  matrixTranspose: {
    title: 'Transpose of a matrix',
    url: 'https://www.khanacademy.org/math/linear-algebra/matrix-transformations/matrix-transpose/v/linear-algebra-transpose-of-a-matrix',
  },
  inverse2x2: {
    title: 'Formula for a 2×2 matrix inverse',
    url: 'https://www.khanacademy.org/math/linear-algebra/matrix-transformations/inverse-of-matrices/v/linear-algebra-formula-for-2x2-inverse',
  },
  inverse2x2Precalc: {
    title: 'Inverse of a 2×2 matrix (examples)',
    url: 'https://www.khanacademy.org/math/precalculus/x9e81a4f98389efdf:matrices/x9e81a4f98389efdf:practice-finding-inverses-of-2x2-matrices/v/inverse-of-a-2x2-matrix',
  },
  limitsFactoring: {
    title: 'Limits by factoring',
    url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-limits-new/ab-1-6/v/limit-by-factoring',
  },
  powerRule: {
    title: 'Power rule',
    url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-derivative-rules/ab-power-rule/v/power-rule',
  },
  quotientRule: {
    title: 'Quotient rule',
    url: 'https://www.khanacademy.org/math/differential-calculus/taking-derivatives/product_rule/v/quotient-rule',
  },
  chainRule: {
    title: 'The chain rule',
    url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-2-new/ab-3-1a/v/the-chain-rule',
  },
  expDerivative: {
    title: 'Differentiating exponential functions',
    url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-derivatives-advanced/ab-diff-exp/v/exponential-functions-differentiation-intro',
  },
  partialDerivatives: {
    title: 'Introduction to partial derivatives',
    url: 'https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/partial-derivatives-and-tables/v/introduction-to-partial-derivatives',
  },
  gradient: {
    title: 'The gradient vector',
    url: 'https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/gradient-and-directional-derivatives/v/gradient',
  },
  secondDerivativeTest: {
    title: 'Second derivative test (max vs min)',
    url: 'https://www.khanacademy.org/math/ap-calculus-ab/ab-diff-analytical-applications-new/ab-5-7/v/second-derivative-test',
  },
};

export const SESSION_KHAN_LINKS: Record<string, KhanLink[]> = {
  s01: [KA.domainIntro, KA.compositions, KA.logIntro, KA.solveExpLog],
  s02: [KA.binarySystem, KA.decToBin, KA.hexNumbers],
  s03: [KA.setUnionIntersection, KA.vennAddition],
  s04: [KA.combinationsIntro, KA.permutationsFormula, KA.compoundIndependent],
  s05: [KA.conditionalProb, KA.bayesVisual],
  s06: [KA.spreadVarStd, KA.sampleVariance, KA.iqrOutliers],
  s07: [KA.rref],
  s08: [KA.linearComboSpan, KA.parametricLines, KA.linearIndependence],
  s09: [KA.matrixMultiply, KA.matrixTranspose, KA.inverse2x2],
  s10: [KA.limitsFactoring, KA.powerRule, KA.quotientRule, KA.chainRule, KA.expDerivative],
  s11: [KA.partialDerivatives, KA.gradient, KA.secondDerivativeTest],
  s12: [KA.countingUnit, KA.logUnit],
};

export const PROBLEM_KHAN_LINKS: Record<string, KhanLink[]> = {
  q01: [KA.logIntro, KA.solveExpLog],
  q02: [KA.logIntro, KA.logUnit],
  q03: [KA.domainIntro],
  q04: [KA.domainIntro],
  q05: [KA.binarySystem, KA.decToBin],
  q06: [KA.hexNumbers],
  q07: [KA.binarySystem, KA.hexNumbers],
  q08a: [KA.binarySystem],
  q08b: [KA.binarySystem, KA.hexNumbers],
  q09: [KA.setUnionIntersection, KA.binarySystem],
  q11: [KA.vennAddition, KA.setUnionIntersection],
  q12: [KA.setUnionIntersection, KA.vennAddition],
  q13: [KA.vennAddition, KA.setUnionIntersection],
  q14a: [KA.countingUnit, KA.permutationsFormula],
  q16: [KA.compoundIndependent],
  q14b: [KA.conditionalProb],
  q15: [KA.bayesVisual, KA.conditionalProb],
  q18: [KA.conditionalProb],
  q30: [KA.sampleVariance, KA.spreadVarStd],
  q31: [KA.iqrOutliers],
  q32: [KA.sampleVariance, KA.spreadVarStd],
  q19: [KA.linearIndependence],
  q20: [KA.rref],
  q28: [KA.rref],
  q29: [KA.rref, KA.parametricLines],
  q26: [KA.matrixMultiply, KA.matrixTranspose],
  q27: [KA.inverse2x2, KA.inverse2x2Precalc],
  q33: [KA.matrixTranspose, KA.matrixMultiply],
  q21a: [KA.powerRule],
  q21b: [KA.quotientRule],
  q23a: [KA.expDerivative, KA.chainRule],
  q23b: [KA.partialDerivatives, KA.gradient],
  q24: [KA.gradient, KA.partialDerivatives],
  w04a: [KA.combinationsIntro],
  w04b: [KA.countingUnit],
  w05a: [KA.bayesVisual, KA.conditionalProb],
  w07a: [KA.rref],
  w08a: [KA.linearComboSpan],
  w10a: [KA.limitsFactoring],
  w11a: [KA.secondDerivativeTest],
};
