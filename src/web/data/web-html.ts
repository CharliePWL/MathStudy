import { WebModuleData } from '../types';

export const WEB_HTML_MODULES: WebModuleData[] = [
  {
    id: 'w01',
    number: '01',
    title: '01 · The Web and HTML',
    courseUrl: 'https://kasperknop.github.io/WEB1/01-the-web-and-html/',
    unit: 'HTML & Web Basics',
    overview:
      'HTML (HyperText Markup Language) is the structural backbone of every web page. In this session you learn how browsers fetch pages from servers using DNS and HTTP, how to set up VS Code with Live Server and Prettier, and how to structure content cleanly using semantic HTML elements, links, images, lists, and tables.',
    keyConcepts: [
      'Client–Server Model, DNS, and HTTP: your browser asks DNS to translate a domain name into an IP address, sends an HTTP request to the web server, and renders the returned HTML document.',
      'HTML stands for HyperText Markup Language — it describes document structure and meaning, not visual styling (CSS) or behavior (JavaScript).',
      'Document skeleton: <!DOCTYPE html>, <html lang="en">, <head> (metadata, <title>, <meta>, <link>), and <body> (visible page content).',
      'Semantic HTML landmarks (<header>, <nav>, <main>, <section>, <article>, <footer>) give meaning to page regions for screen readers, search engines, and developers.',
      'Void elements such as <img>, <meta>, and <link> have no closing tag and must use proper attributes (like alt on <img> and href on <link>).',
      'Absolute URLs (https://...) point to external sites; relative URLs (about.html, images/pizza.jpg) point to files inside your own project.',
      'Browser DevTools (F12 / Inspect) let you inspect and temporarily edit the live DOM locally without changing files on the server.',
    ],
    learningObjectives: [
      'Trace the journey of a web request from typing a URL through DNS lookup, HTTP request/response, and browser rendering.',
      'Build a valid multi-page HTML5 document with <!DOCTYPE html>, <head> metadata, and <body> content.',
      'Choose appropriate semantic tags (<header>, <nav>, <main>, <section>, <article>, <footer>) instead of generic <div> elements.',
      'Create working navigation links using relative URLs, external links with https://, accessible images with alt text, lists, and tables.',
      'Use VS Code (Auto Save, Prettier, Live Server) and publish a static site to GitHub Pages.',
    ],
    examTraps: [
      'HTML stands for HyperText Markup Language (often written "Hyper Text Markup Language") — do NOT confuse it with "Hyperlink" or "High Text".',
      '<link rel="stylesheet" href="styles.css"> MUST go inside <head>, NOT inside <body>.',
      'Void elements like <img>, <meta>, <link>, and <br> never have a closing tag (writing </img> is invalid HTML).',
      'Omitting https:// on an external link (e.g. href="www.google.com") makes the browser treat it as a relative file path on your own server.',
      'Every informative <img> requires an alt attribute for screen readers and broken-image fallback (use alt="" only for purely decorative images).',
      'Editing HTML in Browser DevTools only changes your local browser memory — refreshing the page restores the server version.',
    ],
    walkthrough: [
      {
        title: 'Step 1 · Trace How a Browser Loads a Web Page',
        explanation:
          'When you visit a website, your browser (the client) first asks a DNS server for the IP address matching the domain name. It then sends an HTTP GET request to that web server, receives an HTML file in the HTTP response, parses the HTML top-to-bottom, and fetches any linked assets (images, CSS stylesheets).',
        codeBlock: {
          language: 'text',
          label: 'Web Request Flow',
          code: `1. User enters https://example.com/index.html
2. DNS resolves example.com -> 93.184.216.34
3. Browser sends HTTP GET /index.html to server
4. Server responds: 200 OK + HTML document
5. Browser parses <head> & <body>, fetches <link> CSS and <img> files`,
        },
        keyTakeaway: 'DNS maps names to IP addresses; HTTP carries requests and HTML responses between client and server.',
      },
      {
        title: 'Step 2 · Write the Standard HTML5 Document Skeleton',
        explanation:
          'Every HTML page begins with <!DOCTYPE html> so the browser renders in modern standards mode. Put page metadata (<meta charset="UTF-8">, viewport, <title>, and <link> to stylesheets) inside <head>, and put all visible content inside <body>.',
        codeBlock: {
          language: 'html',
          label: 'index.html',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Star Pizza · Freshly Baked</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Welcome to Star Pizza</h1>
    <p>Quality ingredients and fast delivery.</p>
  </body>
</html>`,
        },
        keyTakeaway: '<head> holds metadata and <link> tags; <body> holds everything the user sees.',
      },
      {
        title: 'Step 3 · Structure Pages with Semantic Landmarks',
        explanation:
          'Instead of wrapping everything in <div> tags, use semantic HTML5 elements that describe the role of each region. Use one <main> per page for the primary content, <header> and <footer> for top/bottom regions, <nav> for navigation menus, and <section> or <article> for content blocks.',
        codeBlock: {
          language: 'html',
          label: 'Semantic Layout Pattern',
          code: `<header>
  <h1>Star Pizza</h1>
  <nav>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="interests.html">Menu</a></li>
    </ul>
  </nav>
</header>

<main>
  <section>
    <h2>Pizzas</h2>
    <article>
      <h3>1. Margarita</h3>
      <p>Tomato sauce and mozzarella cheese.</p>
    </article>
  </section>
</main>

<footer>
  <p>Open daily 15:00 – 22:00</p>
</footer>`,
        },
        keyTakeaway: 'Semantic tags improve accessibility for screen readers and make HTML self-documenting.',
      },
      {
        title: 'Step 4 · Add Accessible Images, Image Links, and Tables',
        explanation:
          'Images use <img src="..." alt="..."> (no closing tag). To make a clickable thumbnail that opens the full image in a new tab, wrap the <img> inside an <a> tag with target="_blank" and rel="noopener noreferrer". Use <table> with <thead>, <tbody>, <tr>, <th> (headers), and <td> (cells) for tabular data like opening hours or schedules.',
        codeBlock: {
          language: 'html',
          label: 'Images, Links, and Tables',
          code: `<a href="images/margarita-large.jpg" target="_blank" rel="noopener noreferrer">
  <img src="images/margarita-thumb.jpg" alt="Freshly baked Margarita pizza with basil" />
</a>

<table>
  <thead>
    <tr>
      <th>Day</th>
      <th>Hours</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Monday – Friday</td>
      <td>15:00 – 22:00</td>
    </tr>
    <tr>
      <td>Saturday – Sunday</td>
      <td>13:00 – 22:00</td>
    </tr>
  </tbody>
</table>`,
        },
        keyTakeaway: 'Always set alt on <img>, use <th> for table headers, and use relative paths for local assets.',
      },
      {
        title: 'Step 5 · Host Your Static Site on GitHub Pages',
        explanation:
          'Once your multi-page site works in VS Code Live Server, publish it to a public GitHub repository. Make sure your home page is named index.html at the repository root, then enable GitHub Pages on the main branch in repository Settings > Pages.',
        codeBlock: {
          language: 'bash',
          label: 'Publish to GitHub',
          code: `git init
git add .
git commit -m "Initial HTML site"
git branch -M main
git remote add origin https://github.com/username/my-site.git
git push -u origin main`,
        },
        keyTakeaway: 'GitHub Pages serves static HTML/CSS/JS directly from your repository starting at index.html.',
      },
    ],
    cheatSheet: [
      {
        id: 'w01-c1',
        moduleId: 'w01',
        category: 'Document Structure',
        item: 'HTML5 Skeleton',
        syntax: '<!DOCTYPE html><html lang="en"><head>...</head><body>...</body></html>',
        description: 'Required boilerplate for standards-mode HTML5 pages; <head> holds metadata, <body> holds visible content.',
        example: '<head><meta charset="UTF-8"><title>Home</title></head>',
        highYield: true,
      },
      {
        id: 'w01-c2',
        moduleId: 'w01',
        category: 'Head Metadata',
        item: '<link> Stylesheet',
        syntax: '<link rel="stylesheet" href="path/to/styles.css" />',
        description: 'Connects an external CSS file. Must always be placed inside <head>, never inside <body>.',
        example: '<head><link rel="stylesheet" href="styles.css" /></head>',
        highYield: true,
      },
      {
        id: 'w01-c3',
        moduleId: 'w01',
        category: 'Semantic Landmarks',
        item: '<header>, <nav>, <main>, <footer>',
        syntax: '<header>...</header> <nav>...</nav> <main>...</main> <footer>...</footer>',
        description: 'Semantic containers defining the banner, navigation, unique main content (one <main> per page), and footer.',
        example: '<main><section><h2>Menu</h2></section></main>',
        highYield: true,
      },
      {
        id: 'w01-c4',
        moduleId: 'w01',
        category: 'Semantic Content',
        item: '<section> vs <article>',
        syntax: '<section>...</section> / <article>...</article>',
        description: '<section> groups thematically related content; <article> wraps a self-contained, independently reusable item.',
        example: '<article><h3>Margarita</h3><p>Tomato, Cheese</p></article>',
        highYield: true,
      },
      {
        id: 'w01-c5',
        moduleId: 'w01',
        category: 'Links & URLs',
        item: 'Relative vs Absolute URLs',
        syntax: '<a href="about.html"> vs <a href="https://example.com">',
        description: 'Relative paths resolve from the current file folder (best for internal pages); absolute URLs include https:// for external sites.',
        example: '<a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>',
        highYield: true,
      },
      {
        id: 'w01-c6',
        moduleId: 'w01',
        category: 'Media',
        item: '<img src alt>',
        syntax: '<img src="images/pic.jpg" alt="Description" />',
        description: 'Void element (no closing tag). alt provides screen-reader text and fallback when the image fails to load.',
        example: '<img src="pizza.png" alt="Pepperoni pizza slice" />',
        highYield: true,
      },
      {
        id: 'w01-c7',
        moduleId: 'w01',
        category: 'Lists & Tables',
        item: '<ul>, <ol>, <table>',
        syntax: '<ul><li>...</li></ul> | <table><tr><th>...</th><td>...</td></tr></table>',
        description: '<ul> is unordered (bullets), <ol> is ordered (numbers). Tables use <th> for header cells and <td> for data cells.',
        example: '<tr><th>Day</th><td>Monday</td></tr>',
        highYield: false,
      },
      {
        id: 'w01-c8',
        moduleId: 'w01',
        category: 'Web Mechanics',
        item: 'DNS, HTTP & DevTools',
        syntax: 'Domain -> DNS -> IP -> HTTP Request -> HTML Response',
        description: 'DNS translates domain names to IP addresses; DevTools (F12) inspects/edits the local DOM temporarily.',
        example: 'Right-click > Inspect to test live HTML edits in browser memory',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w01-q1',
        moduleId: 'w01',
        kind: 'fill_blanks',
        difficulty: 'Core',
        title: 'What HTML Stands For & Document Mode',
        prompt:
          'Complete the two core HTML facts by dragging the correct tiles into the blanks:',
        fillBlanksSpec: {
          segments: [
            { text: '1) HTML stands for' },
            { blankIndex: 0 },
            { blankIndex: 1 },
            { blankIndex: 2 },
            { text: '·  2) HTML5 standards mode doctype:' },
            { blankIndex: 3 },
          ],
          bank: [
            'Markup',
            'Hyperlink',
            '<!DOCTYPE html>',
            'HyperText',
            'Programming',
            'Language',
            '<html5>',
          ],
          expected: ['HyperText', 'Markup', 'Language', '<!DOCTYPE html>'],
        },
        expectedAnswer: '1) HyperText Markup Language  2) <!DOCTYPE html>',
        hint: 'Remember: HTML is a Markup language for HyperText, not a programming language, and the first line starts with <!DOCTYPE ...>.',
        steps: [
          {
            title: 'Expand the HTML acronym',
            explanation: 'HTML stands for HyperText Markup Language (also written Hyper Text Markup Language). "HyperText" refers to links connecting pages, and "Markup" refers to tags describing structure.',
          },
          {
            title: 'Identify the HTML5 doctype',
            explanation: 'The first line of every modern HTML file is <!DOCTYPE html>. Without it, browsers can fall back into legacy "quirks mode".',
            codeBlock: {
              language: 'html',
              code: `<!DOCTYPE html>
<html lang="en">`,
            },
          },
        ],
        tags: ['html-basics', 'acronym', 'doctype', 'wiseflow-recall'],
      },
      {
        id: 'w01-q2',
        moduleId: 'w01',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Where Does <link> Belong?',
        prompt: 'Where should a <link rel="stylesheet" href="styles.css"> element be placed in a valid HTML5 document?',
        options: [
          { id: 'a', label: 'Inside <body>, right before <h1> so styles apply to the heading' },
          { id: 'b', label: 'Inside <head>, alongside <meta> and <title>' },
          { id: 'c', label: 'Before <!DOCTYPE html> at the top of the file' },
          { id: 'd', label: 'Inside <footer> after all visible content has loaded' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'Inside <head>, alongside <meta> and <title>',
        hint: 'Think about the difference between document metadata (instructions for the browser) and visible page content.',
        steps: [
          {
            title: 'Separate metadata from visible content',
            explanation: '<head> contains metadata and resource links that configure the document, whereas <body> contains the visible content displayed in the viewport.',
          },
          {
            title: 'Verify valid placement',
            explanation: 'Placing <link rel="stylesheet" href="styles.css"> inside <head> lets the browser load and apply CSS before painting the body, avoiding an unstyled flash and passing HTML validation.',
            codeBlock: {
              language: 'html',
              code: `<head>
  <meta charset="UTF-8" />
  <title>My Site</title>
  <link rel="stylesheet" href="styles.css" />
</head>`,
            },
          },
        ],
        tags: ['head-vs-body', 'link-tag', 'wiseflow-trap'],
      },
      {
        id: 'w01-q3',
        moduleId: 'w01',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Spot the HTML Bugs in a Menu Page',
        prompt: 'Which option correctly identifies ALL THREE HTML errors in this Star Pizza snippet?',
        codeSnippet: {
          language: 'html',
          label: 'menu.html',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Star Pizza</title>
  </head>
  <body>
    <link rel="stylesheet" href="styles.css" />
    <h1>Star Pizza Menu</h1>
    <img src="images/hawaii.jpg"></img>
  </body>
</html>`,
        },
        options: [
          {
            id: 'a',
            label: '1) <!DOCTYPE html> must be lowercase; 2) <h1> needs a title attribute; 3) <meta> needs a closing </meta> tag',
          },
          {
            id: 'b',
            label: '1) <link> is inside <body> instead of <head>; 2) <img> is a void element and cannot have </img>; 3) <img> is missing an alt attribute',
          },
          {
            id: 'c',
            label: '1) <html lang="en"> is invalid; 2) <img> must use href instead of src; 3) <body> cannot contain both <h1> and <img>',
          },
          {
            id: 'd',
            label: '1) <link> belongs inside <title>; 2) <img> requires a <picture> wrapper; 3) <meta charset="UTF-8" /> belongs inside <body>',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          '1) <link> is inside <body> instead of <head>. 2) <img> is a void element and cannot have a closing </img> tag. 3) <img> is missing an alt attribute describing the image.',
        hint: 'Check where external stylesheets are linked and inspect the <img> tag syntax and accessibility attributes.',
        steps: [
          {
            title: 'Move <link> into <head>',
            explanation: '<link rel="stylesheet"> is metadata and belongs inside <head>, not <body>.',
          },
          {
            title: 'Remove invalid </img> and add alt',
            explanation: '<img> is a void element (no closing tag). Always add a meaningful alt attribute for screen readers and image-load failures.',
            codeBlock: {
              language: 'html',
              label: 'Fixed menu.html',
              code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Star Pizza</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Star Pizza Menu</h1>
    <img src="images/hawaii.jpg" alt="Hawaii pizza with ham and pineapple" />
  </body>
</html>`,
            },
          },
        ],
        tags: ['spot-bug', 'img-alt', 'void-elements', 'link-tag'],
      },
      {
        id: 'w01-q4',
        moduleId: 'w01',
        kind: 'match',
        difficulty: 'Core',
        title: 'Semantic HTML Landmarks vs <div> Soup',
        prompt:
          'Instead of generic <div> elements, match each semantic HTML5 landmark tag to its proper role on a page (one card is a distractor):',
        matchSpec: {
          pairs: [
            {
              id: 'p1',
              prompt: '<header>',
              expectedLabel: 'Top banner / introductory site branding',
            },
            {
              id: 'p2',
              prompt: '<nav>',
              expectedLabel: 'Primary site navigation links',
            },
            {
              id: 'p3',
              prompt: '<main>',
              expectedLabel: 'Unique primary page content (one per page)',
            },
            {
              id: 'p4',
              prompt: '<footer>',
              expectedLabel: 'Bottom contact, links, and copyright info',
            },
          ],
          bank: [
            'Unique primary page content (one per page)',
            'Bottom contact, links, and copyright info',
            'Generic non-semantic styling container (<div>)',
            'Top banner / introductory site branding',
            'Primary site navigation links',
          ],
        },
        expectedAnswer:
          '<header> = Top banner / introductory site branding; <nav> = Primary site navigation links; <main> = Unique primary page content (one per page); <footer> = Bottom contact, links, and copyright info.',
        hint: 'Think about how assistive technology (screen readers) uses landmark tags to jump to page regions.',
        steps: [
          {
            title: 'Map regions to semantic tags',
            explanation: 'Use <header> for top branding/intro, <nav> for main navigation links, <main> for the primary page content (one per page), <section> for thematic groups, <article> for standalone items, and <footer> for contact/copyright info.',
          },
          {
            title: 'Why semantic HTML beats <div> soup',
            explanation: '1) Accessibility: screen readers expose landmark shortcuts (e.g., "skip to main" or "jump to navigation"). 2) Maintainability & SEO: developers and search engines immediately understand content hierarchy.',
          },
        ],
        tags: ['semantic-html', 'accessibility', 'landmarks', 'match'],
      },
      {
        id: 'w01-q5',
        moduleId: 'w01',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Predict Relative URL Resolution',
        prompt:
          'A project hosted at https://alice.github.io/web-intro/ has files at:\n- /web-intro/index.html\n- /web-intro/images/avatar.png\n- /web-intro/pages/about.html\n\nInside pages/about.html, which option correctly predicts what each path resolves to and which ones break (404)?',
        codeSnippet: {
          language: 'html',
          label: 'pages/about.html',
          code: `<a href="../index.html">Back Home</a>
<img src="images/avatar.png" alt="Alice" />
<a href="www.github.com">GitHub</a>`,
        },
        options: [
          {
            id: 'a',
            label: '1) ../index.html -> /web-intro/index.html (OK); 2) images/avatar.png -> /web-intro/images/avatar.png (OK); 3) www.github.com -> https://www.github.com (OK)',
          },
          {
            id: 'b',
            label: '1) ../index.html -> /web-intro/pages/index.html (404); 2) images/avatar.png -> /web-intro/images/avatar.png (OK); 3) www.github.com -> /web-intro/pages/www.github.com (404)',
          },
          {
            id: 'c',
            label: '1) ../index.html -> /web-intro/index.html (OK); 2) images/avatar.png -> /web-intro/pages/images/avatar.png (404); 3) www.github.com -> /web-intro/pages/www.github.com (404)',
          },
          {
            id: 'd',
            label: '1) ../index.html -> /index.html (404); 2) images/avatar.png -> /web-intro/pages/images/avatar.png (404); 3) www.github.com -> https://www.github.com (OK)',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer:
          '1) "../index.html" resolves to https://alice.github.io/web-intro/index.html (works). 2) "images/avatar.png" resolves to https://alice.github.io/web-intro/pages/images/avatar.png (404! Needs "../images/avatar.png"). 3) "www.github.com" resolves to https://alice.github.io/web-intro/pages/www.github.com (404! Missing https://).',
        hint: 'Every relative URL starts from the folder of the current HTML file (pages/), NOT the project root, unless it uses "../" to go up one folder.',
        steps: [
          {
            title: 'Determine the base folder',
            explanation: 'The browser is currently viewing https://alice.github.io/web-intro/pages/about.html, so the base directory is /web-intro/pages/.',
          },
          {
            title: 'Resolve "../index.html"',
            explanation: '".." steps up one directory from /web-intro/pages/ to /web-intro/, finding https://alice.github.io/web-intro/index.html (valid).',
          },
          {
            title: 'Resolve "images/avatar.png" and "www.github.com"',
            explanation: '"images/avatar.png" looks inside /web-intro/pages/images/avatar.png (404 — should be ../images/avatar.png). "www.github.com" lacks a protocol (https://), so the browser treats it as a relative file in /web-intro/pages/www.github.com (404).',
          },
        ],
        tags: ['relative-urls', 'absolute-urls', 'paths'],
      },
      {
        id: 'w01-q6',
        moduleId: 'w01',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Editing a Live Page in DevTools',
        prompt:
          'True or False: When you open Browser DevTools (Inspect) on a news website and change an <h1> headline, you are modifying the HTML file stored on the website’s server.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False',
        hint: 'Remember the client–server model: DevTools runs inside your browser on your local copy of the DOM.',
        steps: [
          {
            title: 'Understand what DevTools edits',
            explanation: 'Your browser downloaded a copy of the HTML over HTTP and built a local DOM in memory.',
          },
          {
            title: 'Verify persistence',
            explanation: 'DevTools only edits that temporary local copy in your browser. As soon as you refresh the page, your browser fetches the original HTML from the server again.',
          },
        ],
        tags: ['devtools', 'client-server', 'true-false'],
      },
      {
        id: 'w01-q7',
        moduleId: 'w01',
        kind: 'mcq_single',
        difficulty: 'Medium',
        title: 'Journey of a Web Request',
        prompt: 'Which sequence correctly describes the order of events when you click a link to https://via.dk?',
        options: [
          { id: 'a', label: 'Browser parses HTML -> DNS resolves IP -> Server sends HTTP response' },
          { id: 'b', label: 'DNS resolves via.dk to an IP -> Browser sends HTTP request -> Server returns HTTP response with HTML -> Browser renders HTML' },
          { id: 'c', label: 'HTTP sends HTML to DNS -> DNS renders CSS -> Browser stores IP' },
          { id: 'd', label: 'Browser sends CSS first -> Server asks DNS for HTML -> User opens Live Server' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'DNS resolves via.dk to an IP -> Browser sends HTTP request -> Server returns HTTP response with HTML -> Browser renders HTML',
        hint: 'You cannot send an HTTP request to a server until you know its IP address.',
        steps: [
          {
            title: 'Locate the server via DNS',
            explanation: 'First, DNS translates the human-friendly domain name (via.dk) into an IP address.',
          },
          {
            title: 'Exchange HTTP messages and render',
            explanation: 'Next, the browser sends an HTTP GET request to that IP, the server sends back an HTTP response containing HTML, and the browser parses and renders the page.',
          },
        ],
        tags: ['dns', 'http', 'web-infrastructure'],
      },
      {
        id: 'w01-q8',
        moduleId: 'w01',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Spot Semantic & Table Mistakes',
        prompt: 'Which option identifies the TWO semantic/structural mistakes in this personal profile page snippet?',
        codeSnippet: {
          language: 'html',
          label: 'profile.html',
          code: `<main>
  <h1>About Me</h1>
  <p>Studying Software Engineering at VIA.</p>
</main>
<main>
  <h2>Weekly Schedule</h2>
  <table>
    <tr>
      <td>Day</td>
      <td>Course</td>
    </tr>
    <tr>
      <td>Monday</td>
      <td>WEB1</td>
    </tr>
  </table>
</main>`,
        },
        options: [
          {
            id: 'a',
            label: '1) Two <main> elements exist on the same page (only one visible <main> is allowed); 2) Table header cells "Day" and "Course" use <td> instead of <th>',
          },
          {
            id: 'b',
            label: '1) <h1> and <h2> cannot appear in the same document; 2) <table> must be placed inside <header>',
          },
          {
            id: 'c',
            label: '1) <main> cannot contain <p> directly; 2) Table rows must use <li> instead of <tr>',
          },
          {
            id: 'd',
            label: '1) <main> must be wrapped inside <table>; 2) "Monday" and "WEB1" must use <th> instead of <td>',
          },
        ],
        correctOptionIds: ['a'],
        expectedAnswer:
          '1) There are two <main> elements on the same page (a document must have only one visible <main>; the second block should be a <section> inside the single <main>). 2) The table header row uses <td> instead of <th> for "Day" and "Course".',
        hint: 'Check how many <main> landmarks are allowed per page and inspect the first row of the table.',
        steps: [
          {
            title: 'Use a single <main> landmark',
            explanation: 'HTML allows only one visible <main> element per page so assistive technologies know where primary content begins. Put both blocks inside one <main> using <section> elements.',
          },
          {
            title: 'Use <th> for table headings',
            explanation: 'Header cells ("Day", "Course") must use <th> (optionally inside <thead>) rather than <td> so screen readers and browsers treat them as column headers.',
            codeBlock: {
              language: 'html',
              code: `<main>
  <section>
    <h1>About Me</h1>
    <p>Studying Software Engineering at VIA.</p>
  </section>
  <section>
    <h2>Weekly Schedule</h2>
    <table>
      <thead>
        <tr><th>Day</th><th>Course</th></tr>
      </thead>
      <tbody>
        <tr><td>Monday</td><td>WEB1</td></tr>
      </tbody>
    </table>
  </section>
</main>`,
            },
          },
        ],
        tags: ['semantic-html', 'tables', 'main-landmark', 'spot-bug'],
      },
    ],
  },
  {
    id: 'w04',
    number: '04',
    title: '04 · First Project (Static Setup & DevTools)',
    courseUrl: 'https://kasperknop.github.io/WEB1/04-first-project/',
    unit: 'HTML & Web Basics',
    overview:
      'Your first course project brings HTML, CSS, responsive layout, project organization, and static deployment together in a multi-page CV and portfolio site. In this module you focus on clean folder structure, consistent lowercase hyphenated filenames, shared external stylesheets, W3C validation, DevTools responsive testing, and publishing with GitHub Pages.',
    keyConcepts: [
      'Multi-page static architecture: separate HTML files (index.html, cv.html, portfolio.html) sharing a consistent <nav> and one external CSS file.',
      'Naming & folder conventions: organize assets into folders (/images/, /css/) and use lowercase, hyphenated filenames (about-me.html, project-one.png) to avoid broken paths on case-sensitive web servers.',
      'Mobile-first workflow & DevTools testing: verify responsive layouts at key widths (375px mobile, 768px tablet, 1024px desktop) using the browser DevTools Device Toolbar.',
      'W3C HTML & CSS validation: run every page through validator.w3.org and jigsaw.w3.org to catch unclosed tags, duplicate IDs, missing alt attributes, or invalid CSS.',
      'Static hosting on GitHub Pages: serves from https://<username>.github.io/<repo-name>/, requires index.html at the site root, and makes root-relative paths (/images/...) break if you forget the repo subfolder.',
    ],
    learningObjectives: [
      'Organize a multi-page static website with clean subfolders and lowercase hyphenated filenames.',
      'Link a shared external stylesheet cleanly inside <head> across multiple HTML pages using relative paths.',
      'Test responsive layouts at 375px, 768px, and 1024px in Browser DevTools and inspect DOM/style issues.',
      'Validate HTML and CSS with W3C tools and deploy the finished project to GitHub Pages without broken assets.',
    ],
    examTraps: [
      'GitHub Pages hosts project sites under /<repo-name>/, so root-relative paths like href="/styles.css" or src="/images/me.jpg" work locally on Live Server (/) but FAIL (404) on GitHub Pages! Always use relative paths like href="styles.css" or href="../styles.css".',
      'Windows/macOS filesystems are usually case-insensitive, while GitHub Pages runs on Linux (case-sensitive): linking to Images/Me.JPG when the file is images/me.jpg works on Windows and breaks after deploying.',
      'The homepage MUST be named index.html (all lowercase) in the published root folder, otherwise visiting the GitHub Pages URL shows a 404 error.',
      'Checking only your desktop browser window misses mobile overflow bugs — always test 375px, 768px, and 1024px in DevTools.',
    ],
    walkthrough: [
      {
        title: 'Step 1 · Organize Files and Lowercase Hyphenated Names',
        explanation:
          'Create a clean folder structure before coding. Keep index.html at the root so web servers find your home page automatically, and use lowercase, hyphenated names without spaces so URLs stay clean and case-sensitive servers never break.',
        codeBlock: {
          language: 'text',
          label: 'Recommended Project Tree',
          code: `cv-portfolio/
├── index.html          (About Me / Home)
├── cv.html             (Education, Experience, Skills)
├── portfolio.html      (5+ Showcase Projects)
├── css/
│   └── styles.css      (Shared external stylesheet)
└── images/
    ├── profile-photo.jpg
    └── project-weather.png`,
        },
        keyTakeaway: 'Lowercase hyphenated filenames prevent URL encoding (%20) and case-sensitivity bugs on Linux servers.',
      },
      {
        title: 'Step 2 · Link Shared Navigation & External CSS Across Pages',
        explanation:
          'Every HTML page should link the same external stylesheet inside <head> and include a consistent <nav> inside <header>. Keep all styling out of HTML attributes and <style> tags so one CSS update applies across the whole site.',
        codeBlock: {
          language: 'html',
          label: 'cv.html (Shared Header & Stylesheet)',
          code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>CV · Alex Nielsen</title>
    <link rel="stylesheet" href="css/styles.css" />
  </head>
  <body>
    <header>
      <nav aria-label="Main navigation">
        <ul>
          <li><a href="index.html">About Me</a></li>
          <li><a href="cv.html" aria-current="page">CV</a></li>
          <li><a href="portfolio.html">Portfolio</a></li>
        </ul>
      </nav>
    </header>
    <main>
      <h1>Curriculum Vitae</h1>
    </main>
  </body>
</html>`,
        },
        keyTakeaway: 'Use relative paths (css/styles.css) and include the viewport <meta> tag on every page for mobile responsiveness.',
      },
      {
        title: 'Step 3 · Inspect & Test Breakpoints in DevTools',
        explanation:
          'Open DevTools (F12 or Ctrl+Shift+I / Cmd+Opt+I), click the Toggle Device Toolbar icon (Ctrl+Shift+M), and test your site at 375px, 768px, and 1024px. Watch for horizontal scrollbars, clipped text, or broken image aspect ratios.',
        codeBlock: {
          language: 'text',
          label: 'DevTools Verification Checklist',
          code: `1. Open DevTools -> Toggle Device Toolbar (Ctrl+Shift+M)
2. Test widths: 375px (mobile), 768px (tablet), 1024px (desktop)
3. Check Console & Network tabs for any 404 (missing image/CSS) errors
4. Paste HTML into https://validator.w3.org/ -> aim for 0 errors`,
        },
        keyTakeaway: 'DevTools Network tab immediately reveals 404 asset paths and broken filenames before you submit.',
      },
    ],
    cheatSheet: [
      {
        id: 'w04-c1',
        moduleId: 'w04',
        category: 'Project Setup',
        item: 'Entry Point (index.html)',
        syntax: 'root/index.html',
        description: 'Default file served by static hosts like GitHub Pages when visiting a folder or repository URL.',
        example: 'https://user.github.io/portfolio/ -> loads index.html',
        highYield: true,
      },
      {
        id: 'w04-c2',
        moduleId: 'w04',
        category: 'File Naming',
        item: 'Lowercase Hyphenated Paths',
        syntax: 'about-me.html, images/profile-pic.jpg',
        description: 'Avoids spaces (%20) and case-mismatch 404s when moving from Windows/macOS to case-sensitive Linux hosts.',
        example: '<a href="about-me.html">About Me</a>',
        highYield: true,
      },
      {
        id: 'w04-c3',
        moduleId: 'w04',
        category: 'Path Safety',
        item: 'Relative vs Root-Relative Paths',
        syntax: 'href="css/styles.css" (good) vs href="/css/styles.css" (breaks in subfolder)',
        description: 'Relative paths work both on Live Server and inside GitHub Pages project subfolders (/<repo-name>/).',
        example: '<link rel="stylesheet" href="css/styles.css" />',
        highYield: true,
      },
      {
        id: 'w04-c4',
        moduleId: 'w04',
        category: 'Mobile Viewport',
        item: 'Viewport Meta Tag',
        syntax: '<meta name="viewport" content="width=device-width, initial-scale=1.0" />',
        description: 'Required in <head> so mobile browsers and DevTools 375px emulation render at true CSS pixel width instead of zooming out.',
        example: '<head><meta name="viewport" content="width=device-width, initial-scale=1.0" /></head>',
        highYield: true,
      },
      {
        id: 'w04-c5',
        moduleId: 'w04',
        category: 'Quality Assurance',
        item: 'W3C Validators & DevTools Network',
        syntax: 'validator.w3.org | DevTools > Network + Device Toolbar',
        description: 'Validates HTML/CSS syntax, checks 375px/768px/1024px responsiveness, and catches 404 asset loads.',
        example: 'Filter DevTools Network by status 404 to spot broken image or CSS links',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w04-q1',
        moduleId: 'w04',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: '404 Error on GitHub Pages Root URL',
        prompt:
          'You push your CV project containing Home.html, CV.html, and styles.css to a public GitHub repository and enable GitHub Pages on the main branch. Visiting https://username.github.io/my-cv/ returns a 404 error. What is the primary cause?',
        options: [
          { id: 'a', label: 'GitHub Pages does not support external CSS files' },
          { id: 'b', label: 'There is no lowercase index.html file in the published root directory' },
          { id: 'c', label: 'GitHub Pages requires JavaScript on the home page' },
          { id: 'd', label: 'HTML files must be placed inside a /pages/ subfolder for GitHub Pages' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'There is no lowercase index.html file in the published root directory',
        hint: 'What specific filename do web servers look for automatically when no filename is given in the URL?',
        steps: [
          {
            title: 'Identify the default directory document',
            explanation: 'When a user visits https://username.github.io/my-cv/, the static web server automatically looks for index.html (all lowercase) at the root.',
          },
          {
            title: 'Apply the fix',
            explanation: 'Rename Home.html to index.html and update navigation links to match lowercase filenames (e.g. cv.html).',
          },
        ],
        tags: ['github-pages', 'static-hosting', 'index-html'],
      },
      {
        id: 'w04-q2',
        moduleId: 'w04',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Works on Live Server, Unstyled on GitHub Pages',
        prompt:
          'Your portfolio looks great on VS Code Live Server (http://127.0.0.1:5500/index.html), but after deploying to https://sara.github.io/portfolio/, all CSS and images fail with 404 errors in the DevTools Network tab. What is the bug in index.html?',
        codeSnippet: {
          language: 'html',
          label: 'index.html',
          code: `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Sara Portfolio</title>
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body>
  <img src="/images/profile.jpg" alt="Sara portrait" />
</body>`,
        },
        options: [
          {
            id: 'a',
            label: 'The viewport <meta> tag blocks external stylesheets on GitHub Pages',
          },
          {
            id: 'b',
            label: 'Self-closing /> syntax on <link> and <img> is rejected by GitHub Pages',
          },
          {
            id: 'c',
            label: 'GitHub Pages requires CSS files to be named index.css in the root folder',
          },
          {
            id: 'd',
            label: 'The leading "/" makes paths root-relative (sara.github.io/css/...) instead of relative to /portfolio/; remove the leading "/"',
          },
        ],
        correctOptionIds: ['d'],
        expectedAnswer:
          'The leading "/" makes "/css/styles.css" and "/images/profile.jpg" root-relative, resolving to https://sara.github.io/css/styles.css instead of https://sara.github.io/portfolio/css/styles.css. Remove the leading slash ("css/styles.css" and "images/profile.jpg").',
        hint: 'Notice the leading slash "/" in href="/css/styles.css" and src="/images/profile.jpg", and compare the Live Server URL with the GitHub Pages URL.',
        steps: [
          {
            title: 'Contrast root-relative vs relative paths',
            explanation: 'A leading slash ("/") tells the browser to start from the domain root (https://sara.github.io/), stripping out the /portfolio/ subfolder.',
          },
          {
            title: 'Switch to relative paths',
            explanation: 'Use href="css/styles.css" and src="images/profile.jpg" (no leading slash) so paths resolve relative to index.html in any folder.',
            codeBlock: {
              language: 'html',
              code: `<link rel="stylesheet" href="css/styles.css" />
<img src="images/profile.jpg" alt="Sara portrait" />`,
            },
          },
        ],
        tags: ['relative-urls', 'github-pages', 'devtools', 'spot-bug'],
      },
      {
        id: 'w04-q3',
        moduleId: 'w04',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'External CSS vs Duplicated <style> Blocks',
        prompt:
          'True or False: In a multi-page static website (About Me, CV, Portfolio), linking one shared external CSS file in each page’s <head> ensures consistent design and lets you update site-wide styles in a single place.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['true'],
        expectedAnswer: 'True',
        hint: 'Think about maintainability when you want to change the navigation bar color across 3+ HTML pages.',
        steps: [
          {
            title: 'Evaluate maintainability and caching',
            explanation: 'With an external stylesheet linked in <head>, all pages share the exact same rules, so editing styles.css once updates every page and browsers can cache the CSS file.',
          },
        ],
        tags: ['external-css', 'project-setup', 'true-false'],
      },
      {
        id: 'w04-q4',
        moduleId: 'w04',
        kind: 'conceptual',
        difficulty: 'Medium',
        title: 'DevTools & Validation Workflow Before Submission',
        prompt:
          'Which workflow best uses Browser DevTools and online validators to verify a Session 04 static site before submitting the GitHub Pages link?',
        options: [
          {
            id: 'a',
            label: 'Only check the site in a full-screen desktop window on Live Server without deploying first',
          },
          {
            id: 'b',
            label: 'Test 375px/768px/1024px in DevTools Device Toolbar, inspect Network/Console for 404s on the live URL, and run W3C HTML & CSS validators',
          },
          {
            id: 'c',
            label: 'Edit broken CSS rules directly in the DevTools Elements panel so changes permanently save to GitHub',
          },
          {
            id: 'd',
            label: 'Run Prettier on HTML files only and skip checking images or mobile breakpoints',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          '1) Use DevTools Device Toolbar to test layouts at 375px, 768px, and 1024px for overflow or broken alignment. 2) Check the DevTools Console and Network tab for 404 errors on CSS/images (catching case mismatches or bad relative paths). 3) Run HTML through validator.w3.org and CSS through jigsaw.w3.org/css-validator/ to fix syntax/accessibility errors.',
        hint: 'Combine three checks: responsive screen widths, Network/Console errors, and W3C validators.',
        steps: [
          {
            title: 'Responsive & asset checks in DevTools',
            explanation: 'Open DevTools (F12): toggle Device Toolbar to test 375px, 768px, and 1024px widths, and inspect the Network tab on the live GitHub Pages URL to confirm every asset loads with status 200 (not 404).',
          },
          {
            title: 'Standards validation',
            explanation: 'Run each HTML page through the W3C Markup Validator (validator.w3.org) and the stylesheet through the W3C CSS Validator to eliminate invalid tags, unclosed elements, or missing alt attributes.',
          },
        ],
        tags: ['devtools', 'validation', 'responsive-testing'],
      },
    ],
  },
  {
    id: 'w05',
    number: '05',
    title: '05 · Forms & Validation',
    courseUrl: 'https://kasperknop.github.io/WEB1/05-forms/',
    unit: 'HTML & Web Basics',
    overview:
      'HTML forms turn static pages into interactive interfaces that collect user input and send it to a server. In this session you learn how <form> action and method (GET vs POST) work, how to wire accessible <label for="..."> + id pairs and name attributes, and how to enforce client-side rules with HTML5 constraint validation and CSS :valid / :invalid feedback.',
    keyConcepts: [
      '<form action="..." method="get|post">: action specifies the destination URL; method="get" (the default) puts data in the URL query string (?q=...), while method="post" puts data in the HTTP request body for logins and mutations.',
      'The name attribute is mandatory for submission: an input without a name attribute (or with disabled) is NOT sent when the form submits.',
      'Accessible labeling: <label for="email"> must match id="email" on the control so clicking the label focuses the input and screen readers announce it.',
      'Semantic grouping: <fieldset> groups related inputs with a descriptive <legend>.',
      'HTML5 input types & controls: email, password, tel, number, date, range, color, file, checkbox, radio (share the same name per group), <select>/<option>, and <textarea>.',
      'Constraint validation attributes: required, type, min, max, minlength, maxlength, and pattern (regex). Note: pattern only validates non-empty values unless required is also set.',
      'Real-time CSS feedback: combine :not(:placeholder-shown):invalid and :not(:placeholder-shown):valid so fields do not show red error borders before the user starts typing.',
    ],
    learningObjectives: [
      'Choose correctly between GET (search/filtering) and POST (login, payment, sensitive or mutating actions) on <form>.',
      'Connect every form control with a matching <label for="..."> + id pair and give every submitted field a clear name attribute.',
      'Apply HTML5 constraint validation attributes (required, type, min, max, minlength, maxlength, pattern) to catch bad input before submission.',
      'Group radio buttons and form sections cleanly using shared name attributes, <fieldset>, and <legend>.',
      'Explain why client-side HTML5 validation improves UX but must always be paired with server-side validation.',
    ],
    examTraps: [
      'Forgetting the name attribute on an <input>, <select>, or <textarea>: the field renders fine on screen, passes <label for="..."> + id, and validates, yet sends NOTHING to the server on submit!',
      'Using name instead of id in <label for="...">: the for attribute MUST match the element’s id, NOT its name.',
      'Omitting method="post" on a login or password form: <form action="/login"> defaults to method="get", exposing passwords in the browser address bar and history!',
      'Thinking pattern="\\d{8}" alone requires input: pattern ignores an empty field unless required is also added.',
      'Putting <button>Cancel</button> inside a <form> without type="button": inside a form, <button> defaults to type="submit" and submits the form!',
      'Assuming disabled and readonly behave identically on submit: readonly values ARE submitted; disabled values are NOT submitted.',
    ],
    walkthrough: [
      {
        title: 'Step 1 · Build a GET Search Form (Query String Submission)',
        explanation:
          'When a form retrieves or searches data without changing server state, use method="get" (the default). Each named input becomes a key=value pair in the URL query string.',
        codeBlock: {
          language: 'html',
          label: 'search-form.html',
          code: `<form action="https://www.google.com/search" method="get">
  <label for="search-query">Search</label>
  <input
    id="search-query"
    name="q"
    type="search"
    placeholder="Enter search terms"
    required
    autofocus
  />
  <button type="submit">Search</button>
</form>`,
        },
        keyTakeaway: 'Submitting "web1" sends a GET request to https://www.google.com/search?q=web1 because name="q".',
      },
      {
        title: 'Step 2 · Build an Accessible POST Login Form',
        explanation:
          'Login and account forms send sensitive credentials, so they MUST use method="post". Group controls in <fieldset> with <legend>, pair every <label for="..."> with its input id, and give every submitted field a name.',
        codeBlock: {
          language: 'html',
          label: 'login-form.html',
          code: `<form action="/login" method="post">
  <fieldset>
    <legend>Login</legend>
    <div>
      <label for="email">Email</label>
      <input id="email" name="email" type="email" placeholder="Enter email" required autofocus />
    </div>
    <div>
      <label for="password">Password</label>
      <input id="password" name="password" type="password" minlength="6" required />
    </div>
    <div>
      <input id="remember-me" name="remember" type="checkbox" value="yes" />
      <label for="remember-me">Remember me</label>
    </div>
    <button type="submit">Log in</button>
  </fieldset>
</form>`,
        },
        keyTakeaway: 'Use method="post" for passwords, link label for -> input id, and include name on every submitted control.',
      },
      {
        title: 'Step 3 · Enforce HTML5 Constraint Validation',
        explanation:
          'HTML5 attributes validate data automatically on submit without JavaScript: required forbids empty values, type="email" checks email format, min/max constrain numbers or dates, minlength/maxlength constrain text length, and pattern checks a regular expression against the whole value.',
        codeBlock: {
          language: 'html',
          label: 'callback-validation.html',
          code: `<form action="/schedule-call" method="post">
  <label for="phone">Danish Phone Number</label>
  <input placeholder="+45" size="3" disabled />
  <input
    id="phone"
    name="phoneNumber"
    type="tel"
    pattern="\\d{8}|\\d{2} \\d{2} \\d{2} \\d{2}"
    placeholder="12345678"
    required
  />

  <label for="guests">Party Size (1–8)</label>
  <input id="guests" name="guests" type="number" min="1" max="8" required />

  <label for="window">Time Window</label>
  <select id="window" name="timeWindow" required>
    <option value="">Choose a window...</option>
    <option value="morning">Morning (08:00–12:00)</option>
    <option value="evening">Evening (20:00–22:00)</option>
  </select>

  <button type="submit">Request Call</button>
</form>`,
        },
        keyTakeaway: 'An empty <option value=""> works with required on <select> to force the user to pick a real option.',
      },
      {
        title: 'Step 4 · Add Real-Time CSS Validation Feedback',
        explanation:
          'Plain input:invalid highlights required fields red immediately on page load. Combining :not(:placeholder-shown) with :valid and :invalid delays visual feedback until the user actually types something.',
        codeBlock: {
          language: 'css',
          label: 'validation-feedback.css',
          code: `input:not(:placeholder-shown):invalid {
  outline-color: var(--invalid);
}

input:not(:placeholder-shown):valid {
  outline-color: var(--valid);
}

input:focus:invalid {
  outline-color: var(--primary);
}`,
        },
        keyTakeaway: 'HTML5 constraint validation improves UX, but servers must always re-validate because DevTools can bypass client rules.',
      },
    ],
    cheatSheet: [
      {
        id: 'w05-c1',
        moduleId: 'w05',
        category: 'Form Submission',
        item: '<form action method>',
        syntax: '<form action="/submit" method="post">',
        description: 'action is the target URL; GET (default) appends data to URL query string, POST sends data in request body.',
        example: '<form action="/login" method="post">...</form>',
        highYield: true,
      },
      {
        id: 'w05-c2',
        moduleId: 'w05',
        category: 'Form Submission',
        item: 'name Attribute',
        syntax: '<input id="email" name="email" type="email" />',
        description: 'Defines the key sent to the server on submit. Controls without a name attribute are omitted from submission.',
        example: '<input name="q" /> -> submits ?q=value',
        highYield: true,
      },
      {
        id: 'w05-c3',
        moduleId: 'w05',
        category: 'Accessibility',
        item: '<label for="..."> + id',
        syntax: '<label for="pwd">Password</label><input id="pwd" name="pwd" />',
        description: 'Binds label to input via matching id (not name) for screen readers and click-to-focus.',
        example: '<label for="agree">Agree</label><input id="agree" type="checkbox" />',
        highYield: true,
      },
      {
        id: 'w05-c4',
        moduleId: 'w05',
        category: 'Grouping',
        item: '<fieldset> & <legend>',
        syntax: '<fieldset><legend>Title</legend>...</fieldset>',
        description: 'Semantically groups related controls (such as login inputs or radio choices) with an accessible caption.',
        example: '<fieldset><legend>Shipping</legend>...</fieldset>',
        highYield: false,
      },
      {
        id: 'w05-c5',
        moduleId: 'w05',
        category: 'Validation',
        item: 'required & type',
        syntax: '<input type="email" required />',
        description: 'required blocks empty submission; type="email" or type="url" enforces format checks automatically.',
        example: '<input type="email" name="email" required />',
        highYield: true,
      },
      {
        id: 'w05-c6',
        moduleId: 'w05',
        category: 'Validation',
        item: 'min, max, minlength, maxlength',
        syntax: 'min="1" max="10" | minlength="6" maxlength="50"',
        description: 'min/max restrict numeric or date ranges; minlength/maxlength restrict character counts.',
        example: '<input type="password" minlength="8" required />',
        highYield: true,
      },
      {
        id: 'w05-c7',
        moduleId: 'w05',
        category: 'Validation',
        item: 'pattern (Regex)',
        syntax: '<input pattern="\\d{3}" required />',
        description: 'Requires non-empty values to match the entire regex. Always pair with required if empty values are disallowed.',
        example: '<input name="cvv" pattern="\\d{3}" required />',
        highYield: true,
      },
      {
        id: 'w05-c8',
        moduleId: 'w05',
        category: 'Controls & CSS',
        item: '<button type> & :valid/:invalid',
        syntax: '<button type="button"> | input:not(:placeholder-shown):invalid',
        description: '<button> inside a form defaults to type="submit". Use :not(:placeholder-shown) so empty fields do not start red.',
        example: '<button type="button">Cancel</button>',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w05-q1',
        moduleId: 'w05',
        kind: 'spot_bug',
        difficulty: 'Core',
        title: 'Three Bugs in a Login Form',
        prompt: 'Which option identifies all THREE bugs affecting security, accessibility, and data submission in this login form?',
        codeSnippet: {
          language: 'html',
          label: 'login.html',
          code: `<form action="/login">
  <label for="user-email">Email</label>
  <input id="email" type="email" required />

  <label for="pwd">Password</label>
  <input id="pwd" type="password" required />

  <button>Log in</button>
</form>`,
        },
        options: [
          {
            id: 'a',
            label: '1) action="/login" must be a full https:// URL; 2) type="password" needs minlength; 3) <button> needs an onclick handler',
          },
          {
            id: 'b',
            label: '1) <form> is missing method="post" (defaults to GET); 2) <label for="user-email"> does not match id="email"; 3) Both <input> elements lack name attributes',
          },
          {
            id: 'c',
            label: '1) <form> must use method="get"; 2) <label for="pwd"> must match name instead of id; 3) <button> must use type="button"',
          },
          {
            id: 'd',
            label: '1) required cannot be used on type="password"; 2) <fieldset> is mandatory for a form to submit; 3) id="email" must be removed',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          '1) Missing method="post" (defaults to GET, putting the password in the URL query string). 2) <label for="user-email"> does not match id="email". 3) Both <input> elements lack name attributes, so neither email nor password is sent to the server.',
        hint: 'Check the default <form> method, compare every for and id pair, and check what attribute tells the server the field key.',
        steps: [
          {
            title: 'Check the HTTP method',
            explanation: 'Without method="post", <form> defaults to method="get", exposing credentials in the URL.',
          },
          {
            title: 'Check label association and name attributes',
            explanation: 'Change for="user-email" to for="email" so it matches id="email", and add name="email" and name="password" so both values are included in the POST body.',
            codeBlock: {
              language: 'html',
              code: `<form action="/login" method="post">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" required />

  <label for="pwd">Password</label>
  <input id="pwd" name="password" type="password" required />

  <button type="submit">Log in</button>
</form>`,
            },
          },
        ],
        tags: ['forms', 'method-post', 'label-for', 'name-attribute', 'spot-bug'],
      },
      {
        id: 'w05-q2',
        moduleId: 'w05',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Predict the Submitted Form URL',
        prompt:
          'A user opens this form and immediately clicks "Search" without changing any fields. What exact URL does the browser navigate to?',
        codeSnippet: {
          language: 'html',
          label: 'search.html',
          code: `<form action="https://example.com/search">
  <input type="text" name="q" value="html" />
  <input type="text" value="ignored" />
  <input type="text" name="lang" value="en" disabled />
  <button>Search</button>
</form>`,
        },
        options: [
          { id: 'a', label: 'https://example.com/search?q=html&lang=en' },
          { id: 'b', label: 'https://example.com/search?q=html&ignored=&lang=en' },
          { id: 'c', label: 'https://example.com/search?q=html' },
          { id: 'd', label: 'https://example.com/search (POST body only, no query string)' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'https://example.com/search?q=html',
        hint: 'Recall the default form method, what happens when an input has no name, and what disabled does during submission.',
        steps: [
          {
            title: 'Identify the HTTP method',
            explanation: 'No method attribute is specified, so the form defaults to method="get", appending submitted pairs after "?" in the action URL.',
          },
          {
            title: 'Filter which controls are submitted',
            explanation: 'The first input has name="q" and value="html", so q=html is submitted. The second input has no name attribute (omitted). The third input is disabled (disabled controls are never submitted).',
          },
          {
            title: 'Build the final URL',
            explanation: 'Combining action with the single submitted pair yields https://example.com/search?q=html.',
          },
        ],
        tags: ['predict-output', 'get-query-string', 'name-attribute', 'disabled'],
      },
      {
        id: 'w05-q3',
        moduleId: 'w05',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Binding <label> to <input>',
        prompt:
          'Which attribute on <label> must match which attribute on <input> so clicking the label focuses the input and screen readers announce it properly?',
        options: [
          { id: 'a', label: 'The label’s name attribute must match the input’s id attribute' },
          { id: 'b', label: 'The label’s for attribute must match the input’s name attribute' },
          { id: 'c', label: 'The label’s for attribute must match the input’s id attribute' },
          { id: 'd', label: 'The label’s id attribute must match the input’s placeholder attribute' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'The label’s for attribute must match the input’s id attribute',
        hint: 'name is for server submission; which unique DOM attribute does <label for="..."> target?',
        steps: [
          {
            title: 'Distinguish id from name',
            explanation: 'The for attribute on <label> pairs strictly with the unique id attribute on the form control (e.g., <label for="phone"> + <input id="phone" name="phoneNumber">).',
          },
        ],
        tags: ['label-for', 'accessibility', 'forms'],
      },
      {
        id: 'w05-q4',
        moduleId: 'w05',
        kind: 'fill_blanks',
        difficulty: 'Core',
        title: 'HTML5 Constraint Validation Attributes',
        prompt:
          'Drag the missing HTML5 constraint validation attributes into the blanks:\n1) Make an 8-digit Danish phone field mandatory and match exactly 8 digits.\n2) Restrict a numeric ticket count between 1 and 5 inclusive.',
        fillBlanksSpec: {
          segments: [
            { text: '1) <input type="tel" name="phone" /* 8-digit regex */' },
            { blankIndex: 0 },
            { text: '/* mandatory */' },
            { blankIndex: 1 },
            { text: '/>\n2) <input type="number" name="tickets" /* min */' },
            { blankIndex: 2 },
            { text: '/* max */' },
            { blankIndex: 3 },
            { text: 'required />' },
          ],
          bank: [
            'maxlength="8"',
            'min="1"',
            'required',
            'range="1-5"',
            'pattern="\\d{8}"',
            'length="8"',
            'max="5"',
          ],
          expected: ['pattern="\\d{8}"', 'required', 'min="1"', 'max="5"'],
        },
        expectedAnswer: '1) pattern="\\d{8}" and required  2) min="1" and max="5"',
        hint: 'Regex validation uses pattern; mandatory fields use required; numeric range bounds use min and max.',
        steps: [
          {
            title: 'Select regex and mandatory attributes',
            explanation: 'pattern="\\d{8}" enforces 8 digits, and required ensures the user cannot leave the input blank.',
          },
          {
            title: 'Select numeric range attributes',
            explanation: 'On <input type="number">, min="1" and max="5" restrict the allowed integer range (whereas minlength/maxlength are for text character count).',
          },
        ],
        tags: ['validation', 'pattern', 'min-max', 'required', 'fill-blanks'],
      },
      {
        id: 'w05-q5',
        moduleId: 'w05',
        kind: 'true_false',
        difficulty: 'Medium',
        title: 'Does pattern Alone Reject Empty Inputs?',
        prompt:
          'True or False: Given <input type="text" name="cvv" pattern="\\d{3}"> (without the required attribute), the browser will block form submission if the user leaves the CVV field completely blank.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False',
        hint: 'In HTML5 constraint validation, pattern treats an empty string as "optional unless required is present".',
        steps: [
          {
            title: 'Check how HTML5 evaluates pattern on empty strings',
            explanation: 'By specification, the pattern attribute only validates when the input has a non-empty value. An empty input passes pattern validation.',
          },
          {
            title: 'Remember the rule',
            explanation: 'To forbid empty values AND enforce the 3-digit regex, you must include both required and pattern="\\d{3}".',
          },
        ],
        tags: ['pattern', 'required', 'validation', 'wiseflow-trap', 'true-false'],
      },
      {
        id: 'w05-q6',
        moduleId: 'w05',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'Default <button> Behavior Inside a Form',
        prompt:
          'A developer puts a "Clear Preview" button inside a <form action="/save" method="post"> without specifying a type attribute. What happens when the user clicks "Clear Preview", and how do you prevent that?',
        codeSnippet: {
          language: 'html',
          label: 'editor-form.html',
          code: `<form action="/save" method="post">
  <label for="bio">Bio</label>
  <textarea id="bio" name="bio"></textarea>
  <button>Clear Preview</button>
  <button type="submit">Save</button>
</form>`,
        },
        options: [
          {
            id: 'a',
            label: 'Nothing happens because a <button> without type is inert; add type="action" to enable it',
          },
          {
            id: 'b',
            label: 'It clears the <textarea> automatically; add type="reset" to submit instead',
          },
          {
            id: 'c',
            label: 'It submits the POST form to /save because <button> defaults to type="submit"; fix it with type="button"',
          },
          {
            id: 'd',
            label: 'It sends a GET request to the current page; fix it with type="cancel"',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer:
          'Clicking "Clear Preview" submits the POST form to /save because <button> inside a <form> defaults to type="submit". Fix it by writing <button type="button">Clear Preview</button>.',
        hint: 'What is the default type of a <button> element when the type attribute is omitted?',
        steps: [
          {
            title: 'Check the default <button> type',
            explanation: 'According to the HTML standard, a <button> without a type attribute defaults to type="submit".',
          },
          {
            title: 'Specify type="button" for non-submit buttons',
            explanation: 'Always add type="button" on buttons inside a form that perform UI actions (like toggling or clearing) instead of submitting the form.',
            codeBlock: {
              language: 'html',
              code: `<button type="button">Clear Preview</button>`,
            },
          },
        ],
        tags: ['button-type', 'forms', 'predict-output'],
      },
      {
        id: 'w05-q7',
        moduleId: 'w05',
        kind: 'mcq_single',
        difficulty: 'Medium',
        title: 'Real-Time CSS Validation UX',
        prompt:
          'Why is `input:not(:placeholder-shown):invalid` preferred over `input:invalid` when styling required form fields?',
        options: [
          { id: 'a', label: 'input:invalid is not supported in modern browsers without JavaScript' },
          { id: 'b', label: 'input:invalid turns empty required fields red immediately on page load before the user types anything' },
          { id: 'c', label: 'input:not(:placeholder-shown):invalid sends validation errors directly to the server' },
          { id: 'd', label: 'input:invalid only works on <select> elements and not on <input>' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          'input:invalid turns empty required fields red immediately on page load before the user types anything',
        hint: 'Think about what state an empty required input is in the moment the page loads.',
        steps: [
          {
            title: 'Understand :invalid on page load',
            explanation: 'An empty required input already fails the required constraint at page load, so plain input:invalid paints every field red before the user even touches the form.',
          },
          {
            title: 'Use :not(:placeholder-shown)',
            explanation: 'When a placeholder is set, :not(:placeholder-shown) only matches once the user has entered text, giving instant, non-annoying red/green feedback.',
          },
        ],
        tags: ['css-validation', 'pseudo-classes', 'ux'],
      },
      {
        id: 'w05-q8',
        moduleId: 'w05',
        kind: 'conceptual',
        difficulty: 'Hard',
        title: 'Radio Groups vs Checkboxes & Security Limits',
        prompt:
          'Which option correctly answers BOTH questions?\n1) How must name and value be configured for 3 radio buttons (Small, Medium, Large) so only one can be chosen and the server knows which size was picked?\n2) Why must a developer STILL validate form data on the server even after adding HTML5 required, min, max, and pattern attributes?',
        options: [
          {
            id: 'a',
            label: '1) Give each radio a different name and identical value; 2) Server validation is needed only because older browsers lack CSS',
          },
          {
            id: 'b',
            label: '1) Share the same name (e.g. name="size") with distinct value attributes; 2) Client-side HTML5 validation can be bypassed via DevTools or direct HTTP requests',
          },
          {
            id: 'c',
            label: '1) Omit name and use matching id attributes; 2) HTML5 required/pattern is already tamper-proof, so server validation is optional',
          },
          {
            id: 'd',
            label: '1) Share both the same name and same value across all 3 radios; 2) Server validation is needed only to style invalid fields',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          '1) All 3 radio buttons must share the same name (e.g. name="size") so they behave as a mutually exclusive group, while each has a distinct value (value="small", value="medium", value="large") and its own unique id matching its <label for="...">. 2) Client-side HTML5 validation can be trivially bypassed using Browser DevTools or direct HTTP requests, so server-side validation is essential for security and data integrity.',
        hint: 'For radio buttons, think "shared name, distinct value, unique id". For validation, remember who controls the browser.',
        steps: [
          {
            title: 'Configure radio buttons properly',
            explanation: 'Sharing name="size" tells the browser only one radio button in that group can be checked at once. Distinct value attributes determine what value is sent as size=... on submit, while unique id attributes bind each <label for="...">.',
            codeBlock: {
              language: 'html',
              code: `<fieldset>
  <legend>Pizza Size</legend>
  <input id="size-s" type="radio" name="size" value="small" required />
  <label for="size-s">Small</label>
  <input id="size-m" type="radio" name="size" value="medium" />
  <label for="size-m">Medium</label>
  <input id="size-l" type="radio" name="size" value="large" />
  <label for="size-l">Large</label>
</fieldset>`,
            },
          },
          {
            title: 'Explain client-side vs server-side validation',
            explanation: 'HTML5 constraint validation gives instant UX feedback in the browser, but any user can edit/remove attributes in DevTools or send forged POST requests directly. The server must always re-validate every incoming field.',
          },
        ],
        tags: ['radio-buttons', 'security', 'validation', 'conceptual'],
      },
    ],
  },
];
