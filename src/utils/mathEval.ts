type Token =
  | { type: 'num'; val: number }
  | { type: 'id'; name: string }
  | { type: 'op'; ch: string };

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) {
    throw new Error('Factorial needs a non-negative integer ≤ 170');
  }
  let res = 1;
  for (let i = 2; i <= n; i++) res *= i;
  return res;
}

function nPr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('Invalid n, r for permutation');
  }
  let res = 1;
  for (let i = 0; i < r; i++) res *= n - i;
  return res;
}

function nCr(n: number, r: number): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || n < 0 || r < 0 || r > n) {
    throw new Error('Invalid n, r for combination');
  }
  const k = Math.min(r, n - r);
  let res = 1;
  for (let i = 1; i <= k; i++) {
    res = (res * (n - k + i)) / i;
  }
  return Math.round(res);
}

function tokenize(expr: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const s = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  while (i < s.length) {
    const ch = s[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }
    if (/[0-9.]/.test(ch)) {
      let numStr = '';
      let dots = 0;
      while (i < s.length && /[0-9.]/.test(s[i])) {
        if (s[i] === '.') dots++;
        numStr += s[i];
        i++;
      }
      if (dots > 1 || numStr === '.') throw new Error('Invalid number');
      tokens.push({ type: 'num', val: Number(numStr) });
      continue;
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let id = '';
      while (i < s.length && /[a-zA-Z0-9_]/.test(s[i])) {
        id += s[i];
        i++;
      }
      tokens.push({ type: 'id', name: id.toLowerCase() });
      continue;
    }
    if ('+-*/^!(),'.includes(ch)) {
      tokens.push({ type: 'op', ch });
      i++;
      continue;
    }
    throw new Error(`Unexpected character "${ch}"`);
  }
  return tokens;
}

export function evaluateMathExpression(expr: string, ans = 0): number {
  const rawTokens = tokenize(expr);
  if (rawTokens.length === 0) throw new Error('Enter a math expression');

  let pos = 0;
  const peek = () => rawTokens[pos];
  const consume = () => rawTokens[pos++];

  function parseExpr(): number {
    let left = parseTerm();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.ch !== '+' && next.ch !== '-')) break;
      consume();
      const right = parseTerm();
      left = next.ch === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseTerm(): number {
    let left = parseUnary();
    while (true) {
      const next = peek();
      if (!next || next.type !== 'op' || (next.ch !== '*' && next.ch !== '/')) break;
      consume();
      const right = parseUnary();
      if (next.ch === '/' && right === 0) throw new Error('Division by zero');
      left = next.ch === '*' ? left * right : left / right;
    }
    return left;
  }

  function parseUnary(): number {
    const t = peek();
    if (t?.type === 'op' && (t.ch === '+' || t.ch === '-')) {
      consume();
      const val = parseUnary();
      return t.ch === '-' ? -val : val;
    }
    return parsePower();
  }

  function parsePower(): number {
    const base = parsePostfix();
    const t = peek();
    if (t?.type === 'op' && t.ch === '^') {
      consume();
      const exp = parseUnary();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (peek()?.type === 'op' && (peek() as { ch: string }).ch === '!') {
      consume();
      val = factorial(val);
    }
    return val;
  }

  function parsePrimary(): number {
    const t = consume();
    if (!t) throw new Error('Incomplete expression');

    if (t.type === 'num') return t.val;

    if (t.type === 'op' && t.ch === '(') {
      const val = parseExpr();
      const close = consume();
      if (!close || close.type !== 'op' || close.ch !== ')') {
        throw new Error('Missing closing )');
      }
      return val;
    }

    if (t.type === 'id') {
      // Constants
      if (t.name === 'e') return Math.E;
      if (t.name === 'pi') return Math.PI;
      if (t.name === 'ans') return ans;

      // Function call
      const open = consume();
      if (!open || open.type !== 'op' || open.ch !== '(') {
        throw new Error(`Expected "(" after ${t.name}`);
      }
      const args: number[] = [];
      if (!(peek()?.type === 'op' && (peek() as { ch: string }).ch === ')')) {
        args.push(parseExpr());
        while (peek()?.type === 'op' && (peek() as { ch: string }).ch === ',') {
          consume();
          args.push(parseExpr());
        }
      }
      const close = consume();
      if (!close || close.type !== 'op' || close.ch !== ')') {
        throw new Error('Missing closing )');
      }

      switch (t.name) {
        case 'sqrt':
          if (args.length !== 1 || args[0] < 0) throw new Error('Invalid sqrt argument');
          return Math.sqrt(args[0]);
        case 'ln':
          if (args.length !== 1 || args[0] <= 0) throw new Error('ln needs a positive number');
          return Math.log(args[0]);
        case 'log':
          if (args.length === 1) {
            if (args[0] <= 0) throw new Error('log needs a positive number');
            return Math.log10(args[0]);
          }
          if (args.length === 2) {
            if (args[0] <= 0 || args[0] === 1 || args[1] <= 0) {
              throw new Error('Invalid log(base, x)');
            }
            return Math.log(args[1]) / Math.log(args[0]);
          }
          throw new Error('log takes 1 or 2 arguments');
        case 'log2':
          if (args.length !== 1 || args[0] <= 0) throw new Error('log2 needs a positive number');
          return Math.log2(args[0]);
        case 'exp':
          if (args.length !== 1) throw new Error('exp takes 1 argument');
          return Math.exp(args[0]);
        case 'abs':
          if (args.length !== 1) throw new Error('abs takes 1 argument');
          return Math.abs(args[0]);
        case 'fact':
          if (args.length !== 1) throw new Error('fact takes 1 argument');
          return factorial(args[0]);
        case 'comb':
        case 'ncr':
          if (args.length !== 2) throw new Error('comb(n, r) takes 2 arguments');
          return nCr(args[0], args[1]);
        case 'perm':
        case 'npr':
          if (args.length !== 2) throw new Error('perm(n, r) takes 2 arguments');
          return nPr(args[0], args[1]);
        default:
          throw new Error(`Unknown function "${t.name}"`);
      }
    }

    throw new Error('Unexpected syntax');
  }

  const out = parseExpr();
  if (pos < rawTokens.length) throw new Error('Unexpected extra input');
  if (!Number.isFinite(out)) throw new Error('Result is undefined');
  return out;
}
