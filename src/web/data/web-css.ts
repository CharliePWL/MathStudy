import type { WebModuleData } from '../types';

export const WEB_CSS_MODULES: WebModuleData[] = [
  {
    id: 'w02',
    number: '02',
    title: '02 · CSS Fundamentals',
    courseUrl: 'https://kasperknop.github.io/WEB1/02-css/',
    unit: 'CSS & Layout',
    overview:
      'CSS (Cascading Style Sheets) controls the visual presentation of HTML documents—colors, typography, spacing, borders, and sizing. In this session, you learn how CSS rules attach to elements, which properties inherit down the DOM tree, how the Cascade and Specificity resolve conflicting rules, and how the CSS Box Model determines every element\'s rendered size.',
    keyConcepts: [
      'Applying CSS via external <link rel="stylesheet">, internal <style>, and inline style="..." attributes',
      'Core text and color properties: color, background-color, font-family (NOT font-name), font-size, font-weight, text-align',
      'Color formats: hex (#rrggbb / #rrggbbaa), rgb() / rgba(), hsl(), and CSS custom properties (--brand: ...; var(--brand))',
      'CSS Inheritance: typography properties inherit (color, font-family), while box properties do not (border, padding, margin, background)',
      'Cascade & Specificity: !important > inline style > #id (1,0,0) > .class / :pseudo-class / [attr] (0,1,0) > element / ::pseudo-element (0,0,1); ties resolved by source order',
      'Sizing units: px (absolute), % (relative to parent), em (relative to element/parent font-size), rem (relative to root <html> font-size)',
      'The CSS Box Model: content + padding + border + margin, and box-sizing: content-box (default) vs border-box',
      'Normal flow and display modes: block vs inline vs inline-block, and styling a horizontal <nav> list',
    ],
    learningObjectives: [
      'Link an external CSS stylesheet cleanly in <head> and write valid property-value declarations',
      'Compute specificity weights for competing selectors and predict the winning color or style',
      'Distinguish inherited properties from non-inherited box model properties',
      'Calculate an element\'s exact rendered width and height under both content-box and border-box',
      'Choose appropriate sizing units (rem for typography, % for fluid containers, px for hairlines/borders)',
    ],
    examTraps: [
      'Invalid property names on WISEflow: CSS uses `font-family:` (NOT `font-name:` or `font-style:` for typeface) and `color:` for text color (NOT `font-color:` or `text-color:`).',
      'Specificity math: one `#id` selector `(1,0,0)` ALWAYS beats any number of `.class` selectors like `.a.b.c.d` `(0,4,0)`. Universal `*` and combinators (`>`, `+`, space) add `0` specificity.',
      'Default `box-sizing: content-box` adds `padding` and `border` ON TOP of `width`. A `width: 400px` box with `padding: 50px` and `border: 10px solid` renders `520px` wide—not `400px`!',
      '`em` compounds when nested because it multiplies the parent/current element\'s font-size, whereas `rem` always references the root `<html>` font-size.',
      '`<li>` elements with `display: inline` lose their bullet markers and ignore `width`/`height`; use `padding` on `<a>` or `display: inline-block` / Flexbox for nav links.',
    ],
    walkthrough: [
      {
        title: '1. Linking CSS & Valid Core Properties',
        explanation:
          'Keep presentation separate from structure by linking an external `.css` file inside `<head>`. CSS rules follow the syntax `selector { property: value; }`. Always use exact standard property names such as `color`, `background-color`, `font-family`, `font-size`, and `text-align`.',
        codeBlock: {
          language: 'css',
          label: 'styles.css — Custom properties & core typography',
          code: `:root {
  --bg-page: #f8fafc;
  --text-main: #0f172a;
  --accent: hsl(217, 91%, 60%);
}

body {
  background-color: var(--bg-page);
  color: var(--text-main);
  font-family: system-ui, -apple-system, sans-serif;
  line-height: 1.6;
  margin: 0;
}

h1 {
  text-align: center;
  color: var(--accent);
}`,
        },
        keyTakeaway:
          'Text properties like `color`, `font-family`, and `line-height` set on `body` automatically inherit to headings and paragraphs unless overridden.',
      },
      {
        title: '2. Specificity & The Cascade',
        explanation:
          'When multiple rules target the same element and set the same property, CSS resolves the conflict in order: (1) `!important` declarations, (2) inline `style="..."` attributes, (3) highest specificity `(IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements)`, and (4) whichever rule appears later in source order.',
        codeBlock: {
          language: 'css',
          label: 'Comparing selector weights',
          code: `/* Specificity: (0, 0, 1) */
p { color: gray; }

/* Specificity: (0, 1, 1) — wins over p */
.card p { color: navy; }

/* Specificity: (1, 0, 1) — wins over .card p (1 ID > any # of classes) */
#intro p { color: teal; }

/* Specificity: (0, 1, 1) — loses to #intro p, even though it comes later */
p.highlight { color: crimson; }`,
        },
        keyTakeaway:
          'Compare specificity left-to-right like three separate columns `(ID, Class, Element)`. An ID in column 1 beats 10 classes in column 2.',
      },
      {
        title: '3. The Box Model & box-sizing',
        explanation:
          'Every HTML element is a rectangular box made of four concentric layers: Content (innermost), Padding (space inside border), Border, and Margin (space outside border). Under the default `box-sizing: content-box`, `width` sets only the content area. Setting `box-sizing: border-box` makes `width` include content + padding + border.',
        codeBlock: {
          language: 'css',
          label: 'Matching a 520px content-box element with border-box',
          code: `.box {
  width: 400px;
  padding: 50px;
  border: 10px solid #334155;
  margin: 20px;
  /* content-box total width = 400 + 2*50 + 2*10 = 520px */
}

.alternate {
  box-sizing: border-box;
  width: 520px; /* total border-box width is explicitly 520px */
  /* inner content width shrinks to 520 - 100 - 20 = 400px */
}`,
        },
        keyTakeaway:
          'Many modern stylesheets start with `*, *::before, *::after { box-sizing: border-box; }` so `width` and `height` always match the visible box.',
      },
      {
        title: '4. Sizing Units: px, %, em, and rem',
        explanation:
          'Pixels (`px`) are fixed units ideal for borders or subtle shadows. Percentages (`%`) scale relative to the parent element\'s dimension. `rem` scales relative to the root `<html>` font-size (default `16px`), keeping typography consistent, while `em` scales relative to the element\'s own (or inherited) font-size.',
        codeBlock: {
          language: 'css',
          label: 'rem vs em nesting behavior',
          code: `html { font-size: 16px; }

.outer {
  width: 400px;
  font-size: 2em;    /* 2 * 16px = 32px */
}

.inner-rem {
  width: 50%;        /* 50% of 400px = 200px */
  font-size: 2rem;   /* 2 * 16px (root) = 32px */
}

.inner-em {
  font-size: 2em;    /* 2 * 32px (parent .outer) = 64px! */
}`,
        },
        keyTakeaway:
          'Use `rem` for font sizes and spacing so user browser font-size preferences work without unexpected nested compounding.',
      },
      {
        title: '5. Normal Flow & Styling a Navigation Bar',
        explanation:
          'Block elements (`<div>`, `<p>`, `<ul>`, `<li>`) stack vertically and expand to fill available width; inline elements (`<a>`, `<span>`) flow side by side. Turning `nav li` into `display: inline` removes list bullets and puts links on one row, while pseudo-class `:hover` and `.active` provide interactive feedback.',
        codeBlock: {
          language: 'css',
          label: 'Horizontal nav from normal flow',
          code: `nav {
  text-align: center;
  background: #2196f3;
  padding-block: 1rem;
}
nav ul { margin: 0; padding: 0; }
nav li { display: inline; }
nav a {
  text-decoration: none;
  color: white;
  padding: 1rem;
}
nav a:hover { background: #1976d275; }
nav a.active { background: #1976d2; }`,
        },
        keyTakeaway:
          'Use `padding` rather than fixed widths on nav links so text labels never overflow when words vary in length.',
      },
    ],
    cheatSheet: [
      {
        id: 'w02-c01',
        moduleId: 'w02',
        category: 'Core Properties',
        item: 'Valid Typography & Color Properties',
        syntax: 'color: #1e293b; font-family: Arial, sans-serif; font-size: 1rem;',
        description: 'Official CSS uses `color` (not `font-color`) and `font-family` (not `font-name`).',
        example: 'p { color: #334155; font-family: "Open Sans", sans-serif; }',
        highYield: true,
      },
      {
        id: 'w02-c02',
        moduleId: 'w02',
        category: 'Specificity',
        item: 'Specificity Hierarchy (ID, Class, Element)',
        syntax: '!important > style="" > #id (1,0,0) > .class / :hover / [attr] (0,1,0) > tag / ::before (0,0,1)',
        description: 'Compare ID count first, then class/attribute/pseudo-class count, then element count. Ties go to the last rule in CSS.',
        example: '#nav a.active /* (1,1,1) */ beats .menu ul li a.active /* (0,2,3) */',
        highYield: true,
      },
      {
        id: 'w02-c03',
        moduleId: 'w02',
        category: 'Inheritance',
        item: 'Inherited vs Non-Inherited Properties',
        syntax: 'Inherited: color, font-*, text-align, line-height | Non-inherited: border, padding, margin, background, width',
        description: 'Text styling cascades down to child elements automatically; layout and box borders apply only to the matched element.',
        highYield: true,
      },
      {
        id: 'w02-c04',
        moduleId: 'w02',
        category: 'Box Model',
        item: 'box-sizing: content-box vs border-box',
        syntax: 'box-sizing: border-box;',
        description: 'Under `content-box` (default), rendered width = `width + padding-left/right + border-left/right`. Under `border-box`, `width` already includes padding and border.',
        example: 'width: 400px; padding: 20px; border: 5px solid; /* content-box => 450px, border-box => 400px */',
        highYield: true,
      },
      {
        id: 'w02-c05',
        moduleId: 'w02',
        category: 'Units',
        item: 'px, %, em, rem',
        syntax: '1rem = root <html> font-size (usually 16px)',
        description: '`rem` stays consistent everywhere; `em` scales relative to parent/current font-size; `%` scales relative to parent dimension.',
        highYield: true,
      },
      {
        id: 'w02-c06',
        moduleId: 'w02',
        category: 'Colors & Variables',
        item: 'Hex, RGB/HSL & CSS Custom Properties',
        syntax: '--accent: #2563eb; color: var(--accent);',
        description: 'Custom properties defined in `:root` let you reuse theme colors consistently across the stylesheet.',
        example: 'background: rgba(37, 99, 235, 0.15);',
      },
      {
        id: 'w02-c07',
        moduleId: 'w02',
        category: 'Selectors',
        item: 'Combinators & Pseudo-Classes',
        syntax: 'A B (descendant) | A > B (direct child) | a:hover | li:nth-of-type(2)',
        description: 'Combinators express DOM relationships without adding specificity; pseudo-classes target element state or position.',
      },
    ],
    questions: [
      {
        id: 'w02-q01',
        moduleId: 'w02',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Valid CSS Property Names (Exam Trap)',
        prompt:
          'You want to change a paragraph\'s text color to dark blue and switch its typeface to Georgia. Which CSS declaration block uses only valid standard CSS properties?',
        options: [
          { id: 'a', label: 'font-color: darkblue; font-name: Georgia, serif;' },
          { id: 'b', label: 'color: darkblue; font-family: Georgia, serif;' },
          { id: 'c', label: 'text-color: darkblue; font-type: Georgia, serif;' },
          { id: 'd', label: 'color: darkblue; font-name: Georgia, serif;' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'color: darkblue; font-family: Georgia, serif;',
        hint: 'CSS uses a plain word for foreground text color and the word "family" for the typeface list.',
        steps: [
          {
            title: 'Check text color property',
            explanation: 'CSS uses `color` for foreground text color. `font-color` and `text-color` do not exist and are ignored by browsers.',
          },
          {
            title: 'Check typeface property',
            explanation: 'CSS uses `font-family` (accepting a prioritized fallback list like `Georgia, serif`). `font-name` and `font-type` are invalid.',
          },
        ],
        tags: ['properties', 'syntax', 'wiseflow-trap'],
      },
      {
        id: 'w02-q02',
        moduleId: 'w02',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Predict Rendered Border-Box Width',
        prompt:
          'Given the CSS below (using the browser\'s default `box-sizing`), what is the total rendered border-box width of `.panel` (from outer left border to outer right border), and what would the inner content width become if you added `box-sizing: border-box;`?',
        codeSnippet: {
          language: 'css',
          label: 'panel.css',
          code: `.panel {
  width: 300px;
  padding: 20px 30px;
  border: 5px solid #1e293b;
  margin: 16px;
}`,
        },
        options: [
          { id: 'a', label: '350px rendered border-box width (and 250px content width with border-box)' },
          { id: 'b', label: '370px rendered border-box width (and 230px content width with border-box)' },
          { id: 'c', label: '402px rendered border-box width (and 198px content width with border-box)' },
          { id: 'd', label: '335px rendered border-box width (and 265px content width with border-box)' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: '370px rendered border-box width (and 230px content width if switched to border-box)',
        hint: 'In `padding: 20px 30px`, 20px is top/bottom and 30px is left/right. Remember margin sits outside the border.',
        steps: [
          {
            title: 'Identify horizontal box layers',
            explanation:
              '`padding: 20px 30px` applies `30px` on the left and `30px` on the right. `border: 5px solid` adds `5px` on the left and `5px` on the right.',
          },
          {
            title: 'Compute default content-box width',
            explanation:
              'Rendered border-box width = `300 + 30 + 30 + 5 + 5 = 370px`. (The `16px` margin creates external spacing around the box, not inside the box\'s own width.)',
          },
          {
            title: 'Compare with box-sizing: border-box',
            explanation:
              'With `box-sizing: border-box`, the border box is fixed at `300px`, so the inner content area shrinks to `300 - 60 - 10 = 230px`.',
          },
        ],
        tags: ['box-model', 'box-sizing', 'predict-output'],
      },
      {
        id: 'w02-q03',
        moduleId: 'w02',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Predict Winning Cascade Color',
        prompt:
          'What text color will the `<p id="lead" class="note special">Hello</p>` element render with?',
        codeSnippet: {
          language: 'css',
          label: 'cascade.css',
          code: `p.note.special { color: purple; }
#lead { color: teal; }
p#lead.note { color: crimson; }
.note.special { color: green; }`,
        },
        options: [
          { id: 'a', label: 'purple' },
          { id: 'b', label: 'teal' },
          { id: 'c', label: 'crimson' },
          { id: 'd', label: 'green' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'crimson',
        hint: 'Count `(IDs, Classes/Pseudo-classes, Elements)` for every rule that matches `<p id="lead" class="note special">`.',
        steps: [
          {
            title: 'Compute specificity for each rule',
            explanation:
              '`p.note.special` -> `(0, 2, 1)`\n`#lead` -> `(1, 0, 0)`\n`p#lead.note` -> `(1, 1, 1)`\n`.note.special` -> `(0, 2, 0)`',
          },
          {
            title: 'Pick the highest specificity',
            explanation:
              '`p#lead.note` has 1 ID, 1 class, and 1 element `(1, 1, 1)`, beating `#lead` `(1, 0, 0)` and the class-only selectors. Therefore `crimson` wins.',
          },
        ],
        tags: ['specificity', 'cascade', 'predict-output'],
      },
      {
        id: 'w02-q04',
        moduleId: 'w02',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Broken Specificity Override',
        prompt:
          'A developer wrote `.btn.btn-danger` below `#sidebar button` expecting the Delete button inside `#sidebar` to turn red, but the button stays blue. Which option accurately diagnoses the bug and fixes it cleanly without using `!important`?',
        codeSnippet: {
          language: 'html',
          label: 'index.html + styles.css',
          code: `<aside id="sidebar">
  <button class="btn btn-danger">Delete</button>
</aside>

<style>
  #sidebar button {
    background-color: #2563eb;
    color: white;
  }

  .btn.btn-danger {
    background-color: #dc2626;
  }
</style>`,
        },
        options: [
          { id: 'a', label: '.btn.btn-danger only targets elements with two classes; remove .btn so .btn-danger matches.' },
          { id: 'b', label: '#sidebar button has specificity (1,0,1) which beats .btn.btn-danger (0,2,0); replace #sidebar button with .sidebar .btn (or use #sidebar .btn-danger).' },
          { id: 'c', label: 'CSS rules inside <style> tags ignore class selectors when an ancestor has an id; move the CSS to an external stylesheet.' },
          { id: 'd', label: 'background-color cannot override an earlier background-color on <button>; use the background shorthand instead.' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: '#sidebar button has specificity (1,0,1) which beats .btn.btn-danger (0,2,0); lower the base selector to .sidebar .btn or raise the modifier to #sidebar .btn-danger.',
        hint: 'Source order only breaks ties when specificities are equal. Compare `(1,0,1)` against `(0,2,0)`.',
        steps: [
          {
            title: 'Diagnose the specificity mismatch',
            explanation:
              '`#sidebar button` contains an ID selector `(1, 0, 1)`, whereas `.btn.btn-danger` has only two class selectors `(0, 2, 0)`. An ID always beats classes regardless of file order.',
          },
          {
            title: 'Apply a clean fix',
            explanation:
              'Avoid IDs in styling selectors: replace `#sidebar button` with `.sidebar .btn` `(0, 2, 0)` so `.btn.btn-danger` `(0, 2, 0)` ties and wins by source order (or use `.sidebar .btn-danger` `(0, 2, 0)` after `.sidebar .btn`).',
          },
        ],
        tags: ['specificity', 'spot-bug'],
      },
      {
        id: 'w02-q05',
        moduleId: 'w02',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'rem vs em Font-Size Computation',
        prompt:
          'Given the CSS below, what is the computed `font-size` in pixels of `.title` and `.subtitle`?',
        codeSnippet: {
          language: 'css',
          label: 'units.css',
          code: `/* HTML: <div class="card"><h2 class="title">...</h2><p class="subtitle">...</p></div> */
html { font-size: 16px; }
.card { font-size: 1.5em; }
.title { font-size: 2rem; }
.subtitle { font-size: 2em; }`,
        },
        options: [
          { id: 'a', label: '.title is 32px and .subtitle is 32px' },
          { id: 'b', label: '.title is 48px and .subtitle is 32px' },
          { id: 'c', label: '.title is 32px and .subtitle is 48px' },
          { id: 'd', label: '.title is 48px and .subtitle is 48px' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: '.title is 32px (2 * 16px root); .subtitle is 48px (2 * 24px parent .card) when nested inside .card.',
        hint: '`rem` always multiplies `html` (`16px`). `em` multiplies the parent element\'s computed font-size (`1.5 * 16px`).',
        steps: [
          {
            title: 'Compute .card font-size',
            explanation: '`.card` inherits from `html` (`16px`), so `1.5em` = `1.5 * 16px = 24px`.',
          },
          {
            title: 'Compute .title (rem)',
            explanation: '`2rem` always references the root `<html>` element (`16px`), giving `2 * 16px = 32px`.',
          },
          {
            title: 'Compute .subtitle (em inside .card)',
            explanation: 'Assuming `.subtitle` is inside `.card`, `2em` multiplies `.card`\'s `24px`, giving `2 * 24px = 48px`.',
          },
        ],
        tags: ['units', 'rem', 'em', 'predict-output'],
      },
      {
        id: 'w02-q06',
        moduleId: 'w02',
        kind: 'mcq_multi',
        difficulty: 'Core',
        title: 'Which CSS Properties Inherit Automatically?',
        prompt:
          'If you set the following properties on `<body>`, which ones are inherited automatically by a child `<p>` element? (Select all that apply.)',
        options: [
          { id: 'a', label: 'color: #1e293b;' },
          { id: 'b', label: 'border: 2px solid #cbd5e1;' },
          { id: 'c', label: 'font-family: "Inter", sans-serif;' },
          { id: 'd', label: 'padding: 24px;' },
          { id: 'e', label: 'line-height: 1.5;' },
        ],
        correctOptionIds: ['a', 'c', 'e'],
        expectedAnswer: 'color, font-family, and line-height inherit; border and padding do not.',
        hint: 'Ask yourself: would a webpage look broken if every child paragraph copied `body`\'s box border and padding?',
        steps: [
          {
            title: 'Check typography and text properties',
            explanation: '`color`, `font-family`, and `line-height` are inherited properties so text stays consistent across nested tags.',
          },
          {
            title: 'Exclude box model properties',
            explanation: '`border` and `padding` apply only to `<body>` itself and are never inherited automatically.',
          },
        ],
        tags: ['inheritance', 'box-model'],
      },
      {
        id: 'w02-q07',
        moduleId: 'w02',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Combinator Specificity Weight',
        prompt:
          'True or False: The child combinator `>` in `ul > li` increases the selector\'s specificity compared to `ul li`.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False — combinators (>, +, ~, space) and the universal selector (*) add 0 to specificity.',
        hint: 'Both `ul > li` and `ul li` match two element names and zero classes/IDs.',
        steps: [
          {
            title: 'Calculate both specificities',
            explanation: 'Both `ul > li` and `ul li` have two type selectors (`ul` and `li`), so both have specificity `(0, 0, 2)`.',
          },
          {
            title: 'State the rule',
            explanation: 'Combinators (` `, `>`, `+`, `~`) restrict which DOM nodes match, but contribute `0` to specificity.',
          },
        ],
        tags: ['specificity', 'selectors'],
      },
      {
        id: 'w02-q08',
        moduleId: 'w02',
        kind: 'match',
        difficulty: 'Core',
        title: 'Normal Flow: Block vs Inline vs Inline-Block',
        prompt:
          'Match each CSS `display` mode (and its default HTML elements) to how it behaves with `width`, `height`, and normal-flow line wrapping.',
        matchSpec: {
          pairs: [
            {
              id: 'block',
              prompt: 'display: block (<div>, <p>)',
              expectedLabel:
                'Stacks vertically, expands to fill available width, and respects width, height, and all margins',
            },
            {
              id: 'inline',
              prompt: 'display: inline (<a>, <span>)',
              expectedLabel:
                'Flows inside text lines, sizes strictly to content, and ignores width, height, and top/bottom margin',
            },
            {
              id: 'inline-block',
              prompt: 'display: inline-block',
              expectedLabel:
                'Flows side-by-side on the same line like inline, while respecting width, height, and vertical margins',
            },
            {
              id: 'none',
              prompt: 'display: none',
              expectedLabel:
                'Removes the element from normal flow completely so it takes up zero layout space',
            },
          ],
          bank: [
            'Flows inside text lines, sizes strictly to content, and ignores width, height, and top/bottom margin',
            'Removes the element from normal flow completely so it takes up zero layout space',
            'Stacks vertically, expands to fill available width, and respects width, height, and all margins',
            'Keeps the element invisible while still reserving its original width and height in the layout',
            'Flows side-by-side on the same line like inline, while respecting width, height, and vertical margins',
          ],
        },
        expectedAnswer:
          'block (<div>, <p>) stacks and respects width/height; inline (<a>, <span>) flows inline and ignores width/height; inline-block flows inline while respecting width/height; display: none removes from flow (whereas reserving space is visibility: hidden).',
        hint: 'Think about the default `display` value of `<span>` / `<a>` versus `<div>` / `<p>`, and which mode combines inline flow with explicit sizing.',
        steps: [
          {
            title: 'Compare block and inline defaults',
            explanation:
              '`<div>` and `<p>` default to `display: block`, creating boxes that stack vertically and accept `width`, `height`, and all margins. `<a>` and `<span>` default to `display: inline`, flowing inside text lines where `width`, `height`, and top/bottom `margin` are ignored.',
          },
          {
            title: 'Distinguish inline-block and display: none',
            explanation:
              '`display: inline-block` keeps elements side by side while honoring `width`/`height`. `display: none` removes an element from flow completely (the distractor about reserving space describes `visibility: hidden`).',
          },
        ],
        tags: ['normal-flow', 'display', 'match'],
      },
    ],
  },
  {
    id: 'w03',
    number: '03',
    title: '03 · Layout & Responsive Design',
    courseUrl: 'https://kasperknop.github.io/WEB1/03-layout/',
    unit: 'CSS & Layout',
    overview:
      'HTML is naturally fluid until fixed widths or rigid boxes break small screens. This session covers the three pillars of modern responsive CSS layout: Flexbox for 1D rows/columns, CSS Grid for 2D page regions and card grids, and Media Queries for adapting breakpoints across mobile, tablet, and desktop viewports.',
    keyConcepts: [
      'Responsive foundations: <meta name="viewport" content="width=device-width, initial-scale=1.0">, fluid images (max-width: 100%), and max-width containers for readable text',
      'Flexbox (1D layout): display: flex, flex-direction (row/column), justify-content (main axis), align-items (cross axis), flex-wrap: wrap, gap',
      'CSS Grid (2D layout): display: grid, grid-template-columns, fr fractional unit, repeat(auto-fit, minmax(250px, 1fr)), gap',
      'Named grid regions: grid-template-areas + grid-area for Holy Grail layouts and overlapping stacked layers with z-index',
      'Media Queries: mobile-first (@media (min-width: ...)) vs max-width ranges and combining conditions with `and`',
      'CSS Positioning (small-scale overlays): relative, absolute, fixed, sticky, and z-index',
    ],
    learningObjectives: [
      'Prevent horizontal overflow on mobile using viewport meta, max-width, and fluid images',
      'Build wrapping tag lists, toolbars, and navbars with Flexbox and reason about main vs cross axes',
      'Create responsive multi-column card grids using repeat(auto-fit, minmax(..., 1fr)) without media queries',
      'Structure whole-page layouts or stacked card overlays using CSS Grid areas and z-index',
      'Write mobile-first @media (min-width: ...) breakpoints cleanly',
    ],
    examTraps: [
      'Forgetting `<meta name="viewport" content="width=device-width, initial-scale=1.0">` causes mobile browsers to zoom out to ~980px desktop width, breaking `@media` mobile rules.',
      'Swapping axes when `flex-direction: column` is set: `justify-content` controls the VERTICAL axis (main axis) and `align-items` controls the HORIZONTAL axis (cross axis)!',
      'Confusing `justify-content` (spacing/aligning flex items along the main axis) with `align-items` (aligning items across the cross axis).',
      'In CSS Grid, `1fr` shares ONLY the remaining free space after fixed/auto tracks and `gap` are subtracted—it does not mean equal percentage of the total container if fixed tracks or gaps exist.',
      'Mobile-first CSS writes base styles for small screens FIRST, then uses `@media (min-width: ...)` to layer wider-screen layouts—wrong rule ordering can cause base rules to override media queries if specificities match and the media query comes earlier.',
    ],
    walkthrough: [
      {
        title: '1. Basic Responsiveness (Before Flexbox or Grid)',
        explanation:
          'Even single-column pages fail on mobile or ultrawide monitors without three simple safeguards: the viewport `<meta>` tag so phones report real CSS pixels, `max-width: 100%` on images so they never cause horizontal scrolling, and `max-width` + `margin-inline: auto` on text containers so lines stay comfortable to read.',
        codeBlock: {
          language: 'html',
          label: 'EcoBottle responsive baseline',
          code: `<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>
  main {
    max-width: 1000px;
    margin-inline: auto;
    padding-inline: 1rem;
  }
  img {
    max-width: 100%;
    height: auto;
    display: block;
  }
</style>`,
        },
        keyTakeaway:
          '`max-width: 100%; height: auto;` keeps images proportional and prevents horizontal overflow.',
      },
      {
        title: '2. Flexbox for 1D Alignment & Wrapping Tags',
        explanation:
          'Set `display: flex` on a parent container to arrange direct children along a single main axis (default `row`). Add `flex-wrap: wrap` so items wrap onto new lines instead of overflowing, and `gap` for clean spacing without messy margins.',
        codeBlock: {
          language: 'css',
          label: 'Wrapping tag pills & centered navbar',
          code: `.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  list-style: none;
  padding: 0;
}

nav ul {
  display: flex;
  flex-wrap: wrap;
  justify-content: center; /* centers items on main axis */
  align-items: center;     /* aligns items on cross axis */
  list-style: none;
  padding: 0;
}`,
        },
        keyTakeaway:
          'Use Flexbox for 1D bars, navs, and wrapping pills where items size to their content or share one axis.',
      },
      {
        title: '3. CSS Grid & Responsive Card Tracks',
        explanation:
          'CSS Grid excels at 2D grids where rows and columns align strictly. Combining `repeat(auto-fit, minmax(250px, 1fr))` with `gap` automatically adjusts the number of columns as the viewport widens or narrows—zero media queries required.',
        codeBlock: {
          language: 'css',
          label: 'Responsive equal-width card grid',
          code: `.grid {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}`,
        },
        keyTakeaway:
          'Each column is at least `250px` wide and expands equally (`1fr`) until another `250px` column + `gap` can fit.',
      },
      {
        title: '4. Grid Areas & Stacking Layers',
        explanation:
          'Named `grid-template-areas` let you map out a classic "Holy Grail" layout (header, left sidebar, main, right sidebar, footer) declaratively. You can also place two elements into the exact same `grid-area: stack` and control overlap with `z-index` without `position: absolute`.',
        codeBlock: {
          language: 'css',
          label: 'Holy Grail page shell & Grid stacking',
          code: `.wrapper {
  display: grid;
  min-height: 100vh;
  grid-template: auto 1fr auto / auto 1fr auto;
  grid-template-areas:
    "header header header"
    "left   main   right"
    "footer footer footer";
}
header { grid-area: header; }
main   { grid-area: main; }

/* Stacking tags on top of an image */
.stack-box { display: grid; grid-template-areas: "stack"; }
.stack-box img { grid-area: stack; }
.stack-box .tags { grid-area: stack; z-index: 1; align-content: start; }`,
        },
        keyTakeaway:
          '`z-index` works directly on Grid and Flex items—no `position: relative` needed.',
      },
      {
        title: '5. Mobile-First Media Queries',
        explanation:
          'Write your single-column mobile styles as the default (outside any `@media` block), then layer `@media (min-width: ...)` rules for tablets and desktops. Keep breakpoints tied to where your content starts looking cramped rather than specific phone brands.',
        codeBlock: {
          language: 'css',
          label: 'Mobile-first layout progression',
          code: `/* Base (mobile): stacked 1-column layout */
.dashboard {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

/* Tablet and up */
@media (min-width: 768px) {
  .dashboard {
    grid-template-columns: 240px 1fr;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .dashboard {
    grid-template-columns: 240px 1fr 280px;
  }
}`,
        },
        keyTakeaway:
          'Mobile-first `@media (min-width: ...)` keeps small-screen CSS lean and builds complexity progressively.',
      },
    ],
    cheatSheet: [
      {
        id: 'w03-c01',
        moduleId: 'w03',
        category: 'Responsive Basics',
        item: 'Viewport Meta & Fluid Images',
        syntax: '<meta name="viewport" content="width=device-width, initial-scale=1.0"> + img { max-width: 100%; height: auto; }',
        description: 'Ensures mobile devices render at device CSS width and prevents large images from causing horizontal scrollbars.',
        highYield: true,
      },
      {
        id: 'w03-c02',
        moduleId: 'w03',
        category: 'Flexbox',
        item: 'Container Axis Alignment',
        syntax: 'display: flex; flex-direction: row | column; justify-content: ...; align-items: ...;',
        description: '`justify-content` aligns along the main axis (`flex-direction`); `align-items` aligns along the perpendicular cross axis.',
        example: 'display: flex; justify-content: space-between; align-items: center;',
        highYield: true,
      },
      {
        id: 'w03-c03',
        moduleId: 'w03',
        category: 'Flexbox',
        item: 'Wrapping & Spacing',
        syntax: 'flex-wrap: wrap; gap: 0.5rem;',
        description: 'Allows flex children to wrap onto multiple lines cleanly with consistent gaps between rows and columns.',
        highYield: true,
      },
      {
        id: 'w03-c04',
        moduleId: 'w03',
        category: 'CSS Grid',
        item: 'Responsive Auto-Fit Grid',
        syntax: 'grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));',
        description: 'Creates as many equal-width columns (`>= 250px`) as fit in the container without writing media queries.',
        highYield: true,
      },
      {
        id: 'w03-c05',
        moduleId: 'w03',
        category: 'CSS Grid',
        item: 'Grid Template Areas & Stacking',
        syntax: 'grid-template-areas: "header header" "nav main"; / grid-area: main;',
        description: 'Maps named regions across rows/columns; assigning two items to the same area stacks them using `z-index`.',
      },
      {
        id: 'w03-c06',
        moduleId: 'w03',
        category: 'Media Queries',
        item: 'Mobile-First Breakpoints',
        syntax: '@media (min-width: 768px) { ... }',
        description: 'Applies styles only when viewport width is at least `768px`, building upward from mobile defaults.',
        example: '@media (min-width: 481px) and (max-width: 1024px) { ... }',
        highYield: true,
      },
      {
        id: 'w03-c07',
        moduleId: 'w03',
        category: 'Positioning',
        item: 'relative, absolute, fixed, sticky',
        syntax: 'position: sticky; top: 0; z-index: 10;',
        description: 'Reserved for small-scale overlays (badges, tooltips, modals, sticky headers); Flexbox/Grid handle page layouts.',
      },
    ],
    questions: [
      {
        id: 'w03-q01',
        moduleId: 'w03',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Wrong Flexbox Axis Under flex-direction: column',
        prompt:
          'A developer wants to center a stack of cards **horizontally** inside a vertical column flex container, so they wrote `justify-content: center`, but the cards stay stuck to the left edge. Which option identifies the bug and the right fix?',
        codeSnippet: {
          language: 'css',
          label: 'column-flex.css',
          code: `.column-box {
  display: flex;
  flex-direction: column;
  justify-content: center;
  min-height: 400px;
}`,
        },
        options: [
          { id: 'a', label: 'flex-direction: column makes the main axis vertical, so justify-content centers vertically; use align-items: center for horizontal centering.' },
          { id: 'b', label: 'justify-content only works when flex-wrap: wrap is also declared; add flex-wrap: wrap.' },
          { id: 'c', label: 'Flexbox cannot center items horizontally in column mode; switch to display: block and margin: 0 auto on .column-box.' },
          { id: 'd', label: 'Replace justify-content: center with justify-items: center, which controls horizontal alignment in Flexbox.' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'flex-direction: column makes the main axis vertical, so justify-content centers vertically. Use align-items: center to center horizontally along the cross axis.',
        hint: 'Always ask: which direction is the main axis right now?',
        steps: [
          {
            title: 'Identify the main and cross axes',
            explanation:
              'Setting `flex-direction: column` rotates the main axis to run top-to-bottom and the cross axis to run left-to-right.',
          },
          {
            title: 'Fix the alignment property',
            explanation:
              '`justify-content: center` centered the items vertically. Change (or add) `align-items: center` to center them horizontally across the cross axis.',
          },
        ],
        tags: ['flexbox', 'axes', 'spot-bug'],
      },
      {
        id: 'w03-q02',
        moduleId: 'w03',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Predict Responsive CSS Grid Columns & Widths',
        prompt:
          'A `.grid` container has a content width of `900px` and the CSS below. How many columns will render on a single row, and what is the exact pixel width of each card?',
        codeSnippet: {
          language: 'css',
          label: 'cards.css',
          code: `.grid {
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}`,
        },
        options: [
          { id: 'a', label: '3 columns, each 300px wide' },
          { id: 'b', label: '3 columns, each ~286.67px wide' },
          { id: 'c', label: '4 columns, each 225px wide' },
          { id: 'd', label: '3 columns, each 250px wide with 150px empty space on the right' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: '3 columns, each ~286.67px wide (because 4 columns need 4*250 + 3*20 = 1060px > 900px, while 3 columns take (900 - 40) / 3 = 286.67px).',
        hint: 'Check if 4 columns of 250px PLUS three 20px gaps fit inside 900px.',
        steps: [
          {
            title: 'Test maximum columns that fit 250px minimum',
            explanation:
              '4 columns require `4 * 250px + 3 * 20px = 1060px`, which exceeds `900px`.\n3 columns require `3 * 250px + 2 * 20px = 790px`, which fits inside `900px`.',
          },
          {
            title: 'Distribute remaining space via 1fr',
            explanation:
              'Subtract the two `20px` gaps: `900px - 40px = 860px` available for tracks. Divided equally across 3 `1fr` columns gives `860 / 3 ≈ 286.67px` per column.',
          },
        ],
        tags: ['grid', 'minmax', 'fr', 'predict-output'],
      },
      {
        id: 'w03-q03',
        moduleId: 'w03',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Mobile Layout Fails to Trigger Breakpoints',
        prompt:
          'You added `@media (min-width: 768px)` to switch from 1 column to 2 columns, and set `img { max-width: 100%; }`. On desktop resizing it works, yet on a real smartphone the page renders zoomed-out like a tiny 980px desktop page. What HTML tag is missing?',
        codeSnippet: {
          language: 'html',
          label: 'index.html',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>EcoBottle</title>
    <link rel="stylesheet" href="styles.css" />
  </head>`,
        },
        options: [
          { id: 'a', label: '<meta name="responsive" content="true" />' },
          { id: 'b', label: '<meta name="viewport" content="width=device-width, initial-scale=1.0" />' },
          { id: 'c', label: '<meta http-equiv="mobile-width" content="device-width" />' },
          { id: 'd', label: '<link rel="viewport" href="mobile.css" />' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'Missing <meta name="viewport" content="width=device-width, initial-scale=1.0" /> inside <head>.',
        hint: 'Look inside `<head>`—mobile browsers simulate a ~980px desktop screen unless told otherwise.',
        steps: [
          {
            title: 'Identify the missing head metadata',
            explanation:
              'Without the viewport meta tag, mobile browsers default to a virtual ~980px layout viewport and zoom out, triggering desktop media queries (`>= 768px`).',
          },
          {
            title: 'Add the standard viewport tag',
            explanation:
              'Insert `<meta name="viewport" content="width=device-width, initial-scale=1.0" />` inside `<head>`.',
          },
        ],
        tags: ['responsive', 'viewport', 'spot-bug'],
      },
      {
        id: 'w03-q04',
        moduleId: 'w03',
        kind: 'predict_output',
        difficulty: 'Core',
        title: 'Which Heading Displays at 800px Viewport?',
        prompt:
          'Given the media queries from the WEB1 Breakpoints exercise below, which `<h1>` text is visible when the browser viewport width is `800px`?',
        codeSnippet: {
          language: 'css',
          label: 'breakpoints.css',
          code: `/* HTML: <h1>Mobile</h1><h1>Tablet</h1><h1>Desktop</h1> */
h1 { display: none; }

@media (max-width: 480px) {
  h1:nth-of-type(1) { display: block; }
}
@media (min-width: 481px) and (max-width: 1024px) {
  h1:nth-of-type(2) { display: block; }
}
@media (min-width: 1025px) {
  h1:nth-of-type(3) { display: block; }
}`,
        },
        options: [
          { id: 'a', label: 'Mobile' },
          { id: 'b', label: 'Tablet' },
          { id: 'c', label: 'Desktop' },
          { id: 'd', label: 'None — all three headings remain hidden' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'The second <h1> ("Tablet") is visible.',
        hint: 'Check which width condition includes `800px`.',
        steps: [
          {
            title: 'Test each media condition at 800px',
            explanation:
              '`800px <= 480px` is false; `481px <= 800px <= 1024px` is TRUE; `800px >= 1025px` is false.',
          },
          {
            title: 'Resolve the matching rule',
            explanation:
              '`h1:nth-of-type(2)` receives `display: block`, overriding `h1 { display: none; }`, while the 1st and 3rd stay hidden.',
          },
        ],
        tags: ['media-queries', 'predict-output'],
      },
      {
        id: 'w03-q05',
        moduleId: 'w03',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Flexbox vs CSS Grid: Choosing the Right Tool',
        prompt:
          'Which layout scenario is the cleanest fit for **Flexbox** rather than **CSS Grid**?',
        options: [
          { id: 'a', label: 'A full-page Holy Grail shell with header, two sidebars, main content, and footer' },
          { id: 'b', label: 'A list of variable-width recipe tags that wrap onto new lines as needed' },
          { id: 'c', label: 'A strict 2D calendar grid where rows and columns must align across cells' },
          { id: 'd', label: 'Overlapping a badge directly on top of a photo using named template areas' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'A list of variable-width recipe tags that wrap onto new lines (Flexbox 1D flow with flex-wrap: wrap).',
        hint: 'Flexbox is 1D (content-driven sizing along one flowing axis); Grid is 2D (structured rows and columns).',
        steps: [
          {
            title: 'Classify 1D vs 2D requirements',
            explanation:
              'Variable-width recipe tags flow naturally one after another and wrap (`display: flex; flex-wrap: wrap; gap: 0.25rem;`).',
          },
          {
            title: 'Rule out 2D Grid patterns',
            explanation:
              'The Holy Grail shell, calendar matrix, and stacked `grid-area` layers are classic 2D CSS Grid strengths.',
          },
        ],
        tags: ['flexbox', 'grid', 'architecture'],
      },
      {
        id: 'w03-q06',
        moduleId: 'w03',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'Mobile-First CSS Principles',
        prompt:
          'Which statements accurately describe **mobile-first** responsive CSS? (Select all that apply.)',
        options: [
          { id: 'a', label: 'Base rules outside `@media` target the smallest/mobile layout first' },
          { id: 'b', label: 'Breakpoints typically use `@media (min-width: ...)` to add complexity for larger screens' },
          { id: 'c', label: 'Mobile-first requires writing separate HTML files for mobile and desktop' },
          { id: 'd', label: 'Combined with Flexbox/Grid, fewer overrides are usually needed on mobile' },
        ],
        correctOptionIds: ['a', 'b', 'd'],
        expectedAnswer: 'Base rules target mobile first, breakpoints use min-width to enhance larger screens, and single-HTML responsive CSS reduces overrides.',
        hint: 'Responsive web design serves the SAME HTML document to all screen sizes.',
        steps: [
          {
            title: 'Confirm core mobile-first workflow',
            explanation:
              'You style the simple stacked mobile layout as the default and progressively enhance with `@media (min-width: ...)` as space grows.',
          },
          {
            title: 'Reject the separate-HTML myth',
            explanation:
              'One semantic HTML document adapts across all devices via CSS.',
          },
        ],
        tags: ['media-queries', 'mobile-first'],
      },
      {
        id: 'w03-q07',
        moduleId: 'w03',
        kind: 'true_false',
        difficulty: 'Medium',
        title: 'z-index Stacking Inside CSS Grid',
        prompt:
          'True or False: Two child elements assigned to the same `grid-area` inside a `display: grid` container can overlap and be ordered with `z-index` without setting `position: relative` or `position: absolute`.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['true'],
        expectedAnswer: 'True — grid items can occupy the same grid cell/area and respect z-index directly.',
        hint: 'Recall the WEB1 "Stacking" exercise where `.tags` and `<img>` both share `grid-area: stack`.',
        steps: [
          {
            title: 'Recall Grid stacking rules',
            explanation:
              'CSS Grid explicitly supports overlapping items in the same cell or named `grid-area`, and grid items (like flex items) participate in `z-index` stacking directly without `position: relative`.',
          },
        ],
        tags: ['grid', 'z-index', 'stacking'],
      },
      {
        id: 'w03-q08',
        moduleId: 'w03',
        kind: 'conceptual',
        difficulty: 'Medium',
        title: 'auto-fit vs auto-fill in CSS Grid',
        prompt:
          'In `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr))`, what happens when a `1200px` wide container holds only **2** cards, compared to using `auto-fill`?',
        options: [
          { id: 'a', label: 'auto-fit collapses empty tracks to 0 so the 2 cards stretch to fill 1200px; auto-fill keeps empty tracks reserved, leaving blank space on the right.' },
          { id: 'b', label: 'auto-fill collapses empty tracks so the 2 cards fill 1200px; auto-fit keeps the 2 cards capped at 250px wide on the left.' },
          { id: 'c', label: 'Both auto-fit and auto-fill render identically whenever there are fewer items than available columns.' },
          { id: 'd', label: 'auto-fit stacks the 2 cards into two separate rows, while auto-fill places them side-by-side.' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'auto-fit collapses empty tracks to 0 so the 2 cards stretch to fill the full 1200px width; auto-fill keeps the empty 250px+ tracks reserved, leaving blank space on the right.',
        hint: 'Think "fit" stretches the existing items to fit the container, while "fill" fills the row with ghost tracks.',
        steps: [
          {
            title: 'Contrast empty-track handling',
            explanation:
              'A `1200px` container can fit 4 tracks of `250px+`, leaving 2 tracks empty when only 2 cards exist.',
          },
          {
            title: 'State the visual outcome',
            explanation:
              '`auto-fit` collapses the 2 unused tracks to `0`, allowing the 2 cards (`1fr` each) to expand across the row. `auto-fill` preserves the empty tracks so the 2 cards remain narrower on the left.',
          },
        ],
        tags: ['grid', 'auto-fit', 'auto-fill', 'conceptual'],
      },
    ],
  },
  {
    id: 'w06',
    number: '06',
    title: '06 · Web Design, UX & Accessibility',
    courseUrl: 'https://kasperknop.github.io/WEB1/06-web-design/',
    unit: 'Design & Accessibility',
    overview:
      'Great websites are usable by everyone—not just sighted mouse users on fast laptops. This session bridges developer-friendly UI/UX design (Jakob Nielsen\'s 10 usability heuristics, visual hierarchy, wireframing, usability testing) with practical web accessibility (semantic landmarks, ARIA, descriptive links, WCAG color contrast, keyboard navigation, and Lighthouse audits).',
    keyConcepts: [
      'UX vs UI: UX covers the end-to-end user journey and ease of achieving goals; UI is the visual interface and interactive controls',
      'Jakob Nielsen\'s 10 Usability Heuristics (visibility of system status, match real world, user control, consistency, error prevention, recognition over recall, minimalist design, error recovery)',
      'Usability Testing vs Heuristic Evaluation: testing observes real users performing realistic tasks ("think aloud", no guiding); heuristic evaluation inspects UI against principles without users',
      'Visual Design Rules: clear hierarchy, alignment, generous whitespace, consistent design system, wireframing/prototyping (Figma, Balsamiq)',
      'Semantic HTML & Landmarks: <header>, <nav>, <main>, <footer>, real <button> instead of <div class="button">, <html lang="en">, meaningful <title>',
      'ARIA & Keyboard Accessibility: role="search", aria-label for unlabeled inputs or duplicate <nav> landmarks, visible :focus outlines, skip links, natural DOM tab order (avoid positive tabindex)',
      'WCAG Contrast & Link Accessibility: >= 4.5:1 normal text (>= 3:1 large text), descriptive link text (not "click here"), distinct :visited/:hover/:focus/:active styles',
      'Lighthouse Audits: automated accessibility score is necessary but NOT sufficient—100/100 still requires manual contrast, alt-quality, and keyboard checks',
    ],
    learningObjectives: [
      'Apply Nielsen\'s 10 heuristics to spot usability flaws and distinguish usability testing from heuristic evaluation',
      'Replace non-semantic `<div>` soup with proper landmarks, native `<button>` elements, and unique landmark `aria-label`s',
      'Fix keyboard traps, broken tab order, invisible focus states, and non-descriptive "click here" links',
      'Verify WCAG contrast ratios manually in DevTools when automated Lighthouse audits cannot inspect backgrounds or gradients',
    ],
    examTraps: [
      'Achieving a Lighthouse Accessibility score of `100` does NOT mean a site is 100% accessible! Automated tools cannot judge whether `alt` text is helpful, whether a skip link exists, logical tab order, or contrast over transparent/image backgrounds.',
      'Setting `a { outline: none; }` without adding a visible `:focus` or `:focus-visible` indicator destroys keyboard navigation.',
      'Clickable `<div class="button">` elements are unreachable via `Tab` and ignore `Enter`/`Space` unless manually rigged—always use native `<button>`.',
      'Using positive `tabindex="2"` or `tabindex="5"` scrambles keyboard flow; fix DOM order instead of forcing `tabindex > 0`.',
      'Multiple landmarks of the same type (e.g., header `<nav>` and footer `<nav>`) need distinct `aria-label`s so screen-reader users can tell them apart.',
    ],
    walkthrough: [
      {
        title: '1. Semantic Landmarks & Native Controls',
        explanation:
          'Screen readers let users jump directly between page landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`). Native `<button>` elements automatically provide keyboard focus, `Enter`/`Space` activation, and button semantics that `<div class="button">` lacks.',
        codeBlock: {
          language: 'html',
          label: 'Converting div-soup into semantic HTML',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Accessible Site</title>
  </head>
  <body>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header>
      <h1>My Website</h1>
      <nav aria-label="Main Navigation">
        <a href="/">Home</a>
        <a href="/about">About</a>
      </nav>
    </header>
    <main id="main-content">
      <h2>Welcome</h2>
      <button type="button">Subscribe</button>
    </main>
    <footer>
      <nav aria-label="Footer Navigation"><a href="/legal">Legal</a></nav>
    </footer>
  </body>
</html>`,
        },
        keyTakeaway:
          'Give every page `<html lang="...">`, a descriptive `<title>`, one `<main>`, and unique `aria-label`s when repeating `<nav>`.',
      },
      {
        title: '2. ARIA Landmarks & Descriptive Links',
        explanation:
          'When a visual search input has no visible `<label>`, give it `aria-label` and mark its `<form role="search">` so assistive technology announces a Search landmark. Also make link text self-explanatory out of context (avoid "click here" or "learn more").',
        codeBlock: {
          language: 'html',
          label: 'Search landmark & meaningful links',
          code: `<form role="search">
  <input
    type="search"
    name="search"
    aria-label="Search site content" />
  <button type="submit">Search</button>
</form>

<p>
  Explore our <a href="/recipes">recipe collection</a> and
  <a href="/ingredients.pdf">ingredient guides (PDF)</a>.
</p>`,
        },
        keyTakeaway:
          'Screen-reader users often pull up a list of all links on a page—three identical "click here" links give zero context.',
      },
      {
        title: '3. Link States, Focus Visibility & Skip Links',
        explanation:
          'Users need clear visual cues distinguishing links from plain text (`underline` + color) and showing `:visited`, `:hover`, `:focus`, and `:active` states. A visually hidden `.skip-link` that slides into view on `:focus` lets keyboard users bypass long nav bars.',
        codeBlock: {
          language: 'css',
          label: 'Accessible link states & skip-link pattern',
          code: `a { text-decoration: underline; color: #0044cc; }
a:visited { color: #551a8b; }
a:hover { color: #b45309; }
a:focus { outline: 3px solid #0f172a; outline-offset: 2px; }
a:active { color: #dc2626; }

.skip-link {
  position: absolute;
  top: -100px;
  background: #1d4ed8;
  color: #ffffff;
  padding: 0.5rem 1rem;
}
.skip-link:focus { top: 0; }`,
        },
        keyTakeaway:
          'Never strip `:focus` outlines without providing an equally high-contrast replacement.',
      },
      {
        title: '4. UX Heuristics, Contrast & Usability Testing',
        explanation:
          'Use Nielsen\'s 10 heuristics (e.g., *Visibility of system status*, *Error prevention*, *Consistency*) to audit interfaces fast without users, and run task-based **usability tests** (watching real users think aloud without leading them) to uncover real friction. Always check WCAG contrast (`>= 4.5:1` normal text, `>= 3:1` large text) manually in DevTools when text sits over images or transparency.',
        keyTakeaway:
          'Heuristic evaluation finds predictable rule violations early; usability testing reveals how real humans actually think and stumble.',
      },
    ],
    cheatSheet: [
      {
        id: 'w06-c01',
        moduleId: 'w06',
        category: 'Accessibility',
        item: 'Semantic Landmarks & lang',
        syntax: '<html lang="en"> + <header>, <nav>, <main>, <footer>',
        description: 'Defines screen-reader navigation regions and pronunciation language; label duplicate `<nav>` landmarks with `aria-label`.',
        highYield: true,
      },
      {
        id: 'w06-c02',
        moduleId: 'w06',
        category: 'ARIA',
        item: 'role="search" & aria-label',
        syntax: '<form role="search"><input type="search" aria-label="Search site"></form>',
        description: 'Exposes an accessible name and landmark role when no visible `<label>` element is shown.',
        highYield: true,
      },
      {
        id: 'w06-c03',
        moduleId: 'w06',
        category: 'WCAG Contrast',
        item: 'Minimum Contrast Ratios',
        syntax: '4.5:1 (normal text) | 3:1 (large text >= 24px or >= 18.7px bold)',
        description: 'Check manually with Chrome DevTools color picker, especially over gradients or background images.',
        highYield: true,
      },
      {
        id: 'w06-c04',
        moduleId: 'w06',
        category: 'Keyboard & Focus',
        item: 'Focus States & Tab Order',
        syntax: 'a:focus { outline: 2px solid #000; } + .skip-link:focus',
        description: 'Use native `<button>`/`<a>`, avoid positive `tabindex` (`> 0`), and keep focus rings clearly visible.',
        highYield: true,
      },
      {
        id: 'w06-c05',
        moduleId: 'w06',
        category: 'UX Heuristics',
        item: 'Nielsen\'s 10 Usability Heuristics',
        syntax: 'System Status • Match Real World • User Control • Consistency • Error Prevention • Recognition > Recall',
        description: 'Checklist for heuristic evaluation (fast expert review without recruiting test users).',
        highYield: true,
      },
      {
        id: 'w06-c06',
        moduleId: 'w06',
        category: 'UX Research',
        item: 'Usability Testing Method',
        syntax: 'Realistic tasks + Observe + Think-aloud (do NOT guide user)',
        description: 'Evaluates real user behavior on concrete tasks to discover confusion, errors, and mental-model mismatches.',
      },
    ],
    questions: [
      {
        id: 'w06-q01',
        moduleId: 'w06',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Accessibility Bugs in Navigation & Action Controls',
        prompt:
          'Which option accurately identifies and fixes **three** accessibility problems in this HTML/CSS snippet?',
        codeSnippet: {
          language: 'html',
          label: 'bad-a11y.html',
          code: `<style>
  a { outline: none; color: #94a3b8; background: #ffffff; }
</style>
<div class="nav">
  <a href="/guide.pdf">Click here</a>
</div>
<div class="button" onclick="save()">Save Changes</div>`,
        },
        options: [
          { id: 'a', label: 'Change link color to #cbd5e1, shorten "Click here" to "PDF", and add tabindex="-1" on <div class="button">.' },
          { id: 'b', label: 'Keep outline: none for cleaner styling, wrap <a> in a <span>, and add role="link" to <div class="button">.' },
          { id: 'c', label: 'Restore visible :focus outline & >= 4.5:1 link contrast, use descriptive link text (e.g. "Download guide (PDF)"), and replace <div class="nav"> / <div class="button"> with <nav> and <button>.' },
          { id: 'd', label: 'Move <style> below the HTML, add target="_blank" to "Click here", and give <div class="button"> a positive tabindex="1".' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: '1) outline: none removes keyboard focus indicator & #94a3b8 on #ffffff fails WCAG 4.5:1 contrast (~2.56:1); 2) "Click here" is non-descriptive link text; 3) <div class="button"> is not keyboard-focusable/semantic (replace with <button> and <nav>).',
        hint: 'Check focus visibility & contrast, link clarity, and semantic HTML tags.',
        steps: [
          {
            title: 'Check CSS focus & contrast',
            explanation:
              '`outline: none` hides keyboard focus, and light gray `#94a3b8` on `#ffffff` (~2.56:1) fails the WCAG AA `4.5:1` minimum for normal text. Use a darker color (e.g. `#1d4ed8`) and a visible `:focus` outline.',
          },
          {
            title: 'Check link text',
            explanation:
              'Replace `"Click here"` with descriptive text like `"Download accessibility guide (PDF)"`.',
          },
          {
            title: 'Fix semantic elements',
            explanation:
              'Replace `<div class="nav">` with `<nav>` and `<div class="button">` with a native `<button type="button">` so `Tab` and `Enter`/`Space` work automatically.',
          },
        ],
        tags: ['accessibility', 'contrast', 'focus', 'spot-bug'],
      },
      {
        id: 'w06-q02',
        moduleId: 'w06',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Does Lighthouse 100 Guarantee Full Accessibility?',
        prompt:
          'True or False: If Chrome DevTools Lighthouse gives your page an Accessibility score of 100, no manual accessibility testing is needed.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False — Lighthouse cannot reliably check contrast over background images/transparency, whether alt text is meaningful, skip links, or real keyboard/screen-reader flow.',
        hint: 'Remember the "Skip Link" and "Contrast Ratio" exercises in Session 06!',
        steps: [
          {
            title: 'Explain what automated audits miss',
            explanation:
              'Lighthouse catches mechanical issues (missing `alt`, missing `<html lang>`, low solid-color contrast), but cannot evaluate whether `alt="image1"` is meaningful, whether text over photos has `>= 4.5:1` contrast, or whether keyboard Tab navigation feels logical.',
          },
        ],
        tags: ['lighthouse', 'accessibility', 'testing'],
      },
      {
        id: 'w06-q03',
        moduleId: 'w06',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Nielsen Usability Heuristic Match',
        prompt:
          'Showing a spinner with "Uploading photo (65%)..." and disabling the Submit button with "Saving..." best demonstrates which of Jakob Nielsen\'s 10 Usability Heuristics?',
        options: [
          { id: 'a', label: 'Visibility of system status' },
          { id: 'b', label: 'Recognition rather than recall' },
          { id: 'c', label: 'Match between system and the real world' },
          { id: 'd', label: 'Aesthetic and minimalist design' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'Visibility of system status',
        hint: 'The UI is keeping users informed about what is currently happening in real time.',
        steps: [
          {
            title: 'Match behavior to heuristic',
            explanation:
              'Keeping users informed with timely feedback (progress percentages, loading/saving states) is **Visibility of system status**.',
          },
        ],
        tags: ['ux', 'nielsen-heuristics'],
      },
      {
        id: 'w06-q04',
        moduleId: 'w06',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'Accessible Search Form & Multiple Landmarks',
        prompt:
          'Your page has both a top header `<nav>` and a footer `<nav>`, plus a search bar without a visible `<label>`. Which improvements boost screen-reader accessibility? (Select all that apply.)',
        options: [
          { id: 'a', label: 'Add `aria-label="Main Navigation"` and `aria-label="Footer Navigation"` to distinguish the two `<nav>` landmarks' },
          { id: 'b', label: 'Add `role="search"` on the search `<form>` and `aria-label="..."` on the `<input type="search">`' },
          { id: 'c', label: 'Add `tabindex="5"` on the search input so users jump straight to it' },
          { id: 'd', label: 'Add a `<a href="#main-content" class="skip-link">` at the top of `<body>`' },
        ],
        correctOptionIds: ['a', 'b', 'd'],
        expectedAnswer: 'Distinct aria-labels on duplicate <nav> elements, role="search" + aria-label on the search input, and a skip-link to #main-content.',
        hint: 'Positive `tabindex` values (`> 0`) scramble normal keyboard tab order!',
        steps: [
          {
            title: 'Verify ARIA landmark & skip-link best practices',
            explanation:
              'Unique `aria-label`s differentiate repeated `<nav>` landmarks, `role="search"` marks the search region, and a skip link helps keyboard users bypass headers.',
          },
          {
            title: 'Reject positive tabindex',
            explanation:
              'Using `tabindex="5"` breaks natural DOM tab order (as demonstrated in the Funion Lighthouse exercise).',
          },
        ],
        tags: ['aria', 'landmarks', 'keyboard'],
      },
      {
        id: 'w06-q05',
        moduleId: 'w06',
        kind: 'match',
        difficulty: 'Medium',
        title: 'Usability Testing, Heuristic Evaluation & WCAG Audits',
        prompt:
          'Match each UX or accessibility evaluation concept to its accurate definition or best practice.',
        matchSpec: {
          pairs: [
            {
              id: 'heuristic',
              prompt: 'Heuristic Evaluation',
              expectedLabel:
                'Expert inspection of an interface against usability rules (e.g., Nielsen\'s 10) without recruiting users',
            },
            {
              id: 'usability',
              prompt: 'Usability Testing',
              expectedLabel:
                'Observing real users attempting realistic tasks ("think aloud") to uncover confusion and friction',
            },
            {
              id: 'facilitator',
              prompt: 'Non-Leading Facilitation',
              expectedLabel:
                'Avoid guiding or hinting where to click during a test so you measure UI clarity rather than your hints',
            },
            {
              id: 'wcag-manual',
              prompt: 'Manual WCAG Contrast & Tab Audit',
              expectedLabel:
                'Verifying >= 4.5:1 text contrast over images/gradients, meaningful alt text, and keyboard flow beyond Lighthouse',
            },
          ],
          bank: [
            'Observing real users attempting realistic tasks ("think aloud") to uncover confusion and friction',
            'Verifying >= 4.5:1 text contrast over images/gradients, meaningful alt text, and keyboard flow beyond Lighthouse',
            'Expert inspection of an interface against usability rules (e.g., Nielsen\'s 10) without recruiting users',
            'Asking users which color theme they prefer in a poll instead of watching them perform tasks',
            'Avoid guiding or hinting where to click during a test so you measure UI clarity rather than your hints',
          ],
        },
        expectedAnswer:
          'Heuristic evaluation inspects against principles (like Nielsen\'s 10) without users; usability testing observes real users on realistic tasks; facilitators must avoid guiding participants; manual WCAG audits catch contrast/alt/tab issues Lighthouse misses.',
        hint: 'One involves real users attempting tasks without hints; another is an expert checklist review; and automated tools cannot check everything in WCAG.',
        steps: [
          {
            title: 'Contrast heuristic evaluation and usability testing',
            explanation:
              '**Heuristic evaluation** reviews an interface against usability rules (e.g. Nielsen\'s 10 heuristics) quickly without recruiting users. **Usability testing** gives real users realistic tasks and observes where they succeed or struggle.',
          },
          {
            title: 'Explain non-interference & manual WCAG checks',
            explanation:
              'If you hint where to click during a usability test, you measure your hints instead of the UI\'s clarity—encourage "think-aloud" without steering. Manual WCAG checks verify contrast over images/gradients, alt quality, and logical Tab flow that Lighthouse cannot judge.',
          },
        ],
        tags: ['usability-testing', 'heuristic-evaluation', 'wcag', 'ux', 'match'],
      },
      {
        id: 'w06-q06',
        moduleId: 'w06',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'WCAG AA Contrast Threshold',
        prompt:
          'Under WCAG AA guidelines, what is the minimum required contrast ratio between **normal body text** and its background?',
        options: [
          { id: 'a', label: '2.0 : 1' },
          { id: 'b', label: '3.0 : 1' },
          { id: 'c', label: '4.5 : 1' },
          { id: 'd', label: '10.0 : 1' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: '4.5 : 1 (and 3.0 : 1 for large text)',
        hint: 'Large text allows 3:1, while standard smaller text requires a higher ratio.',
        steps: [
          {
            title: 'Recall WCAG AA contrast levels',
            explanation:
              'Normal text requires at least `4.5:1` contrast against its background; large text (`>= 24px` or `>= 18.66px` bold) requires at least `3:1`.',
          },
        ],
        tags: ['wcag', 'contrast', 'accessibility'],
      },
    ],
  },
  {
    id: 'w07',
    number: '07',
    title: '07 · Second Project (Responsive Redesign)',
    courseUrl: 'https://kasperknop.github.io/WEB1/07-second-project/',
    unit: 'Design & Accessibility',
    overview:
      'Project 2 combines responsive layout (Flexbox, Grid, Media Queries) with UX design, wireframing, accessibility, and HTML5 forms into a polished, responsive account-creation web form—built purely with semantic HTML and CSS (no JavaScript or frameworks), evaluated with heuristics/Lighthouse/usability tests, and hosted on GitHub Pages.',
    keyConcepts: [
      'Design-first workflow: wireframe and prototype layouts (Figma, Balsamiq, or whiteboard) before writing HTML/CSS',
      'Pure HTML + CSS constraint: no JavaScript or external CSS frameworks allowed in Project 2',
      'Diverse native HTML5 form controls: text, email, tel, password, textarea, select, radio, checkbox, file, range, date',
      'CSS-only validation feedback: :valid, :invalid, :user-invalid, focus rings, and clear inline helper hints',
      'Accessible form structure: <fieldset> + <legend>, explicit <label for="..."> + id, semantic landmarks, accessible color contrast',
      'Mobile-friendly UX: responsive Flexbox/Grid form layout, touch-friendly hit targets, proper mobile keyboard input types (tel, email, date)',
      'Evaluation & reflection: heuristic evaluation, Lighthouse audits, usability testing, and GitHub Pages deployment',
    ],
    learningObjectives: [
      'Plan a responsive multi-control account creation form starting from low/high-fidelity wireframes',
      'Combine Flexbox/Grid and media queries so form columns stack cleanly on mobile and expand on desktop',
      'Style accessible focus states and CSS validation feedback without JavaScript',
      'Run and reflect on Lighthouse, heuristic evaluation, and usability testing before shipping to GitHub Pages',
    ],
    examTraps: [
      'Skipping wireframes and jumping straight into CSS often causes cramped mobile spacing, missing error hints, and poor visual hierarchy.',
      'Project 2 explicitly forbids JavaScript and external frameworks—interactive validation feedback must rely on native HTML5 attributes (`required`, `minlength`, `pattern`, `type="email"`) plus CSS pseudo-classes (`:invalid`, `:valid`, `:focus`).',
      'Using `type="text"` for everything instead of `type="email"`, `type="tel"`, or `type="date"` degrades mobile usability (users miss `@` / numeric keypads and native pickers).',
      'Forgetting `<fieldset>` and `<legend>` around groups of radio buttons or checkboxes makes screen readers lose the group question.',
    ],
    walkthrough: [
      {
        title: '1. Wireframe First & Structure with Semantic Form Groups',
        explanation:
          'Start in Figma, Balsamiq, or on paper to map the form\'s hierarchy, field grouping, and mobile vs desktop breakpoints. Translate logical sections into `<fieldset>` and `<legend>` elements, pairing every input with a `<label for="...">`.',
        codeBlock: {
          language: 'html',
          label: 'Accessible fieldset & mobile-aware inputs',
          code: `<form class="signup-form">
  <fieldset>
    <legend>Account Details</legend>
    <div class="field">
      <label for="email">Email address *</label>
      <input id="email" name="email" type="email" required
             placeholder="you@example.com" />
      <small class="hint">We'll never share your email.</small>
    </div>
    <div class="field">
      <label for="phone">Phone number</label>
      <input id="phone" name="phone" type="tel" />
    </div>
  </fieldset>
</form>`,
        },
        keyTakeaway:
          'Correct `type` attributes (`email`, `tel`, `date`) trigger specialized touch keyboards automatically on smartphones.',
      },
      {
        title: '2. Responsive Form Grid & Touch-Friendly Controls',
        explanation:
          'Stack fields in a single column on mobile, then expand side-by-side pairs (like First Name / Last Name) at `@media (min-width: 640px)` using CSS Grid. Keep inputs and buttons comfortably tall (`padding: 0.75rem`) for finger taps.',
        codeBlock: {
          language: 'css',
          label: 'Mobile-first responsive form grid',
          code: `.signup-form {
  max-width: 680px;
  margin-inline: auto;
  display: grid;
  gap: 1.25rem;
}
.two-col {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}
@media (min-width: 640px) {
  .two-col { grid-template-columns: 1fr 1fr; }
}
input, select, textarea, button {
  padding: 0.75rem;
  font: inherit;
  border: 2px solid #94a3b8;
  border-radius: 0.5rem;
}`,
        },
        keyTakeaway:
          '`font: inherit;` ensures form inputs inherit your page font instead of tiny browser-default system fonts.',
      },
      {
        title: '3. Pure-CSS Validation & Evaluation Cycle',
        explanation:
          'Because JavaScript is disallowed in Project 2, style focus and validation cues directly in CSS (`:focus-visible`, `:user-invalid` / `:invalid` + `:not(:placeholder-shown)`). Before submitting on GitHub Pages, audit with Lighthouse, check Nielsen heuristics, and observe a teammate test the form.',
        codeBlock: {
          language: 'css',
          label: 'CSS-only focus and validation cues',
          code: `input:focus-visible, select:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 2px;
}
input:user-invalid {
  border-color: #dc2626;
}
input:user-valid {
  border-color: #16a34a;
}`,
        },
        keyTakeaway:
          '`:user-invalid` (or `:not(:placeholder-shown):invalid`) avoids showing angry red borders before the user has even typed anything!',
      },
    ],
    cheatSheet: [
      {
        id: 'w07-c01',
        moduleId: 'w07',
        category: 'Form Semantics',
        item: '<fieldset> & <legend>',
        syntax: '<fieldset><legend>Group Title</legend>...</fieldset>',
        description: 'Groups related controls (especially radio buttons and checkboxes) so screen readers announce the shared prompt.',
        highYield: true,
      },
      {
        id: 'w07-c02',
        moduleId: 'w07',
        category: 'CSS Validation',
        item: ':focus-visible, :valid, :invalid / :user-invalid',
        syntax: 'input:user-invalid { border-color: #dc2626; }',
        description: 'Provides pure-CSS visual feedback on HTML5 constraint validation without needing JavaScript.',
        highYield: true,
      },
      {
        id: 'w07-c03',
        moduleId: 'w07',
        category: 'Mobile UX',
        item: 'Touch-Friendly & Input-Type Optimization',
        syntax: 'type="email" | type="tel" | type="date" + min-height / padding >= 0.75rem',
        description: 'Opens the right mobile keyboard and ensures buttons/inputs are easy to tap without zooming.',
        highYield: true,
      },
      {
        id: 'w07-c04',
        moduleId: 'w07',
        category: 'Workflow & Delivery',
        item: 'Wireframe -> Build -> Evaluate -> GitHub Pages',
        syntax: 'Figma/Balsamiq -> Semantic HTML/CSS -> Heuristic + Lighthouse + Usability Test',
        description: 'Project 2 deliverables require live GitHub Pages link, wireframes, and reflection on evaluation findings.',
      },
    ],
    questions: [
      {
        id: 'w07-q01',
        moduleId: 'w07',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Premature Error Styling & Unresponsive Side-by-Side Fields',
        prompt:
          'This Project 2 CSS creates two usability issues: (1) every required input immediately turns bright red as soon as the page loads, and (2) the First/Last Name columns overflow horizontally on a 360px phone. Which fix resolves both issues without JavaScript?',
        codeSnippet: {
          language: 'css',
          label: 'signup-bug.css',
          code: `.name-row {
  display: grid;
  grid-template-columns: 300px 300px;
  gap: 16px;
}

input:invalid {
  border: 2px solid red;
}`,
        },
        options: [
          { id: 'a', label: 'Start .name-row at 1fr mobile-first with @media (min-width: 640px) { grid-template-columns: 1fr 1fr; }, and use input:user-invalid (or input:not(:placeholder-shown):invalid).' },
          { id: 'b', label: 'Change 300px 300px to 180px 180px so two columns equal 360px, and replace input:invalid with input:required.' },
          { id: 'c', label: 'Add overflow-x: hidden on body to clip the 616px grid, and replace input:invalid with input:empty.' },
          { id: 'd', label: 'Switch .name-row to display: inline-block, and add novalidate to <form> so :invalid stops matching.' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: '1) Fixed 300px 300px grid overflows 360px mobile screens—start with 1fr mobile-first and use @media (min-width: 640px) { grid-template-columns: 1fr 1fr; }. 2) input:invalid fires immediately on empty required fields; use input:user-invalid (or input:not(:placeholder-shown):invalid).',
        hint: 'Add up `300 + 300 + 16` vs `360px`, and think about when `:invalid` matches an untouched required input.',
        steps: [
          {
            title: 'Fix the responsive grid overflow',
            explanation:
              '`300px + 300px + 16px = 616px` overflows a `360px` screen. Default `.name-row` to `grid-template-columns: 1fr;` and switch to `1fr 1fr` inside `@media (min-width: 640px)`.',
          },
          {
            title: 'Fix premature validation errors',
            explanation:
              'An empty `required` input matches `:invalid` on first load, violating Error Prevention / User Experience. Use `input:user-invalid` (or `input:not(:placeholder-shown):invalid`) so errors appear only after interaction.',
          },
        ],
        tags: ['responsive', 'forms', 'css-validation', 'spot-bug'],
      },
      {
        id: 'w07-q02',
        moduleId: 'w07',
        kind: 'mcq_multi',
        difficulty: 'Core',
        title: 'Project 2 Accessibility & Mobile Best Practices',
        prompt:
          'Which practices belong in an accessible, mobile-friendly Project 2 account creation form? (Select all that apply.)',
        options: [
          { id: 'a', label: 'Group radio buttons (e.g., Account Type) inside `<fieldset>` with a `<legend>`' },
          { id: 'b', label: 'Use `type="email"`, `type="tel"`, and `type="date"` instead of plain `type="text"` where appropriate' },
          { id: 'c', label: 'Import Bootstrap via CDN to speed up styling' },
          { id: 'd', label: 'Set `font: inherit;` on inputs/buttons and ensure visible `:focus` / `:focus-visible` outlines' },
        ],
        correctOptionIds: ['a', 'b', 'd'],
        expectedAnswer: 'Use <fieldset>/<legend>, semantic HTML5 input types (email/tel/date), and font: inherit + visible focus outlines. External frameworks/JS are prohibited.',
        hint: 'Check the Project 2 rules on JavaScript and external libraries.',
        steps: [
          {
            title: 'Confirm native HTML/CSS techniques',
            explanation:
              '`<fieldset>`/`<legend>`, specialized input types, inherited typography, and visible focus outlines directly improve accessibility and mobile UX.',
          },
          {
            title: 'Exclude external frameworks',
            explanation:
              'Project 2 explicitly forbids JavaScript and external libraries or frameworks like Bootstrap.',
          },
        ],
        tags: ['project-2', 'accessibility', 'forms'],
      },
      {
        id: 'w07-q03',
        moduleId: 'w07',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Wireframing Before Implementation',
        prompt:
          'True or False: In Project 2, creating wireframes or mockups (e.g., in Figma, Balsamiq, or on a whiteboard) is an explicit project requirement before starting HTML/CSS implementation.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['true'],
        expectedAnswer: 'True — wireframes/mockups must be created first and included in the final PDF submission.',
        hint: 'Check the Project 2 requirements and submission checklist.',
        steps: [
          {
            title: 'Verify Project 2 deliverables',
            explanation:
              'Session 07 requires wireframes/mockups prior to coding and requires submitting them alongside your GitHub Pages link and ~1000-character evaluation reflection.',
          },
        ],
        tags: ['wireframing', 'project-2'],
      },
      {
        id: 'w07-q04',
        moduleId: 'w07',
        kind: 'conceptual',
        difficulty: 'Core',
        title: 'Combining Heuristic Evaluation, Lighthouse & Usability Tests',
        prompt:
          'Why is it valuable to use **all three**—heuristic evaluation, Lighthouse, and a quick usability test—when iterating on a responsive account creation form?',
        options: [
          { id: 'a', label: 'They are redundant backups; using all three just ensures at least one tool runs if another fails to load.' },
          { id: 'b', label: 'Chrome DevTools refuses to compute a Lighthouse score until heuristic evaluation and usability results are uploaded.' },
          { id: 'c', label: 'Each catches different flaws: Lighthouse flags technical/a11y regressions, heuristic evaluation spots UI clarity/error-prevention issues, and usability testing exposes real human friction.' },
          { id: 'd', label: 'Heuristic evaluation fixes mobile breakpoints, Lighthouse generates semantic HTML, and usability testing replaces WCAG contrast checks.' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'Each catches different flaws: Lighthouse flags technical/a11y regressions (labels, contrast, lang); heuristic evaluation catches UI clarity/consistency/error-prevention issues; usability testing reveals real human confusion and mobile friction.',
        hint: 'Think about the blind spots of automated tools vs solo expert checks vs real users.',
        steps: [
          {
            title: 'Map each method\'s strength',
            explanation:
              '1. **Lighthouse** automatically catches missing labels, low solid contrast, or missing meta tags.\n2. **Heuristic evaluation** catches unclear password rules, inconsistent button styles, or poor error prevention.\n3. **Usability testing** exposes unexpected real-world friction (like confusing labels or awkward mobile tapping) that the author overlooked.',
          },
        ],
        tags: ['evaluation', 'ux', 'accessibility', 'conceptual'],
      },
    ],
  },
];
