import { WebModuleData } from '../types';

export const WEB_JS_MODULES: WebModuleData[] = [
  {
    id: 'w08',
    number: '08',
    title: '08 · JavaScript Foundations',
    courseUrl: 'https://kasperknop.github.io/WEB1/08-javascript/',
    unit: 'JavaScript & DOM',
    overview:
      'JavaScript is the programming language of the browser. Coming from Java, the biggest mental shifts are dynamic typing (variables hold values of any type without type declarations), block-scoped const/let bindings, strict equality (===), truthy/falsy evaluation, first-class functions/arrow functions, and flexible array and object literals.',
    keyConcepts: [
      'const prevents variable reassignment, while let allows reassignment; both are block-scoped ({ ... }).',
      'Mutating the contents of a const array or object (e.g., arr.push() or obj.score++) is allowed because the binding reference itself does not change.',
      'Strict equality (===) compares both value and type with zero coercion; loose equality (==) coerces operands and causes subtle bugs.',
      'Only six values are falsy in JavaScript: false, 0 (and -0/0n), "", null, undefined, and NaN. Everything else—including "0", "false", [], and {}—is truthy.',
      'Functions are values: you can declare them with function name() {}, write arrow functions (x) => x * 2, return them from other functions (closures), and pass them as callbacks.',
      'Arrays have dynamic length and built-in methods: push/pop mutate the array, map/filter return new arrays, and forEach iterates without returning an array.',
    ],
    learningObjectives: [
      'Choose correctly between const and let and predict TypeError on const reassignment.',
      'Trace variable shadowing across global, function, and block scopes.',
      'Evaluate === vs == expressions and truthy/falsy conditions accurately.',
      'Trace for and for...of loops over arrays (including the WISEflow scores counting pattern) and catch off-by-one bounds.',
      'Use push, pop, filter, map, forEach, and object literals safely, guarding against null/undefined.',
    ],
    examTraps: [
      'Using const for a counter variable (const passed = 0; passed++) throws TypeError: Assignment to constant variable.',
      'Writing = instead of === inside an if condition (if (role = "admin")) assigns the value instead of comparing and evaluates as truthy.',
      'Off-by-one loop condition (i <= arr.length) accesses arr[arr.length] which is undefined; adding undefined to a number produces NaN.',
      'Treating "0" or [] as falsy: non-empty strings like "0" and empty arrays [] are truthy in if (...) checks.',
      'Comparing two separate object or array literals with == or === ({} === {}) always returns false because references are compared, not contents.',
      'Forgetting that forEach returns undefined while map and filter return new arrays.',
    ],
    walkthrough: [
      {
        title: '1. From Java to JavaScript: const, let, and Dynamic Types',
        explanation:
          'Unlike Java, JavaScript requires no class wrapper or static type keywords. Use const by default for bindings that will not be reassigned, and let for counters or values that change. Reassigning a const variable throws a runtime TypeError, though mutating properties or elements inside a const object or array is valid.',
        codeBlock: {
          language: 'javascript',
          label: 'variables.js',
          code: `const APP_NAME = "FitTrack";
let username = "Michael";
let age = 39;

username = "Troels"; // OK: let allows reassignment
// APP_NAME = "Other"; // TypeError: Assignment to constant variable

const backpack = ["Notebook"];
backpack.push("Pen"); // OK: mutating the array, not reassigning backpack`,
        },
        keyTakeaway: 'Use const unless the variable must be reassigned (like let passed = 0 or loop index let i = 0).',
      },
      {
        title: '2. Strict Equality (===) vs Loose Equality (==) and Truthy/Falsy',
        explanation:
          'Always prefer === and !== in conditionals because == performs automatic type coercion (converting "5" to 5, or true to 1). In boolean contexts (if conditions), JS treats false, 0, "", null, undefined, and NaN as falsy, and every other value—including "0", " ", [], and {}—as truthy.',
        codeBlock: {
          language: 'javascript',
          label: 'equality-and-truthy.js',
          code: `console.log("5" == 5);        // true  (string coerced to number)
console.log("5" === 5);       // false (different types)
console.log(true == 1);       // true  (boolean coerced to 1)
console.log(null == undefined); // true (special loose-equality rule)
console.log({} === {});       // false (two distinct object references)

if ("0") {
  console.log("Non-empty string '0' is truthy!");
}`,
        },
        keyTakeaway: 'Default to === and !==; remember that "0" is truthy while 0 and "" are falsy.',
      },
      {
        title: '3. Block Scope, Variable Shadowing, and Arrow Functions',
        explanation:
          'Variables declared with let or const inside a block ({ ... }) or function exist only in that block and shadow outer variables of the same name. Assigning to an outer variable without let/const modifies the outer variable. Arrow functions provide concise syntax and, like regular functions, capture outer variables via lexical scope (closures).',
        codeBlock: {
          language: 'javascript',
          label: 'scope-and-functions.js',
          code: `let x = 1;

function foo() {
  x = 2; // modifies outer x
  if (true) {
    let x = 3; // new block-scoped x shadows outer x
    console.log(x); // 3
  }
  console.log(x); // 2
}

foo();
console.log(x); // 2

// Function declaration vs arrow function
function double(n) {
  return n * 2;
}
const triple = (n) => n * 3;`,
        },
        keyTakeaway: 'A new let/const inside { ... } creates a separate inner variable; omitting let/const updates the outer one.',
      },
      {
        title: '4. Loops and the WISEflow Counting Pattern',
        explanation:
          'A classic exam question gives an array (like scores) and asks you to trace a for loop that counts or accumulates items matching a condition. Always check the loop bounds (i < arr.length, never <=) and whether the counter uses let.',
        codeBlock: {
          language: 'javascript',
          label: 'wiseflow-scores-loop.js',
          code: `const scores = [12, 8, 15, 5, 10];
let passed = 0;

for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 10) {
    passed++;
  }
}

console.log(passed); // 3 (scores 12, 15, and 10)`,
        },
        keyTakeaway: 'Trace every iteration index from i = 0 to scores.length - 1 and verify the comparison (>= vs >).',
      },
      {
        title: '5. Arrays, Higher-Order Methods, and Objects',
        explanation:
          'Beyond push and pop, modern JS relies on filter (keep items matching a predicate), map (transform each item), and forEach (run a side effect per item). Objects store key-value pairs and methods; always check for null before reading properties when a lookup function might not find a match.',
        codeBlock: {
          language: 'javascript',
          label: 'arrays-and-objects.js',
          code: `const pokemon = [
  { name: "Charmander", type: "Fire", level: 12 },
  { name: "Squirtle", type: "Water", level: 9 },
  { name: "Vulpix", type: "Fire", level: 15 },
];

const fireNames = pokemon
  .filter((p) => p.type === "Fire")
  .map((p) => p.name);

console.log(fireNames); // ["Charmander", "Vulpix"]

const missing = pokemon.find((p) => p.name === "Mew") ?? null;
if (missing !== null) {
  console.log(missing.level);
}`,
        },
        keyTakeaway: 'filter and map return new arrays without mutating the original; forEach returns undefined.',
      },
    ],
    cheatSheet: [
      {
        id: 'w08-c1',
        moduleId: 'w08',
        category: 'Variables',
        item: 'const vs let',
        syntax: 'const ID = 1; let count = 0;',
        description:
          'const forbids reassigning the variable binding (throws TypeError). let allows reassignment. Both are block-scoped.',
        example: 'const arr = [1]; arr.push(2); // valid\narr = [3]; // TypeError',
        highYield: true,
      },
      {
        id: 'w08-c2',
        moduleId: 'w08',
        category: 'Variables & Scope',
        item: 'Block Scope & Shadowing',
        syntax: 'if (cond) { let x = 3; }',
        description:
          'Declaring let/const inside { } creates a distinct inner variable that shadows outer variables without changing them.',
        example: 'let x = 1; if (true) { let x = 3; } // outer x stays 1',
        highYield: true,
      },
      {
        id: 'w08-c3',
        moduleId: 'w08',
        category: 'Operators',
        item: 'Strict Equality (=== / !==)',
        syntax: 'a === b',
        description:
          'Checks value AND type without coercion. Loose == coerces types ("5" == 5 is true, true == 1 is true, null == undefined is true).',
        example: '"5" === 5 // false\n"5" == 5  // true',
        highYield: true,
      },
      {
        id: 'w08-c4',
        moduleId: 'w08',
        category: 'Conditionals',
        item: 'Truthy & Falsy Values',
        syntax: 'if (value) { ... }',
        description:
          'The 6 falsy values: false, 0, "", null, undefined, NaN. All other values ("0", [], {}) are truthy.',
        example: 'Boolean("0") // true\nBoolean("")  // false',
        highYield: true,
      },
      {
        id: 'w08-c5',
        moduleId: 'w08',
        category: 'Functions',
        item: 'Function Declaration vs Arrow Function',
        syntax: 'const fn = (a, b) => a + b;',
        description:
          'Single-expression arrow functions return implicitly when braces {} are omitted. With braces, an explicit return is required.',
        example: 'const sq = (n) => n * n;\nconst sq2 = (n) => { return n * n; };',
        highYield: true,
      },
      {
        id: 'w08-c6',
        moduleId: 'w08',
        category: 'Arrays',
        item: 'push / pop / filter / map / forEach',
        syntax: 'arr.filter(fn) / arr.map(fn)',
        description:
          'push/pop mutate the original array. filter/map return a new array. forEach executes a callback per element and returns undefined.',
        example: '[1, 2, 3].filter(n => n > 1).map(n => n * 10) // [20, 30]',
        highYield: true,
      },
      {
        id: 'w08-c7',
        moduleId: 'w08',
        category: 'Loops',
        item: 'Indexed for vs for...of',
        syntax: 'for (let i = 0; i < arr.length; i++)',
        description:
          'Use i < arr.length (not <=) to stay in bounds. Use for (const item of arr) when you do not need the index.',
        example: 'for (const score of scores) { total += score; }',
        highYield: true,
      },
      {
        id: 'w08-c8',
        moduleId: 'w08',
        category: 'Objects',
        item: 'Object Literals & null Guard',
        syntax: 'const user = { id: 1, name: "Bo" };',
        description:
          'Access properties via dot (user.name) or bracket (user["name"]) notation. Check if (user === null) before reading properties.',
        example: 'if (user === null) return;',
        highYield: false,
      },
    ],
    questions: [
      {
        id: 'w08-q1',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Core',
        title: 'WISEflow Scores Loop Trace',
        prompt: 'What number is printed to the console when this WISEflow-style script runs?',
        codeSnippet: {
          language: 'javascript',
          code: `const scores = [12, 8, 15, 5];
let passed = 0;

for (let i = 0; i < scores.length; i++) {
  if (scores[i] >= 10) {
    passed++;
  }
}

console.log(passed);`,
        },
        options: [
          { id: 'a', label: '1' },
          { id: 'b', label: '2' },
          { id: 'c', label: '3' },
          { id: 'd', label: '4' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: '2',
        hint: 'Check each element of scores against >= 10 and count how many times passed++ executes.',
        steps: [
          {
            title: 'Initialize variables',
            explanation: 'scores has length 4 ([12, 8, 15, 5]) and passed starts at 0.',
          },
          {
            title: 'Trace iterations i = 0 to 3',
            explanation:
              'i=0: 12 >= 10 is true -> passed becomes 1. i=1: 8 >= 10 is false. i=2: 15 >= 10 is true -> passed becomes 2. i=3: 5 >= 10 is false.',
          },
          {
            title: 'Final output',
            explanation: 'The loop ends when i reaches 4, and console.log(passed) prints 2.',
          },
        ],
        tags: ['loops', 'arrays', 'wiseflow-pattern'],
      },
      {
        id: 'w08-q2',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Block Scope & Variable Shadowing',
        prompt: 'What are the three numbers printed to the console in exact order?',
        codeSnippet: {
          language: 'javascript',
          code: `let x = 1;

function foo() {
  x = 2;
  if (true) {
    let x = 3;
    console.log(x);
  }
  console.log(x);
}

foo();
console.log(x);`,
        },
        options: [
          { id: 'a', label: '3, 2, 1' },
          { id: 'b', label: '3, 3, 1' },
          { id: 'c', label: '3, 2, 2' },
          { id: 'd', label: '1, 3, 2' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: '3\n2\n2',
        hint: 'Distinguish between reassigning an outer variable (x = 2) and declaring a new block-scoped variable (let x = 3).',
        steps: [
          {
            title: 'Enter foo() and reassign outer x',
            explanation: 'x = 2 has no let/const keyword, so it updates the outer global x from 1 to 2.',
          },
          {
            title: 'Enter the if block',
            explanation: 'let x = 3 declares a brand-new variable scoped only to the if block, shadowing outer x. First log prints 3.',
          },
          {
            title: 'Exit the if block and function',
            explanation: 'The inner x disappears after the if block. Inside foo(), console.log(x) sees outer x (2). Outside foo(), console.log(x) also prints 2.',
          },
        ],
        tags: ['scope', 'shadowing', 'let'],
      },
      {
        id: 'w08-q3',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Off-by-One Loop Bound',
        prompt: 'What does this script print to the console? Watch the loop start and end conditions carefully.',
        codeSnippet: {
          language: 'javascript',
          code: `const nums = [10, 20, 30];
let sum = 0;

for (let i = 1; i <= nums.length; i++) {
  sum += nums[i];
}

console.log(sum);`,
        },
        options: [
          { id: 'a', label: '60' },
          { id: 'b', label: '50' },
          { id: 'c', label: 'undefined' },
          { id: 'd', label: 'NaN' },
        ],
        correctOptionIds: ['d'],
        expectedAnswer: 'NaN',
        hint: 'What value does nums[3] return when nums has indices 0, 1, and 2?',
        steps: [
          {
            title: 'Trace valid indices i = 1 and i = 2',
            explanation: 'At i = 1, sum += 20 -> 20. At i = 2, sum += 30 -> 50.',
          },
          {
            title: 'Check the <= condition at i = 3',
            explanation: 'Because the condition is i <= nums.length (3 <= 3 is true), the loop runs one extra time with i = 3. nums[3] is undefined.',
          },
          {
            title: 'Numeric addition with undefined',
            explanation: '50 + undefined evaluates to NaN (Not-a-Number), so console.log(sum) prints NaN.',
          },
        ],
        tags: ['loops', 'off-by-one', 'undefined', 'NaN'],
      },
      {
        id: 'w08-q4',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Array Mutation & Reference Aliasing',
        prompt: 'What is printed to the console? Remember that const locks the binding, not the array contents.',
        codeSnippet: {
          language: 'javascript',
          code: `const items = ["Pen"];
const copy = items;

copy.push("Book");
items.push("Mug");

console.log(items.length, copy[1]);`,
        },
        options: [
          { id: 'a', label: '3 Book' },
          { id: 'b', label: '2 Book' },
          { id: 'c', label: '2 Mug' },
          { id: 'd', label: 'TypeError: Assignment to constant variable' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: '3 Book',
        hint: 'Assigning const copy = items copies the reference to the same array in memory, not a clone.',
        steps: [
          {
            title: 'Shared array reference',
            explanation: 'Both items and copy point to the exact same array ["Pen"].',
          },
          {
            title: 'Mutate via both variables',
            explanation: 'copy.push("Book") makes it ["Pen", "Book"]. items.push("Mug") makes it ["Pen", "Book", "Mug"].',
          },
          {
            title: 'Read length and index 1',
            explanation: 'items.length is 3 and copy[1] is "Book", so console.log prints 3 Book.',
          },
        ],
        tags: ['arrays', 'const', 'mutation', 'references'],
      },
      {
        id: 'w08-q5',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Hard',
        title: 'Closure & Retained Function Scope',
        prompt: 'What two values are logged when step() is called twice?',
        codeSnippet: {
          language: 'javascript',
          code: `function makeCounter(start) {
  let count = start;
  return () => {
    count += 2;
    return count;
  };
}

const step = makeCounter(5);
console.log(step());
console.log(step());`,
        },
        options: [
          { id: 'a', label: '5, then 7' },
          { id: 'b', label: '7, then 7' },
          { id: 'c', label: '7, then 9' },
          { id: 'd', label: '2, then 4' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: '7\n9',
        hint: 'The returned arrow function keeps access to the count variable created during makeCounter(5).',
        steps: [
          {
            title: 'Create closure with makeCounter(5)',
            explanation: 'count is initialized to 5 inside makeCounter, and an arrow function closing over count is returned and stored in step.',
          },
          {
            title: 'First call: step()',
            explanation: 'count += 2 updates count from 5 to 7 and returns 7.',
          },
          {
            title: 'Second call: step()',
            explanation: 'The same closed-over count variable is incremented again from 7 to 9 and returned.',
          },
        ],
        tags: ['closure', 'scope', 'arrow-functions'],
      },
      {
        id: 'w08-q6',
        moduleId: 'w08',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Truthy/Falsy & Strict vs Loose Equality',
        prompt: 'What single line of output is logged to the console?',
        codeSnippet: {
          language: 'javascript',
          code: `const values = [0, "", "0", null, undefined];
let truthyCount = 0;

for (const v of values) {
  if (v) {
    truthyCount++;
  }
}

console.log(truthyCount, "5" == 5, "5" === 5, null == undefined);`,
        },
        options: [
          { id: 'a', label: '0 true false true' },
          { id: 'b', label: '1 true false true' },
          { id: 'c', label: '1 false false false' },
          { id: 'd', label: '2 true false false' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: '1 true false true',
        hint: '0, "", null, and undefined are all falsy—what about the non-empty string "0"?',
        steps: [
          {
            title: 'Count truthy values',
            explanation: '0, "", null, and undefined are falsy. Only "0" (a non-empty string) is truthy, so truthyCount is 1.',
          },
          {
            title: 'Evaluate == vs ===',
            explanation: '"5" == 5 coerces "5" to 5 (true). "5" === 5 compares string vs number without coercion (false).',
          },
          {
            title: 'Evaluate null == undefined',
            explanation: 'In JavaScript, null == undefined is true (while null === undefined is false). Final log: 1 true false true.',
          },
        ],
        tags: ['truthy-falsy', 'equality', 'coercion'],
      },
      {
        id: 'w08-q7',
        moduleId: 'w08',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Broken Counter with const',
        prompt: 'Find the bug in this script, explain the runtime error it throws, and provide the fix.',
        codeSnippet: {
          language: 'javascript',
          code: `const points = [4, 10, 7, 12];
const passed = 0;

for (let i = 0; i < points.length; i++) {
  if (points[i] >= 10) {
    passed++;
  }
}

console.log(passed);`,
        },
        options: [
          {
            id: 'a',
            label: 'Line 4 uses i < points.length instead of i <= points.length; change the condition to i <= points.length.',
          },
          {
            id: 'b',
            label: 'Line 2 declares const passed = 0, so passed++ throws TypeError: Assignment to constant variable; change it to let passed = 0.',
          },
          {
            id: 'c',
            label: 'Line 1 declares points with const, so points[i] cannot be read in a loop; change const points to let points.',
          },
          {
            id: 'd',
            label: 'Line 5 uses >= 10, which causes string coercion; change it to === 10.',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'Line 2 declares const passed = 0, so passed++ throws TypeError: Assignment to constant variable. Change it to let passed = 0.',
        hint: 'Look closely at how passed is declared versus how it is updated inside the loop.',
        steps: [
          {
            title: 'Locate the reassignment',
            explanation: 'passed++ is shorthand for passed = passed + 1, which attempts to reassign passed.',
          },
          {
            title: 'Identify the error',
            explanation: 'Because passed was declared with const on line 2, JavaScript throws Uncaught TypeError: Assignment to constant variable.',
          },
          {
            title: 'Fix',
            explanation: 'Declare the counter with let instead of const: let passed = 0;.',
            codeBlock: {
              language: 'javascript',
              code: 'let passed = 0;',
            },
          },
        ],
        tags: ['const', 'let', 'spot-bug', 'TypeError'],
      },
      {
        id: 'w08-q8',
        moduleId: 'w08',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Assignment = Instead of === in if',
        prompt: 'Why does checkRole("student") unexpectedly return "Full access"? Identify the bug and fix it.',
        codeSnippet: {
          language: 'javascript',
          code: `function checkRole(role) {
  if (role = "admin") {
    return "Full access";
  }
  return "Guest access";
}

console.log(checkRole("student"));`,
        },
        options: [
          {
            id: 'a',
            label: 'Line 2 uses single = (assignment), setting role to "admin" (truthy) so it always returns "Full access"; fix: if (role === "admin").',
          },
          {
            id: 'b',
            label: 'Line 2 uses = instead of ==, which compares only types; fix: if (role == "student").',
          },
          {
            id: 'c',
            label: 'Line 5 is missing an else keyword, so "Guest access" is unreachable; wrap line 5 in else { ... }.',
          },
          {
            id: 'd',
            label: 'Line 1 needs a string type annotation (role: string) so JavaScript compares text properly.',
          },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'Line 2 uses single = (assignment) instead of === (strict equality). role = "admin" overwrites role with "admin", which is truthy, so it always returns "Full access". Fix: if (role === "admin").',
        hint: 'Count the equals signs inside the if (...) condition.',
        steps: [
          {
            title: 'Inspect the if condition',
            explanation: 'role = "admin" is an assignment expression, not a comparison.',
          },
          {
            title: 'Trace what assignment evaluates to',
            explanation: 'Assigning "admin" to role evaluates to "admin". Since a non-empty string is truthy, the if branch always runs.',
          },
          {
            title: 'Fix with strict equality',
            explanation: 'Replace = with === so role is compared without modifying it.',
            codeBlock: {
              language: 'javascript',
              code: 'if (role === "admin") {',
            },
          },
        ],
        tags: ['operators', 'conditionals', 'spot-bug'],
      },
      {
        id: 'w08-q9',
        moduleId: 'w08',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'Array Methods & Arrow Function Behavior',
        prompt: 'Which of the following statements about JavaScript array methods and arrow functions are TRUE? (Select all that apply.)',
        options: [
          { id: 'a', label: 'arr.filter(...) returns a new array containing only elements where the callback returned a truthy value.' },
          { id: 'b', label: 'arr.forEach(...) returns a new transformed array of the same length.' },
          { id: 'c', label: 'arr.map(...) returns a new array of the same length without mutating the original array.' },
          { id: 'd', label: 'arr.push(x) mutates the original array in place and returns the new length.' },
        ],
        correctOptionIds: ['a', 'c', 'd'],
        expectedAnswer: 'A, C, and D (filter and map return new arrays; push mutates in place; forEach returns undefined).',
        hint: 'Think about which methods return a new array versus undefined, and which mutate the array.',
        steps: [
          {
            title: 'Evaluate filter and map (A & C)',
            explanation: 'Both filter and map are non-mutating and return a brand-new array (filter keeps matching items; map keeps the same length).',
          },
          {
            title: 'Evaluate forEach (B)',
            explanation: 'forEach always returns undefined—it is used only for side effects like logging or DOM updates.',
          },
          {
            title: 'Evaluate push (D)',
            explanation: 'push appends to the existing array in memory and returns the updated array length.',
          },
        ],
        tags: ['arrays', 'map', 'filter', 'forEach', 'push'],
      },
    ],
  },
  {
    id: 'w09',
    number: '09',
    title: '09 · Browser APIs, DOM & Web Storage',
    courseUrl: 'https://kasperknop.github.io/WEB1/09-browser-apis/',
    unit: 'JavaScript & DOM',
    overview:
      'In the browser, JavaScript connects to the Document Object Model (DOM) to inspect and update HTML/CSS dynamically, listens for user actions via events, and saves state across page reloads using the Web Storage API (localStorage and sessionStorage). Mastering selector syntax, execution order, event callbacks, and JSON serialization prevents the most common runtime crashes.',
    keyConcepts: [
      'HTML loads top-to-bottom: placing <script src="app.js"></script> in <head> without defer causes DOM queries to return null because <body> does not exist yet.',
      'document.querySelector(cssSelector) returns the first matching Element or null; document.querySelectorAll(cssSelector) returns a NodeList of all matches; document.getElementById("id") takes an ID without #.',
      'textContent inserts safe plain text, whereas innerHTML parses a string as HTML markup (dangerous with untrusted user input due to XSS).',
      'classList.add(), classList.remove(), classList.toggle(), and classList.contains() cleanly switch CSS classes without overwriting inline styles.',
      'addEventListener("event", handlerFn) expects a function reference (handlerFn), not an immediate call (handlerFn()).',
      'Form submit listeners must call event.preventDefault() to stop the browser from reloading or navigating away from the page.',
      'localStorage stores values ONLY as strings: use Number(...) for numbers and JSON.stringify(...) / JSON.parse(...) for arrays and objects.',
    ],
    learningObjectives: [
      'Prevent null DOM errors by using defer or placing scripts at the end of <body>.',
      'Select elements accurately using CSS selectors in querySelector/querySelectorAll vs IDs in getElementById.',
      'Create and update DOM nodes safely using createElement, append, textContent, innerHTML, and classList.',
      'Attach click, input, keydown, and form submit listeners properly with function references and event.preventDefault().',
      'Persist and restore numbers, objects, and arrays in localStorage using JSON.stringify and JSON.parse with null checks.',
    ],
    examTraps: [
      'Forgetting the leading dot or hash in querySelector: document.querySelector("btn") searches for a <btn> tag instead of class="btn", returning null.',
      'Calling the event handler immediately: btn.addEventListener("click", handleClick()) runs handleClick once on load and passes undefined instead of the function.',
      'Forgetting event.preventDefault() inside a form "submit" handler causes the page to refresh and wipe out all DOM updates.',
      'Forgetting JSON.parse() when reading an array/object from localStorage.getItem() leaves you with a string, causing TypeError: items.push is not a function.',
      'Reading a numeric value from localStorage without Number(...) turns count + 1 into string concatenation ("5" + 1 === "51").',
      'Using getElementById("#foo") with a hash: getElementById takes "foo", whereas querySelector takes "#foo".',
    ],
    walkthrough: [
      {
        title: '1. Script Execution Order & DOM Selection',
        explanation:
          'When a <script> sits in <head> without defer, it executes before the browser parses <body>, so querySelector returns null. Fix this by adding defer in <head> or placing <script> right before </body>. Remember: querySelector uses CSS syntax (.class, #id, tag), while getElementById takes only the raw id name.',
        codeBlock: {
          language: 'javascript',
          label: 'dom-selection.js',
          code: `// HTML: <head><script src="app.js" defer></script></head>
// Body: <h1 id="title">Hello</h1> <button class="btn">Save</button>

const title = document.getElementById("title");      // NO '#' here
const title2 = document.querySelector("#title");     // '#' required here
const saveBtn = document.querySelector(".btn");      // '.' required for class
const allItems = document.querySelectorAll("ul li"); // NodeList of all matching <li>`,
        },
        keyTakeaway: 'Always use defer (or bottom of <body>) and include . or # in querySelector.',
      },
      {
        title: '2. Manipulating Content, Classes, and Creating Elements',
        explanation:
          'Prefer textContent when inserting plain text or user-entered strings so HTML tags are never executed as scripts. Use classList to toggle CSS states like .hidden or .active, and createElement + append to build list items dynamically.',
        codeBlock: {
          language: 'javascript',
          label: 'dom-manipulation.js',
          code: `const list = document.querySelector("ul");
const input = document.querySelector("#item-input");

const text = input.value.trim();
if (text !== "") {
  const li = document.createElement("li");
  li.textContent = text; // safe plain text
  li.classList.add("active");
  list.append(li);
  input.value = "";
}`,
        },
        keyTakeaway: 'Use textContent for user text, classList for CSS state, and createElement + append for new nodes.',
      },
      {
        title: '3. Events: Passing Callbacks & Handling event.target',
        explanation:
          'Pass a function reference (or arrow function) as the second argument to addEventListener. Never put () after a named handler function unless you intend to invoke it immediately on registration. Inside listeners, event.target tells you which element triggered the event.',
        codeBlock: {
          language: 'javascript',
          label: 'events.js',
          code: `const calcBtn = document.querySelector("#calc-btn");

function calculateBMI() {
  console.log("BMI calculated");
}

// WRONG: calcBtn.addEventListener("click", calculateBMI());
// RIGHT: pass the function reference without ()
calcBtn.addEventListener("click", calculateBMI);

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  console.log("Pressed key:", event.key);
});`,
        },
        keyTakeaway: 'Pass fn, not fn(), to addEventListener.',
      },
      {
        title: '4. Forms & Preventing Default Reload with event.preventDefault()',
        explanation:
          'Submitting an HTML <form> triggers a full page reload by default. Listen for the "submit" event on the <form> element (not just button click) and call event.preventDefault() first so JavaScript can read inputs, validate, and update the DOM without losing state.',
        codeBlock: {
          language: 'javascript',
          label: 'form-submit.js',
          code: `const form = document.querySelector("#comment-form");
const input = document.querySelector("#comment-input");
const status = document.querySelector("#status");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // Stops page refresh!
  const message = input.value.trim();
  if (message === "") return;
  status.textContent = "Saved: " + message;
  input.value = "";
});`,
        },
        keyTakeaway: 'Always accept event and call event.preventDefault() in form submit listeners.',
      },
      {
        title: '5. Persisting Data with localStorage & JSON',
        explanation:
          'localStorage persists key-value pairs across browser refreshes, while sessionStorage clears when the tab closes. Both APIs store strings only! Always convert numbers with Number() and serialize arrays/objects with JSON.stringify() before saving and JSON.parse() after loading—guarding against null when a key is not stored yet.',
        codeBlock: {
          language: 'javascript',
          label: 'web-storage.js',
          code: `// Saving an array of objects
const todos = [{ text: "Study WEB1", done: false }];
localStorage.setItem("todos", JSON.stringify(todos));

// Loading safely (getItem returns null if key is missing)
const raw = localStorage.getItem("todos");
const loadedTodos = raw !== null ? JSON.parse(raw) : [];

// Saving & loading a number
localStorage.setItem("count", 5);
const storedCount = localStorage.getItem("count");
const count = storedCount !== null ? Number(storedCount) : 0;`,
        },
        keyTakeaway: 'localStorage always returns string | null: parse with JSON.parse() or Number().',
      },
    ],
    cheatSheet: [
      {
        id: 'w09-c1',
        moduleId: 'w09',
        category: 'Execution Order',
        item: 'defer Attribute on <script>',
        syntax: '<script src="app.js" defer></script>',
        description:
          'Downloads the script in parallel and runs it only after HTML parsing finishes, preventing null DOM queries.',
        example: '<head>\n  <script src="app.js" defer></script>\n</head>',
        highYield: true,
      },
      {
        id: 'w09-c2',
        moduleId: 'w09',
        category: 'DOM Selection',
        item: 'querySelector / querySelectorAll / getElementById',
        syntax: 'document.querySelector(".btn")',
        description:
          'querySelector takes a CSS selector (.class, #id, tag) and returns the first match or null. getElementById takes an ID string without #.',
        example: 'document.querySelectorAll("li"); // NodeList\ndocument.getElementById("clock");',
        highYield: true,
      },
      {
        id: 'w09-c3',
        moduleId: 'w09',
        category: 'DOM Manipulation',
        item: 'textContent vs innerHTML',
        syntax: 'el.textContent = "Hi";',
        description:
          'textContent sets plain text safely (no HTML parsing). innerHTML parses HTML tags—never pass untrusted user input to innerHTML (XSS risk).',
        example: 'p.textContent = "<b>Safe</b>"; // shows literal <b>Safe</b>',
        highYield: true,
      },
      {
        id: 'w09-c4',
        moduleId: 'w09',
        category: 'DOM Styling',
        item: 'classList Methods',
        syntax: 'el.classList.toggle("active")',
        description:
          'add, remove, toggle, and contains manage CSS classes cleanly without overwriting other classes.',
        example: 'if (nav.classList.contains("active")) { ... }',
        highYield: true,
      },
      {
        id: 'w09-c5',
        moduleId: 'w09',
        category: 'DOM Manipulation',
        item: 'createElement & append',
        syntax: 'const li = document.createElement("li"); parent.append(li);',
        description:
          'Creates a new detached element in memory, configures it, and inserts it into a parent container in the DOM.',
        example: 'const li = document.createElement("li");\nli.textContent = "Milk";\nlist.append(li);',
        highYield: true,
      },
      {
        id: 'w09-c6',
        moduleId: 'w09',
        category: 'Events',
        item: 'addEventListener Reference Rule',
        syntax: 'btn.addEventListener("click", handleClick);',
        description:
          'Pass the function reference without parentheses. Adding () calls it immediately and passes its return value (usually undefined).',
        example: 'btn.addEventListener("click", () => console.log("Clicked"));',
        highYield: true,
      },
      {
        id: 'w09-c7',
        moduleId: 'w09',
        category: 'Forms & Events',
        item: 'event.preventDefault()',
        syntax: 'form.addEventListener("submit", (e) => { e.preventDefault(); });',
        description:
          'Cancels the browser’s default form submission reload so JS can process input values and update the page.',
        example: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n});',
        highYield: true,
      },
      {
        id: 'w09-c8',
        moduleId: 'w09',
        category: 'Web Storage API',
        item: 'localStorage + JSON',
        syntax: 'JSON.parse(localStorage.getItem("key"))',
        description:
          'localStorage stores strings only across reloads (sessionStorage lasts per tab). Use JSON.stringify to save objects/arrays and JSON.parse to read them.',
        example: 'localStorage.setItem("scores", JSON.stringify([10, 20]));\nconst arr = JSON.parse(localStorage.getItem("scores") || "[]");',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w09-q1',
        moduleId: 'w09',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Missing Dot in querySelector',
        prompt: 'Clicking the button throws a TypeError on page load. What is the bug and how do you fix it?',
        codeSnippet: {
          language: 'javascript',
          label: 'HTML: <button class="btn">Save</button>',
          code: `const saveBtn = document.querySelector("btn");

saveBtn.addEventListener("click", () => {
  saveBtn.textContent = "Saved!";
});`,
        },
        options: [
          {
            id: 'a',
            label: 'querySelector("btn") returns a NodeList instead of a single element; use querySelectorAll("btn")[0].',
          },
          {
            id: 'b',
            label: 'addEventListener("click", ...) requires a named function instead of an arrow function.',
          },
          {
            id: 'c',
            label: 'document.querySelector("btn") looks for a <btn> tag instead of class="btn", returning null; fix with document.querySelector(".btn").',
          },
          {
            id: 'd',
            label: 'saveBtn.textContent = "Saved!" throws on <button> elements; use saveBtn.value = "Saved!" instead.',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'document.querySelector("btn") looks for a <btn> tag instead of class="btn", returning null and causing TypeError on addEventListener. Fix: document.querySelector(".btn").',
        hint: 'What CSS selector prefix selects a class attribute?',
        steps: [
          {
            title: 'Inspect the selector string',
            explanation: '"btn" without a prefix is a CSS element/tag selector matching <btn>, which does not exist in the HTML.',
          },
          {
            title: 'Trace the runtime failure',
            explanation: 'querySelector("btn") returns null, so calling saveBtn.addEventListener(...) throws TypeError: Cannot read properties of null.',
          },
          {
            title: 'Fix the CSS selector',
            explanation: 'Add the class selector dot prefix: document.querySelector(".btn").',
            codeBlock: {
              language: 'javascript',
              code: 'const saveBtn = document.querySelector(".btn");',
            },
          },
        ],
        tags: ['dom', 'querySelector', 'spot-bug'],
      },
      {
        id: 'w09-q2',
        moduleId: 'w09',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Calling Handler fn() Instead of Passing fn',
        prompt: 'Why does "Calculating..." log immediately when the page loads, and why does clicking the button do nothing?',
        codeSnippet: {
          language: 'javascript',
          code: `const btn = document.querySelector("#calc-btn");

function calculateBMI() {
  console.log("Calculating...");
}

btn.addEventListener("click", calculateBMI());`,
        },
        options: [
          {
            id: 'a',
            label: 'calculateBMI is declared with function instead of const, so it cannot be passed to addEventListener.',
          },
          {
            id: 'b',
            label: 'document.querySelector("#calc-btn") must be replaced with document.getElementById("#calc-btn").',
          },
          {
            id: 'c',
            label: 'The event name in addEventListener must be "onclick" instead of "click".',
          },
          {
            id: 'd',
            label: 'calculateBMI() invokes the function immediately on load and passes undefined; pass the reference without parentheses: btn.addEventListener("click", calculateBMI).',
          },
        ],
        correctOptionIds: ['d'],
        expectedAnswer: 'calculateBMI() invokes the function immediately and passes undefined to addEventListener. Pass the function reference without parentheses: btn.addEventListener("click", calculateBMI).',
        hint: 'Look at the parentheses on the second argument of addEventListener.',
        steps: [
          {
            title: 'Evaluate the argument expression',
            explanation: 'JavaScript evaluates calculateBMI() right away when running addEventListener(...), logging "Calculating..." immediately.',
          },
          {
            title: 'Check the return value passed as listener',
            explanation: 'Because calculateBMI has no return statement, it returns undefined, so no click listener function is actually registered.',
          },
          {
            title: 'Pass the function reference',
            explanation: 'Remove the trailing () so the browser invokes calculateBMI only when clicked.',
            codeBlock: {
              language: 'javascript',
              code: 'btn.addEventListener("click", calculateBMI);',
            },
          },
        ],
        tags: ['events', 'addEventListener', 'spot-bug'],
      },
      {
        id: 'w09-q3',
        moduleId: 'w09',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Missing event.preventDefault() on Form Submit',
        prompt: 'When the user submits the form, "Form submitted!" flashes briefly and then disappears as the page reloads. What is missing?',
        codeSnippet: {
          language: 'javascript',
          code: `const form = document.querySelector("#signup-form");
const output = document.querySelector("#status");

form.addEventListener("submit", () => {
  output.textContent = "Form submitted!";
});`,
        },
        options: [
          {
            id: 'a',
            label: 'The listener is missing the event parameter and event.preventDefault(), so the browser reloads the page on submit.',
          },
          {
            id: 'b',
            label: 'Forms only emit "click" events, not "submit"; listen for "click" on #signup-form instead.',
          },
          {
            id: 'c',
            label: 'textContent clears after submit; use output.innerHTML = "Form submitted!" to persist it.',
          },
          {
            id: 'd',
            label: 'You must call form.reset() before updating output.textContent to stop the page reload.',
          },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'The submit listener is missing event.preventDefault(). Accept the event parameter and call event.preventDefault() to prevent the default page reload.',
        hint: 'What is the browser’s default behavior when a <form> is submitted?',
        steps: [
          {
            title: 'Identify default form behavior',
            explanation: 'By default, submitting a <form> sends an HTTP request and reloads or navigates the page, resetting all DOM changes.',
          },
          {
            title: 'Capture the event object and cancel default behavior',
            explanation: 'Add an event parameter (e) to the handler and call e.preventDefault() as the first line.',
            codeBlock: {
              language: 'javascript',
              code: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  output.textContent = "Form submitted!";
});`,
            },
          },
        ],
        tags: ['forms', 'events', 'preventDefault', 'spot-bug'],
      },
      {
        id: 'w09-q4',
        moduleId: 'w09',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Forgetting JSON.parse() on localStorage',
        prompt: 'After saving an array to localStorage, reading it back and calling .push() crashes. Identify the bug and fix it.',
        codeSnippet: {
          language: 'javascript',
          code: `const savedTasks = ["Read docs", "Practice DOM"];
localStorage.setItem("tasks", JSON.stringify(savedTasks));

// Later after page reload:
const tasks = localStorage.getItem("tasks");
tasks.push("Sleep");`,
        },
        options: [
          {
            id: 'a',
            label: 'localStorage.setItem("tasks", ...) converts arrays to undefined; use sessionStorage instead.',
          },
          {
            id: 'b',
            label: 'localStorage.getItem("tasks") returns a JSON string, not an array, so .push() throws TypeError; parse it with JSON.parse(...) and guard against null.',
          },
          {
            id: 'c',
            label: 'const tasks locks the array against .push(); change const tasks to let tasks.',
          },
          {
            id: 'd',
            label: 'Arrays cannot be serialized with JSON.stringify(); store each task under a separate key.',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'localStorage.getItem("tasks") returns a JSON string, not an array, so tasks.push(...) throws TypeError: tasks.push is not a function. Parse it with JSON.parse(localStorage.getItem("tasks")) (and handle null).',
        hint: 'What data type does localStorage.getItem() always return when a key exists?',
        steps: [
          {
            title: 'Check what localStorage stores',
            explanation: 'Web Storage stores only strings. JSON.stringify converts the array into the string \'["Read docs","Practice DOM"]\'.',
          },
          {
            title: 'Identify the TypeError',
            explanation: 'Calling .push() on a string throws TypeError: tasks.push is not a function.',
          },
          {
            title: 'Deserialize with JSON.parse and null fallback',
            explanation: 'Parse the string back into an array, defaulting to [] if the key does not exist yet.',
            codeBlock: {
              language: 'javascript',
              code: `const raw = localStorage.getItem("tasks");
const tasks = raw !== null ? JSON.parse(raw) : [];
tasks.push("Sleep");`,
            },
          },
        ],
        tags: ['localStorage', 'JSON', 'spot-bug'],
      },
      {
        id: 'w09-q5',
        moduleId: 'w09',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'localStorage String Storage & Type Coercion',
        prompt: 'Because browser localStorage converts every stored value to a string, what does this simulated storage snippet print?',
        codeSnippet: {
          language: 'javascript',
          code: `const store = {
  setItem(k, v) { this[k] = String(v); },
  getItem(k) { return k in this ? this[k] : null; }
};

store.setItem("count", 5);
const raw = store.getItem("count");
console.log(typeof raw, raw + 1, Number(raw) + 1);`,
        },
        options: [
          { id: 'a', label: 'number 6 6' },
          { id: 'b', label: 'string 6 6' },
          { id: 'c', label: 'string 51 6' },
          { id: 'd', label: 'string 51 NaN' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'string 51 6',
        hint: 'Remember what + does when one operand is a string ("5" + 1) versus when both are numbers.',
        steps: [
          {
            title: 'Check typeof raw',
            explanation: 'setItem stores 5 as the string "5", so typeof raw is "string".',
          },
          {
            title: 'Evaluate raw + 1',
            explanation: 'With a string on the left, + performs string concatenation: "5" + 1 produces "51".',
          },
          {
            title: 'Evaluate Number(raw) + 1',
            explanation: 'Number("5") converts "5" back to the number 5, so 5 + 1 equals 6. Output: string 51 6.',
          },
        ],
        tags: ['localStorage', 'coercion', 'Number', 'predict-output'],
      },
      {
        id: 'w09-q6',
        moduleId: 'w09',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Script Placement in <head> Without defer',
        prompt:
          'True or False: Placing <script src="app.js"></script> inside <head> without the defer attribute guarantees that document.querySelector("h1") inside app.js will find an <h1> in <body>.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False — without defer (or placing the script at the bottom of <body>), the script executes before <body> is parsed, so querySelector("h1") returns null.',
        hint: 'Think about the top-to-bottom order in which the browser parses an HTML document.',
        steps: [
          {
            title: 'Trace HTML parsing order',
            explanation: 'When the parser hits <script src="app.js"></script> in <head> without defer, it pauses parsing and runs app.js immediately.',
          },
          {
            title: 'Check DOM state at that moment',
            explanation: '<body> and its <h1> have not been parsed yet, so document.querySelector("h1") returns null. Adding defer or moving <script> to the end of <body> fixes it.',
          },
        ],
        tags: ['defer', 'execution-order', 'dom'],
      },
      {
        id: 'w09-q7',
        moduleId: 'w09',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'DOM Selection & Manipulation APIs',
        prompt: 'Which statements about DOM selection and manipulation are TRUE? (Select all that apply.)',
        options: [
          { id: 'a', label: 'document.querySelectorAll("li") returns a NodeList of all matching <li> elements (empty if none match).' },
          { id: 'b', label: 'document.getElementById("#header") is the correct syntax to select id="header".' },
          { id: 'c', label: 'element.classList.toggle("hidden") adds "hidden" if absent and removes it if already present.' },
          { id: 'd', label: 'document.createElement("li") automatically inserts the new element onto the page without calling append().' },
        ],
        correctOptionIds: ['a', 'c'],
        expectedAnswer: 'A and C (getElementById takes "header" without #, and createElement requires append/appendChild to appear in the DOM).',
        hint: 'Check whether getElementById uses a CSS selector and whether createElement attaches to the document.',
        steps: [
          {
            title: 'Check A and C',
            explanation: 'querySelectorAll returns a NodeList (possibly empty, length 0), and classList.toggle flips a class on/off.',
          },
          {
            title: 'Spot why B and D are false',
            explanation: 'getElementById takes "header" without #. createElement only creates a detached node in memory until you call parent.append(el).',
          },
        ],
        tags: ['dom', 'querySelectorAll', 'classList', 'createElement'],
      },
      {
        id: 'w09-q8',
        moduleId: 'w09',
        kind: 'match',
        difficulty: 'Core',
        title: 'textContent vs innerHTML & classList vs Inline Styles',
        prompt:
          'Match each DOM property or method to its exact behavior and best-practice role when updating a web page from JavaScript.',
        matchSpec: {
          pairs: [
            {
              id: 'p1',
              prompt: 'el.textContent = userText',
              expectedLabel: 'Inserts plain text safely without parsing HTML tags (prevents XSS).',
            },
            {
              id: 'p2',
              prompt: 'el.innerHTML = markup',
              expectedLabel: 'Parses a string as HTML markup (use only with trusted templates).',
            },
            {
              id: 'p3',
              prompt: 'el.classList.toggle("active")',
              expectedLabel: 'Switches CSS classes cleanly while keeping visual rules in stylesheets.',
            },
            {
              id: 'p4',
              prompt: 'el.style.color = "red"',
              expectedLabel: 'Applies high-specificity inline CSS directly on the DOM element.',
            },
          ],
          bank: [
            'Parses a string as HTML markup (use only with trusted templates).',
            'Applies high-specificity inline CSS directly on the DOM element.',
            'Automatically saves the element state into localStorage.',
            'Inserts plain text safely without parsing HTML tags (prevents XSS).',
            'Switches CSS classes cleanly while keeping visual rules in stylesheets.',
          ],
        },
        expectedAnswer:
          'textContent inserts plain text safely without parsing HTML tags (preventing XSS injection), whereas innerHTML parses HTML markup. classList separates styling into CSS rules and toggles multiple style properties cleanly without inline-style specificity overrides.',
        hint: 'Consider both security (what if a user types <script> or <img>?) and maintainability.',
        steps: [
          {
            title: 'textContent vs innerHTML',
            explanation:
              'textContent treats the assigned string strictly as text, preventing cross-site scripting (XSS) if user input contains HTML tags. Use innerHTML only for trusted HTML templates.',
          },
          {
            title: 'classList vs element.style',
            explanation:
              'Toggling a CSS class (e.g., classList.toggle("active")) keeps visual rules in CSS stylesheets, supports hover/media-query/transition rules, and avoids high-specificity inline styles.',
          },
        ],
        tags: ['textContent', 'innerHTML', 'classList', 'security'],
      },
    ],
  },
  {
    id: 'w10',
    number: '10',
    title: '10 · Third Project (Interactive App)',
    courseUrl: 'https://kasperknop.github.io/WEB1/10-third-project/',
    unit: 'JavaScript & DOM',
    overview:
      'Session 10 brings HTML, CSS, JavaScript, DOM events, timing functions, and localStorage together into an interactive browser game. The focus is on building a clean Minimum Viable Product (MVP) using only the native DOM API—breaking game state, UI rendering, timers, and persistence into modular functions.',
    keyConcepts: [
      'Project constraint: Use only the DOM API, CSS, and vanilla JavaScript—no <canvas>, no WebGL, and no external libraries, frameworks, or game engines.',
      'Target 1920×1080 desktop display cleanly, include instructions on how to play, and host the finished game via GitHub Pages.',
      'Start with an MVP around the core player loop (guessing, reacting, clicking, or choosing) before adding animations or extra mechanics.',
      'Split logic into modular functions such as checkAnswer(), updateScore(), renderUI(), and resetGame() rather than one giant script.',
      'Always clear old intervals/timeouts with clearInterval(timerId) / clearTimeout(timeoutId) before starting a new round so timers never stack.',
      'Persist high scores, progress, or settings in localStorage using JSON.stringify and JSON.parse.',
    ],
    learningObjectives: [
      'Apply the official Session 10 browser game rules (DOM-only, localStorage persistence, no external engines/Canvas, 1920×1080 desktop).',
      'Decompose an interactive app into UI, game logic, timer, and persistence modules.',
      'Manage game loops and countdowns safely with setInterval, clearInterval, and setTimeout.',
      'Serialize and restore structured game state objects cleanly with JSON and localStorage.',
    ],
    examTraps: [
      'Starting a new setInterval on button click without calling clearInterval(timerId) first creates multiple overlapping timers that double-speed the countdown.',
      'Checking if (timeLeft === 0) without stopping the interval lets timeLeft keep counting into negative numbers (-1, -2, ...).',
      'Mutating a live state object and assuming localStorage updated automatically—you must call localStorage.setItem(key, JSON.stringify(state)) again after state changes.',
      'Using Canvas or external libraries violates the Session 10 project requirements.',
    ],
    walkthrough: [
      {
        title: '1. MVP-First Breakdown & Project Constraints',
        explanation:
          'Before writing code, identify the core player interaction (e.g., Memory Card match, Quiz, Reaction/Whack-a-Mole, or Hangman) and separate your app into four parts: state data, DOM rendering, event handlers, and localStorage persistence. Remember: vanilla DOM + CSS only (no Canvas/WebGL or external frameworks).',
        codeBlock: {
          language: 'javascript',
          label: 'game-structure.js',
          code: `// Central game state
const state = {
  score: 0,
  bestScore: Number(localStorage.getItem("bestScore")) || 0,
  timeLeft: 30,
  isRunning: false,
};

function updateScore(points) {
  state.score += points;
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    localStorage.setItem("bestScore", state.bestScore);
  }
  renderUI();
}`,
        },
        keyTakeaway: 'Keep all game data in one state object and re-render DOM elements from that state.',
      },
      {
        title: '2. Safe Timers with setInterval & clearInterval',
        explanation:
          'Games that count down seconds or spawn targets rely on setInterval. Store the returned timer ID in a let variable outside the function, call clearInterval(timerId) before starting a new timer, and call clearInterval(timerId) again when the game ends.',
        codeBlock: {
          language: 'javascript',
          label: 'game-timer.js',
          code: `let timerId = null;

function startGame() {
  clearInterval(timerId); // Prevent stacked timers on restart
  state.score = 0;
  state.timeLeft = 30;
  state.isRunning = true;

  timerId = setInterval(() => {
    state.timeLeft--;
    if (state.timeLeft <= 0) {
      clearInterval(timerId);
      state.isRunning = false;
    }
    renderUI();
  }, 1000);
}`,
        },
        keyTakeaway: 'Always clearInterval(timerId) both when stopping and before restarting a timer.',
      },
      {
        title: '3. Saving & Loading Game State Snapshots',
        explanation:
          'For multi-field game progress (player name, level, unlocked upgrades, settings), bundle fields into a single object and save it under one localStorage key using JSON.stringify. On load, parse with JSON.parse and merge with defaults if null.',
        codeBlock: {
          language: 'javascript',
          label: 'save-load.js',
          code: `const STORAGE_KEY = "web1-game-save";

function saveGame(gameState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
}

function loadGame() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw === null) {
    return { score: 0, level: 1, soundOn: true };
  }
  return JSON.parse(raw);
}`,
        },
        keyTakeaway: 'localStorage saves snapshots—re-run saveGame() whenever state changes.',
      },
    ],
    cheatSheet: [
      {
        id: 'w10-c1',
        moduleId: 'w10',
        category: 'Project Rules',
        item: 'Session 10 Browser Game Constraints',
        syntax: 'DOM API + CSS + Vanilla JS + localStorage',
        description:
          'Must use DOM API (no Canvas/WebGL), no external libraries/engines, include instructions, persist data with localStorage, work at 1920×1080, and deploy on GitHub Pages.',
        highYield: true,
      },
      {
        id: 'w10-c2',
        moduleId: 'w10',
        category: 'Timing Functions',
        item: 'setTimeout / clearTimeout',
        syntax: 'const id = setTimeout(fn, delayMs); clearTimeout(id);',
        description:
          'Schedules a one-time callback after delayMs milliseconds. Cancel pending execution with clearTimeout(id) (useful for debouncing or temporary messages).',
        example: 'clearTimeout(id);\nid = setTimeout(() => status.textContent = "", 1000);',
        highYield: true,
      },
      {
        id: 'w10-c3',
        moduleId: 'w10',
        category: 'Timing Functions',
        item: 'setInterval / clearInterval',
        syntax: 'const id = setInterval(fn, intervalMs); clearInterval(id);',
        description:
          'Repeats fn every intervalMs milliseconds until stopped with clearInterval(id). Always clear existing IDs before restarting.',
        example: 'if (timeLeft <= 0) clearInterval(timerId);',
        highYield: true,
      },
      {
        id: 'w10-c4',
        moduleId: 'w10',
        category: 'State & Persistence',
        item: 'JSON Snapshot Save / Load',
        syntax: 'localStorage.setItem(key, JSON.stringify(state))',
        description:
          'JSON.stringify creates a text snapshot at that moment. Mutating state in memory later does NOT update localStorage until setItem is called again.',
        example: 'const loaded = JSON.parse(localStorage.getItem(key));',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w10-q1',
        moduleId: 'w10',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Game State Snapshot via JSON.stringify & JSON.parse',
        prompt: 'What two numbers are printed to the console after saving, resetting in memory, and restoring from JSON?',
        codeSnippet: {
          language: 'javascript',
          code: `const state = { player: "Alex", score: 10, combo: 2 };
const saved = JSON.stringify(state);

state.score = 0; // reset in memory

const loaded = JSON.parse(saved);
loaded.score += 5 * loaded.combo;

console.log(state.score, loaded.score);`,
        },
        options: [
          { id: 'a', label: '0 10' },
          { id: 'b', label: '20 20' },
          { id: 'c', label: '0 15' },
          { id: 'd', label: '0 20' },
        ],
        correctOptionIds: ['d'],
        expectedAnswer: '0 20',
        hint: 'JSON.parse creates a brand-new object from the saved string; modifying state later does not change saved.',
        steps: [
          {
            title: 'Serialize snapshot',
            explanation: 'saved holds the string \'{"player":"Alex","score":10,"combo":2}\' captured before state.score was reset.',
          },
          {
            title: 'Reset in-memory state',
            explanation: 'state.score becomes 0, leaving the saved string untouched.',
          },
          {
            title: 'Parse and update loaded object',
            explanation: 'loaded is a separate object with score = 10 and combo = 2. loaded.score += 5 * 2 sets loaded.score to 20. Output: 0 20.',
          },
        ],
        tags: ['JSON', 'state', 'predict-output'],
      },
      {
        id: 'w10-q2',
        moduleId: 'w10',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Unstopped & Overlapping Game Timer',
        prompt: 'Why does the countdown keep running below 0 after "Game Over", and why does clicking Start twice make timeLeft drop twice as fast?',
        codeSnippet: {
          language: 'javascript',
          code: `let timeLeft = 30;
let timerId;

function startGame() {
  timerId = setInterval(() => {
    timeLeft--;
    if (timeLeft === 0) {
      console.log("Game Over");
    }
  }, 1000);
}`,
        },
        options: [
          {
            id: 'a',
            label: 'Call clearInterval(timerId) both at the start of startGame() (plus reset timeLeft = 30) and inside the callback when timeLeft <= 0.',
          },
          {
            id: 'b',
            label: 'Replace setInterval(..., 1000) with setTimeout(..., 1000) and remove the timeLeft check.',
          },
          {
            id: 'c',
            label: 'Declare let timerId inside startGame() instead of outside so each click gets a separate timer.',
          },
          {
            id: 'd',
            label: 'Use return inside if (timeLeft === 0) instead of clearInterval(timerId) to stop the interval.',
          },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'Two timer bugs: (1) clearInterval(timerId) is never called when timeLeft reaches 0, so the interval runs forever into negative numbers; (2) startGame() does not call clearInterval(timerId) or reset timeLeft before creating a new interval, causing stacked timers.',
        hint: 'What happens to an interval created by setInterval if clearInterval is never called?',
        steps: [
          {
            title: 'Missing stop condition',
            explanation: 'Logging "Game Over" does not stop setInterval—the callback keeps firing every second, decrementing timeLeft to -1, -2, etc.',
          },
          {
            title: 'Overlapping intervals on restart',
            explanation: 'Calling startGame() a second time overwrites timerId without clearing the first interval, so two callbacks decrement timeLeft simultaneously.',
          },
          {
            title: 'Fix both timer leaks',
            explanation: 'Call clearInterval(timerId) at the start of startGame() (and reset timeLeft = 30), and call clearInterval(timerId) when timeLeft <= 0.',
            codeBlock: {
              language: 'javascript',
              code: `function startGame() {
  clearInterval(timerId);
  timeLeft = 30;
  timerId = setInterval(() => {
    timeLeft--;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      console.log("Game Over");
    }
  }, 1000);
}`,
            },
          },
        ],
        tags: ['setInterval', 'clearInterval', 'spot-bug'],
      },
      {
        id: 'w10-q3',
        moduleId: 'w10',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Session 10 Browser Game Technology Rules',
        prompt:
          'True or False: For the WEB1 Third Project browser game, you are allowed to use HTML5 <canvas> or a lightweight JS game library as long as the game displays correctly at 1920×1080.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False — the game must be built strictly with the DOM API (no Canvas or WebGL), and external libraries, frameworks, and game engines are not allowed.',
        hint: 'Recall the explicit technology restrictions in the Session 10 assignment brief.',
        steps: [
          {
            title: 'Check rendering restriction',
            explanation: 'The brief explicitly requires the game to be based on the DOM API: "no Canvas or WebGL".',
          },
          {
            title: 'Check dependency restriction',
            explanation: 'External libraries, frameworks, and game engines are forbidden—only vanilla HTML, CSS, and JavaScript may be used.',
          },
        ],
        tags: ['project-rules', 'dom', 'true-false'],
      },
      {
        id: 'w10-q4',
        moduleId: 'w10',
        kind: 'conceptual',
        difficulty: 'Medium',
        title: 'Modular Architecture & MVP Game Flow',
        prompt:
          'How should you organize the JavaScript architecture of a DOM-based browser game (such as a quiz, memory match, or whack-a-mole app) before writing all the polish features?',
        options: [
          {
            id: 'a',
            label: 'Put all game logic, timers, DOM updates, and localStorage calls inside a single click handler so everything runs in one place.',
          },
          {
            id: 'b',
            label: 'Build animations, sound effects, and extra levels first, then add the core player loop at the end.',
          },
          {
            id: 'c',
            label: 'Start with an MVP for the core player loop and split code into central state, modular logic functions, DOM rendering, event listeners, and localStorage persistence.',
          },
          {
            id: 'd',
            label: 'Store all game state in CSS classes on <body> and switch rendering to HTML5 <canvas> with an external game engine.',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer:
          'Start with an MVP implementing the core player loop, and separate the code into modular responsibilities: central game state, pure game logic functions (e.g., checkAnswer, updateScore, resetGame), DOM rendering functions, event listeners, and localStorage persistence.',
        hint: 'Think about the four main systems in any interactive app: UI, logic, state/score, and persistence.',
        steps: [
          {
            title: 'Build the MVP core loop first',
            explanation:
              'Identify what the player does most of the time (clicking a target, picking an answer, flipping a card) and make that loop playable end-to-end before adding animations or extra levels.',
          },
          {
            title: 'Separate concerns into small functions',
            explanation:
              'Use dedicated functions like startGame(), checkAnswer(), updateScore(), renderUI(), and resetGame() so state updates, DOM manipulation, and localStorage saving remain easy to debug and explain.',
          },
        ],
        tags: ['architecture', 'mvp', 'modular-code'],
      },
    ],
  },
];
