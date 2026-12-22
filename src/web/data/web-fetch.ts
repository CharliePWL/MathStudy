import { WebModuleData } from '../types';

export const WEB_FETCH_MODULES: WebModuleData[] = [
  {
    id: 'w11',
    number: '11',
    title: '11 · JSON, Fetch API & Client–Server',
    courseUrl: 'https://kasperknop.github.io/WEB1/11-fetching-data/',
    unit: 'APIs, Data & Exam Prep',
    overview:
      'In Session 11, your web pages stop living in isolation and start talking to web servers. You learn how the HTTP request/response cycle works, how to exchange structured data cleanly using JSON (JavaScript Object Notation), and how to use the asynchronous Fetch API—with Promises or async/await—to load data, send POST payloads, catch network failures, check response.ok for HTTP errors like 404/500, and understand browser CORS rules.',
    keyConcepts: [
      'Client–server HTTP request/response cycle: browser sends a request (method, URL, headers, optional body) and server returns a response (status code, headers, optional body).',
      'HTTP methods: GET reads/retrieves a resource (no request body); POST creates/submits new data (with JSON body + Content-Type header); PUT/PATCH update and DELETE removes.',
      'HTTP status codes: 200 OK and 201 Created are successes (200–299 sets response.ok to true); 400 Bad Request and 404 Not Found are client errors; 500 Internal Server Error is a server crash.',
      'JSON syntax is strictly stricter than JS object literals: double-quoted keys AND double-quoted strings, no trailing commas, no comments, and no functions or undefined.',
      'JSON.parse(str) converts a JSON string into a JS value (deserialize); JSON.stringify(val) converts a JS value into a JSON string (serialize) for localStorage or fetch POST bodies.',
      'fetch(url) is asynchronous and returns a Promise<Response>, so the rest of your JavaScript keeps running without freezing the browser tab.',
      'Two-step fetch pattern: (1) await fetch(url) resolves when HTTP headers arrive; (2) await response.json() (or response.text()) reads and parses the body stream.',
      'Critical fetch rule: fetch() ONLY rejects on network/DNS/CORS failures—it does NOT reject on 404 or 500! You must manually check if (!response.ok) throw new Error(...).',
      'CORS (Cross-Origin Resource Sharing) & Same-Origin Policy: browsers block fetch() from reading another origin (different protocol, host, or port) or raw file:// URLs unless served over HTTP with Access-Control-Allow-Origin headers.',
    ],
    learningObjectives: [
      'Explain the HTTP request/response lifecycle and distinguish GET vs POST requests.',
      'Interpret core HTTP status codes (200, 201, 400, 404, 500) and know which range makes response.ok true.',
      'Write valid JSON files and spot illegal JSON syntax (single quotes, unquoted keys, trailing commas, comments).',
      'Use JSON.parse() and JSON.stringify() to serialize and deserialize objects for APIs and localStorage.',
      'Fetch JSON or HTML/text resources using both .then()/.catch() and async/await with try/catch.',
      'Guard every fetch call with if (!response.ok) so HTTP 4xx/5xx responses are caught as errors.',
      'Explain why fetch() fails on local file:// paths and what CORS headers allow cross-origin requests.',
    ],
    examTraps: [
      'Thinking fetch() jumps straight to .catch() / catch on a 404 Not Found or 500 Server Error. False! A server reply with status 404 still resolves the fetch Promise—you MUST check if (!response.ok).',
      'Forgetting the second await: response = await fetch(url) gives you a Response metadata object, NOT your parsed JSON data. You still need await response.json().',
      'Single quotes or trailing commas in JSON: {\'name\': \'Ada\',} is valid JS in some places or looks harmless, but it is INVALID JSON and throws a SyntaxError in JSON.parse().',
      'Passing a raw JS object directly to fetch(..., { method: "POST", body: myObj }). The body must be a string—always wrap it in JSON.stringify(myObj) and set headers: { "Content-Type": "application/json" }.',
      'Assuming code right after fetch(...) runs AFTER the data arrives. Synchronous lines after fetch() run immediately while the network request finishes in the background.',
      'Opening index.html directly via file:///... and wondering why fetch("data.json") fails. Always serve via a local HTTP server (e.g., Live Server).',
    ],
    walkthrough: [
      {
        title: '1. The Client–Server HTTP Cycle, Methods & Status Codes',
        explanation:
          'Every time your JavaScript calls fetch(), the browser (client) sends an HTTP Request to a server and waits for an HTTP Response. A request specifies a method (what action you want), a URL (which resource), headers (metadata such as Content-Type), and an optional body (for POST/PUT/PATCH). The server replies with a 3-digit status code telling you what happened: 2xx means success (response.ok is true), 4xx means the client asked for something wrong or missing, and 5xx means the server itself crashed.',
        codeBlock: {
          language: 'text',
          label: 'HTTP Request vs HTTP Response',
          code: `CLIENT (Browser)  --- HTTP Request --->   SERVER
  Method: GET (read) or POST (create/send data)
  URL:    https://api.example.com/scores
  Headers: { "Content-Type": "application/json" }
  Body:   JSON string (only on POST/PUT/PATCH, not GET)

CLIENT (Browser)  <-- HTTP Response ---   SERVER
  Status: 200 OK | 201 Created | 400 Bad Request | 404 Not Found | 500 Server Error
  ok?:    true when status is 200–299, otherwise false
  Body:   JSON string, HTML fragment, or plain text`,
        },
        keyTakeaway: 'Memorize the Big Five status codes: 200 (OK), 201 (Created), 400 (Bad Request), 404 (Not Found), 500 (Internal Server Error).',
      },
      {
        title: '2. JSON Syntax Rules + JSON.parse() vs JSON.stringify()',
        explanation:
          'JSON (JavaScript Object Notation) is a lightweight text format for storing and sending data. Because it is language-independent, its syntax is stricter than normal JavaScript objects: EVERY property key and EVERY string value MUST use double quotes ("..."), trailing commas are forbidden, and comments, functions, or undefined values are not allowed. Use JSON.parse(text) to turn a JSON string into a live JS object, and JSON.stringify(obj) to turn a JS object back into a JSON string.',
        codeBlock: {
          language: 'json',
          label: 'Valid JSON (tvshow.json)',
          code: `{
  "title": "Breaking Bad",
  "seasons": 5,
  "genres": ["Crime", "Drama"],
  "mainCharacters": [
    { "name": "Walter White", "age": 50 }
  ],
  "isRunning": false,
  "spinoff": null
}`,
        },
        keyTakeaway: 'Allowed JSON value types are strictly: string, number, boolean, null, object, and array—never undefined or functions.',
      },
      {
        title: '3. Promises, async/await & the Two-Step fetch() Pattern',
        explanation:
          'Talking to a server across the internet takes milliseconds to seconds. Instead of freezing the page, fetch(url) returns a Promise immediately. You can consume that Promise either with .then() chains (like in the WEB1 exercises) or with modern async/await syntax inside an async function. Either way, fetching JSON is always a TWO-step async operation: Step 1 waits for the HTTP Response headers, and Step 2 calls response.json() (or response.text() for plain text/HTML) to read and parse the body.',
        codeBlock: {
          language: 'javascript',
          label: 'Modern async/await vs .then() chaining',
          code: `// Style A: Modern async / await (clean & readable)
async function loadWeather() {
  const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=55.86&longitude=9.85&current=temperature_2m");
  const data = await response.json(); // Step 2: parse JSON body
  console.log(data.current.temperature_2m);
}

// Style B: .then() chaining (used in WEB1 Session 11 exercises)
fetch("message.txt")
  .then((response) => response.text()) // Use .text() for plain text or HTML snippets
  .then((text) => {
    document.querySelector("#messageContainer").textContent = text;
  });`,
        },
        keyTakeaway: 'Step 1: await fetch(url) gives a Response object. Step 2: await response.json() gives the actual parsed JS data.',
      },
      {
        title: '4. Bulletproof Error Handling: if (!response.ok) + try/catch',
        explanation:
          'A classic exam and real-world bug is assuming try/catch (or .catch()) automatically handles a 404 Not Found. In reality, fetch() only rejects on network failures (no internet, bad domain, or blocked by CORS). If the server sends back a 404 or 500, the server DID respond, so fetch() resolves normally! Always check if (!response.ok) and throw a new Error("HTTP error " + response.status) so your catch block handles both network failures and HTTP errors uniformly.',
        codeBlock: {
          language: 'javascript',
          label: 'Checking response.ok inside try/catch',
          code: `async function loadDog(errorElement, imgElement) {
  try {
    const response = await fetch("https://dog.ceo/api/breeds/image/random");
    if (!response.ok) {
      throw new Error("HTTP error " + response.status);
    }
    const data = await response.json();
    imgElement.src = data.message;
  } catch (error) {
    // Catches BOTH network errors AND our thrown HTTP 404/500 error!
    errorElement.textContent = "Could not load dog image: " + error.message;
  }
}`,
        },
        keyTakeaway: 'Always guard with if (!response.ok) throw new Error(...) BEFORE calling response.json().',
      },
      {
        title: '5. Sending JSON with POST & Understanding CORS',
        explanation:
          'To send data to a server (such as submitting a comment or form via API), pass a second options object to fetch(url, options) with method: "POST", headers: { "Content-Type": "application/json" }, and body: JSON.stringify(payload). Finally, remember browser security: the Same-Origin Policy restricts scripts from reading responses from another origin (different protocol, domain, or port) unless the server explicitly permits it via CORS headers like Access-Control-Allow-Origin. That is also why local fetch("data.json") calls require a web server (Live Server) instead of opening files via file://.',
        codeBlock: {
          language: 'javascript',
          label: 'Sending a JSON POST request',
          code: `async function postComment(username, text) {
  const comment = {
    username: username,
    text: text,
    date: new Date().toISOString(),
  };

  const response = await fetch("https://example.com/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment),
  });

  if (!response.ok) {
    throw new Error("Submit failed: " + response.status);
  }
  return await response.json();
}`,
        },
        keyTakeaway: 'POST needs three things: method: "POST", Content-Type: "application/json", and body: JSON.stringify(obj).',
      },
    ],
    cheatSheet: [
      {
        id: 'w11-cs01',
        moduleId: 'w11',
        category: 'HTTP Basics',
        item: 'GET vs POST',
        syntax: 'fetch(url) vs fetch(url, { method: "POST", headers, body })',
        description: 'GET retrieves data (default method, no body). POST sends new data to a server inside the request body.',
        example: 'fetch("/api/items", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(item) })',
        highYield: true,
      },
      {
        id: 'w11-cs02',
        moduleId: 'w11',
        category: 'HTTP Status',
        item: '200 / 201 / 400 / 404 / 500',
        syntax: '2xx = OK | 4xx = Client Error | 5xx = Server Error',
        description: '200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Internal Server Error. response.ok is true only for 200–299.',
        highYield: true,
      },
      {
        id: 'w11-cs03',
        moduleId: 'w11',
        category: 'JSON Rules',
        item: 'Strict JSON Syntax',
        syntax: '{ "key": "value", "count": 3, "ok": true, "extra": null }',
        description: 'Keys and strings MUST use double quotes. No single quotes, no trailing commas, no comments, no functions, no undefined.',
        highYield: true,
      },
      {
        id: 'w11-cs04',
        moduleId: 'w11',
        category: 'JSON Methods',
        item: 'JSON.parse()',
        syntax: 'const obj = JSON.parse(jsonString)',
        description: 'Deserializes a valid JSON string into a JavaScript object or array. Throws SyntaxError on invalid JSON.',
        example: 'const user = JSON.parse(\'{"name":"Ada","age":21}\');',
        highYield: true,
      },
      {
        id: 'w11-cs05',
        moduleId: 'w11',
        category: 'JSON Methods',
        item: 'JSON.stringify()',
        syntax: 'const jsonString = JSON.stringify(jsValue)',
        description: 'Serializes a JS object/array into a JSON string for localStorage or fetch POST bodies. Omits undefined and function properties.',
        example: 'localStorage.setItem("state", JSON.stringify(state));',
        highYield: true,
      },
      {
        id: 'w11-cs06',
        moduleId: 'w11',
        category: 'Fetch API',
        item: 'Two-Step async/await Fetch',
        syntax: 'const res = await fetch(url); const data = await res.json();',
        description: 'fetch() resolves to a Response object first; response.json() asynchronously reads and parses the body stream.',
        highYield: true,
      },
      {
        id: 'w11-cs07',
        moduleId: 'w11',
        category: 'Fetch API',
        item: 'response.text() vs response.json()',
        syntax: 'await response.text() | await response.json()',
        description: 'Use response.text() for plain text or reusable HTML partials (nav.html); use response.json() for JSON API payloads.',
      },
      {
        id: 'w11-cs08',
        moduleId: 'w11',
        category: 'Error Handling',
        item: 'if (!response.ok)',
        syntax: 'if (!response.ok) throw new Error("HTTP " + response.status);',
        description: 'Mandatory! fetch() does NOT reject on HTTP 404 or 500—you must check response.ok and throw manually.',
        highYield: true,
      },
      {
        id: 'w11-cs09',
        moduleId: 'w11',
        category: 'Error Handling',
        item: 'try / catch vs .catch()',
        syntax: 'try { ... } catch (err) { ... }',
        description: 'Catches network failures (offline, bad DNS, CORS) and any Error thrown by your !response.ok guard or JSON.parse.',
        highYield: true,
      },
      {
        id: 'w11-cs10',
        moduleId: 'w11',
        category: 'Security',
        item: 'CORS & Local Servers',
        syntax: 'Access-Control-Allow-Origin: *',
        description: 'Same-Origin Policy blocks cross-origin reads unless the server sends CORS headers. Local fetch() needs HTTP (Live Server), not file://.',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w11-q01',
        moduleId: 'w11',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Spot the Valid JSON Document',
        prompt:
          'Which of the following four snippets is 100% valid JSON that will succeed when passed to JSON.parse()?',
        options: [
          {
            id: 'a',
            label: '{ name: "WEB1", "credits": 5, "active": true }',
          },
          {
            id: 'b',
            label: '{"title": "WEB1", "credits": 5, "topics": ["HTML", "CSS", "JS"], "active": true}',
          },
          {
            id: 'c',
            label: '{"title": \'WEB1\', "credits": 5, "active": true}',
          },
          {
            id: 'd',
            label: '{"title": "WEB1", "credits": 5, "active": true,}',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'Option B: {"title": "WEB1", "credits": 5, "topics": ["HTML", "CSS", "JS"], "active": true}',
        hint: 'Check every single key, every string quote character, and look closely at the end of each object for trailing commas.',
        steps: [
          {
            title: 'Check Option A for unquoted keys',
            explanation:
              'Option A writes `name: "WEB1"` without double quotes around `name`. In JavaScript object literals that is fine, but in JSON every key MUST be wrapped in double quotes.',
          },
          {
            title: 'Check Option C for single quotes',
            explanation:
              'Option C uses single quotes `\'WEB1\'` for the string value. JSON strictly requires double quotes `"..."` for both keys and string values.',
          },
          {
            title: 'Check Option D for trailing commas',
            explanation:
              'Option D has a trailing comma after `"active": true,`. Trailing commas are illegal in JSON and trigger a SyntaxError.',
          },
          {
            title: 'Confirm Option B',
            explanation:
              'Option B uses double quotes for every key and string, valid number/array/boolean values, and no trailing commas—so JSON.parse() parses it cleanly.',
          },
        ],
        tags: ['json', 'syntax'],
      },
      {
        id: 'w11-q02',
        moduleId: 'w11',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'JSON.parse & JSON.stringify Round-Trip',
        prompt: 'What exact line is printed to the console when this JavaScript code runs?',
        codeSnippet: {
          language: 'javascript',
          label: 'roundtrip.js',
          code: `const raw = '{"user":"Mia","points":40,"active":true}';
const obj = JSON.parse(raw);
obj.points += 15;
const out = JSON.stringify({ user: obj.user, points: obj.points });
console.log(typeof raw, obj.points, out);`,
        },
        options: [
          { id: 'a', label: 'object 55 {"user":"Mia","points":55}' },
          { id: 'b', label: 'string 4015 {"user":"Mia","points":4015}' },
          { id: 'c', label: 'string 55 {"user":"Mia","points":55}' },
          { id: 'd', label: 'string 55 {"user":"Mia","points":55,"active":true}' },
        ],
        correctOptionIds: ['c'],
        expectedAnswer: 'Option C: string 55 {"user":"Mia","points":55}',
        hint: 'raw starts as text (not an object yet). After JSON.parse(raw), obj.points is a real number you can add 15 to, and JSON.stringify produces compact JSON with no extra spaces.',
        steps: [
          {
            title: 'Check the type of raw',
            explanation:
              '`raw` is a JSON string, so `typeof raw` evaluates to `"string"`.',
          },
          {
            title: 'Parse and mutate obj.points',
            explanation:
              '`JSON.parse(raw)` turns the text into `{ user: "Mia", points: 40, active: true }`. Adding `15` sets `obj.points` to the number `55`.',
          },
          {
            title: 'Serialize with JSON.stringify',
            explanation:
              '`JSON.stringify({ user: "Mia", points: 55 })` outputs the compact JSON string `{"user":"Mia","points":55}` (no spaces after colons or commas).',
          },
          {
            title: 'Combine the console.log arguments',
            explanation: 'Console output: `string 55 {"user":"Mia","points":55}`.',
          },
        ],
        tags: ['json', 'parse', 'stringify', 'predict-output'],
      },
      {
        id: 'w11-q03',
        moduleId: 'w11',
        kind: 'spot_bug',
        difficulty: 'Medium',
        title: 'Why Did Catch Miss the 404 Error?',
        prompt:
          'This function fetches a nonexistent endpoint that returns HTTP 404 Not Found with an HTML error page. The developer expects catch (err) to handle it as an HTTP failure, yet instead response.json() throws a SyntaxError about "<". What is the bug, and how do you fix it?',
        codeSnippet: {
          language: 'javascript',
          label: 'broken-fetch.js',
          code: `async function loadProfile() {
  try {
    const response = await fetch("https://example.com/api/missing-user");
    const data = await response.json();
    console.log(data.name);
  } catch (err) {
    console.error("Request failed:", err.message);
  }
}`,
        },
        options: [
          {
            id: 'a',
            label: 'fetch() does not reject on HTTP 404/500 responses; add if (!response.ok) { throw new Error("HTTP error " + response.status); } before await response.json().',
          },
          {
            id: 'b',
            label: 'await fetch(...) must be replaced with fetch(...).then(...).catch(...), because try/catch only catches synchronous errors.',
          },
          {
            id: 'c',
            label: 'response.json() requires headers: { "Accept": "application/json" } in fetch(), otherwise the server always returns HTML.',
          },
          {
            id: 'd',
            label: 'const response should be declared with let and parsed manually using JSON.parse(response) instead of response.json().',
          },
        ],
        correctOptionIds: ['a'],
        expectedAnswer:
          'Option A: fetch() does not reject on HTTP 404/500 responses. Missing `if (!response.ok) { throw new Error("HTTP error " + response.status); }` before `await response.json()`.',
        hint: 'When a server replies with 404, did the network connection fail, or did the server successfully send back a 404 response?',
        steps: [
          {
            title: 'Understand how fetch() treats HTTP errors',
            explanation:
              '`fetch()` only rejects its Promise on network/DNS/CORS failures. Because the server replied with a 404 response, `await fetch(...)` resolves normally.',
          },
          {
            title: 'See why response.json() crashed instead',
            explanation:
              'Without checking `response.ok`, the code blindly runs `await response.json()` on the 404 HTML error page, causing a confusing JSON SyntaxError instead of an HTTP status error.',
          },
          {
            title: 'Apply the fix',
            explanation:
              'Add `if (!response.ok) { throw new Error("HTTP error " + response.status); }` immediately after `await fetch(...)` and before `await response.json()`.',
            codeBlock: {
              language: 'javascript',
              code: `const response = await fetch("https://example.com/api/missing-user");
if (!response.ok) {
  throw new Error("HTTP error " + response.status);
}
const data = await response.json();`,
            },
          },
        ],
        tags: ['fetch', 'response-ok', 'error-handling', 'spot-bug'],
      },
      {
        id: 'w11-q04',
        moduleId: 'w11',
        kind: 'predict_output',
        difficulty: 'Hard',
        title: 'Promise & Synchronous Execution Order',
        prompt:
          'In what exact order are the 3 lines logged to the console when this snippet executes?',
        codeSnippet: {
          language: 'javascript',
          label: 'async-order.js',
          code: `console.log("1: Start");

Promise.resolve("3: Data ready").then((msg) => {
  console.log(msg);
});

console.log("2: Still running");`,
        },
        options: [
          { id: 'a', label: '1: Start -> 3: Data ready -> 2: Still running' },
          { id: 'b', label: '1: Start -> 2: Still running -> 3: Data ready' },
          { id: 'c', label: '3: Data ready -> 1: Start -> 2: Still running' },
          { id: 'd', label: '1: Start -> 2: Still running (the .then() callback never runs without await)' },
        ],
        correctOptionIds: ['b'],
        expectedAnswer: 'Option B: 1: Start -> 2: Still running -> 3: Data ready',
        hint: 'A .then() callback never interrupts currently executing synchronous code—even if the Promise is already resolved, it waits in the microtask queue until the synchronous script finishes.',
        steps: [
          {
            title: 'Run line 1 synchronously',
            explanation: '`console.log("1: Start")` executes immediately and prints `1: Start`.',
          },
          {
            title: 'Schedule the .then() callback',
            explanation:
              'Even though `Promise.resolve(...)` is already fulfilled, `.then(...)` queues its callback asynchronously (as a microtask) to run AFTER the current synchronous code finishes.',
          },
          {
            title: 'Finish synchronous code, then run .then()',
            explanation:
              '`console.log("2: Still running")` prints second, and only after the synchronous script finishes does the `.then()` callback print `3: Data ready`.',
          },
        ],
        tags: ['promises', 'async', 'predict-output'],
      },
      {
        id: 'w11-q05',
        moduleId: 'w11',
        kind: 'fill_blanks',
        difficulty: 'Core',
        title: 'Serialize Body in a Fetch POST Request',
        prompt:
          'Drag the correct method into the blank below so the `comment` JavaScript object is properly sent as JSON text in the fetch POST request:',
        codeSnippet: {
          language: 'javascript',
          label: 'post-comment.js',
          code: `const comment = { username: "Max", text: "WEB1 is awesome!" };

fetch("https://example.com/comments", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: ____________(comment)
});`,
        },
        fillBlanksSpec: {
          segments: [
            { text: 'body: ' },
            { blankIndex: 0 },
            { text: '(comment)' },
          ],
          bank: ['JSON.parse', 'JSON.stringify', 'String', 'toString'],
          expected: ['JSON.stringify'],
        },
        expectedAnswer: 'JSON.stringify',
        hint: 'You are converting a JavaScript object into a JSON string (serialization), which is the opposite of JSON.parse().',
        steps: [
          {
            title: 'Check what type fetch body expects',
            explanation:
              'HTTP request bodies for JSON APIs must be transmitted as text strings, not live JavaScript objects (passing `comment` directly coerces to `"[object Object]"`).',
          },
          {
            title: 'Choose the right JSON method',
            explanation:
              '`JSON.stringify(comment)` serializes the JS object into `\'{"username":"Max","text":"WEB1 is awesome!"}\'`, matching the `"Content-Type": "application/json"` header.',
          },
        ],
        tags: ['fetch', 'post', 'json-stringify', 'fill-blanks'],
      },
      {
        id: 'w11-q06',
        moduleId: 'w11',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'HTTP Methods & Status Codes Check',
        prompt:
          'Select ALL statements below that are TRUE about HTTP methods and status codes.',
        options: [
          {
            id: 'a',
            label: 'GET requests are used to retrieve resources and do not carry a JSON request body.',
          },
          {
            id: 'b',
            label: 'HTTP status code 404 means the server crashed with an Internal Server Error.',
          },
          {
            id: 'c',
            label: 'Both 200 (OK) and 201 (Created) fall in the 200–299 range, so response.ok is true for both.',
          },
          {
            id: 'd',
            label: 'Status 400 indicates a client-side Bad Request, whereas status 500 indicates a server-side failure.',
          },
        ],
        correctOptionIds: ['a', 'c', 'd'],
        expectedAnswer: 'A, C, and D',
        hint: 'Evaluate each option one by one: remember 4xx = client error (400 Bad Request, 404 Not Found) and 5xx = server error (500 Internal Server Error).',
        steps: [
          {
            title: 'Evaluate A (GET requests)',
            explanation: 'True. `GET` is the default read method in `fetch(url)` and retrieves data without a request body.',
          },
          {
            title: 'Evaluate B (404 meaning)',
            explanation: 'False. `404` means **Not Found** (client error). Internal Server Error is `500`.',
          },
          {
            title: 'Evaluate C (response.ok range)',
            explanation: 'True. Any status from `200` through `299` (including `200` and `201`) makes `response.ok === true`.',
          },
          {
            title: 'Evaluate D (400 vs 500)',
            explanation: 'True. `400` means the client sent malformed/invalid data; `500` means an unexpected error occurred on the server.',
          },
        ],
        tags: ['http', 'status-codes', 'methods', 'mcq-multi'],
      },
      {
        id: 'w11-q07',
        moduleId: 'w11',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Does fetch() Reject on HTTP 404 or 500?',
        prompt:
          'True or False: In JavaScript, calling fetch(url) automatically rejects its Promise and jumps into the catch block whenever the server responds with an HTTP 404 or 500 status code.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False',
        hint: 'Think carefully about the difference between a failed network connection and a server successfully replying with an error status code.',
        steps: [
          {
            title: 'Spot the core rule of fetch()',
            explanation:
              'A 404 or 500 response means the server WAS reached and sent back an HTTP response. Therefore `fetch()` resolves its Promise with a Response object where `response.ok` is `false`.',
          },
          {
            title: 'Conclude True/False',
            explanation:
              '**False.** `fetch()` only rejects automatically on network/DNS/CORS failures. You must manually check `if (!response.ok) throw new Error(...)`.',
          },
        ],
        tags: ['fetch', 'true-false', 'error-handling'],
      },
      {
        id: 'w11-q08',
        moduleId: 'w11',
        kind: 'conceptual',
        difficulty: 'Medium',
        title: 'CORS & Why Local file:// Fetches Fail',
        prompt:
          'A student double-clicks index.html in Windows Explorer so the browser opens `file:///C:/project/index.html`, and their `fetch("tvshow.json")` call fails in the console with a CORS error. Which explanation accurately describes why this happens and how web servers handle it?',
        options: [
          {
            id: 'a',
            label: 'fetch() only supports full https:// URLs; relative paths like "tvshow.json" are invalid even when hosted on a web server.',
          },
          {
            id: 'b',
            label: 'Windows blocks browsers from reading .json files locally unless the file is renamed to .txt.',
          },
          {
            id: 'c',
            label: 'Browsers treat file:// pages as an opaque origin under the Same-Origin Policy to protect local files; serving via an HTTP server (like Live Server) puts both files on the same origin, while external APIs on other origins must send CORS headers like Access-Control-Allow-Origin.',
          },
          {
            id: 'd',
            label: 'CORS is a client-side fetch option ({ mode: "allow-all" }) that forces any external server to share its response.',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer:
          'Option C: Browsers enforce the Same-Origin Policy and block fetch() from reading local file:// paths. Running via an HTTP server (like Live Server) puts HTML and tvshow.json on the same HTTP origin; for external APIs on different origins, the server must send CORS headers (e.g. Access-Control-Allow-Origin).',
        hint: 'Think about the browser Same-Origin Policy (protocol + domain + port) and what file:// lacks compared to http://localhost:5500.',
        steps: [
          {
            title: 'Why file:// is blocked',
            explanation:
              'For security, browsers treat `file://` pages as having an opaque/null origin so malicious downloaded HTML files cannot silently use `fetch()` to read arbitrary files from your hard drive.',
          },
          {
            title: 'How Live Server fixes local files',
            explanation:
              'Serving your project via a local server (like VS Code Live Server at `http://127.0.0.1:5500`) gives both `index.html` and `tvshow.json` the exact same origin (same protocol, host, and port), so `fetch("tvshow.json")` succeeds.',
          },
          {
            title: 'How CORS handles external APIs',
            explanation:
              'CORS (Cross-Origin Resource Sharing) is a server-side permission system. When your site calls an API on another domain (like `api.open-meteo.com`), the API server includes HTTP headers like `Access-Control-Allow-Origin: *` telling the browser it is safe to share the response with your JavaScript.',
          },
        ],
        tags: ['cors', 'same-origin', 'live-server', 'conceptual'],
      },
    ],
  },
  {
    id: 'w12',
    number: '12',
    title: '12 · Exam Strategy & Mixed WISEflow Prep',
    courseUrl: 'https://kasperknop.github.io/WEB1/12-wrap-up/',
    unit: 'APIs, Data & Exam Prep',
    overview:
      'Session 12 wraps up the entire WEB1 course and prepares you for the real 1-hour digital written exam in WISEflow (flowLOCK). Because NO tools, NO internet, NO notes, and NO browser DevTools are allowed during the exam, success depends on sharp mental code tracing across HTML, CSS, JavaScript, JSON, and Fetch—plus smart pacing and awareness of WISEflow question formats.',
    keyConcepts: [
      'WISEflow Exam Format: 1-hour (60-minute) digital written exam inside flowLOCK with ZERO tools or aids allowed (closed-book, no DevTools, no IDE, no notes, no internet).',
      'Exam Size & Pacing: 12 main questions containing 40 total sub-questions/items—giving an average of 5 minutes per main question (1.5 minutes per sub-question).',
      'Traditional MCQ (Single-Select): Read every option first; eliminate syntax mistakes (like font-name: instead of font-family:, or <link> inside <body>).',
      'Multi-Select MCQ: Treat every checkbox independently as its own mini True/False question—never stop reading after finding one correct option.',
      'Fill-in-the-Blanks: Watch exact spelling, camelCase/lowercase, quotes, and whether a blank asks for code syntax (defer, const, JSON.parse) vs printed output.',
      'True/False Qualifiers: Hunt for extreme words like "never", "always", "only", "must", or "every"—one single counterexample makes the whole statement False.',
      'Classify / Match: Lock in 100% certain pairs first (HTTP 200/404/500, CSS box properties, semantic tags) to shrink the pool by elimination.',
      'Cross-Topic Integration: Real exam questions connect HTML attributes (<label for>, id, alt), CSS (box-sizing, specificity, Flexbox axes), JS (===, const vs let, preventDefault, localStorage + JSON), and Fetch (!response.ok).',
    ],
    learningObjectives: [
      'Pace a 60-minute, 12-main / 40-subquestion WISEflow flowLOCK exam without running out of time.',
      'Apply targeted test-taking tactics to Traditional MCQ, Multi-Select MCQ, Fill-in-the-Blanks, True/False, and Classify/Match items.',
      'Trace HTML, CSS Box Model/Specificity, JavaScript loops/scope, JSON, and async Fetch code accurately by hand with no DevTools.',
      'Spot classic exam traps across all 11 technical sessions in mixed multi-technology snippets.',
    ],
    examTraps: [
      'Falling for absolute qualifiers ("never", "always", "only") in True/False—e.g. "const variables can NEVER be modified" is False because const arrays/objects can still be mutated!',
      'Spending 10 minutes stuck on one tricky trace early in the exam and rushing the final 15 easy sub-questions. Flag and skip hard traces on Pass 1, then return on Pass 2.',
      'Confusing CSS property names under pressure: font-family (valid) vs font-name (invalid); background-color vs font-color (invalid—text color is just color:).',
      'Missing HTML placement & attribute traps: <link rel="stylesheet"> belongs in <head> (not <body>); <script src="..." defer> keeps HTML parsing non-blocking; <label for="x"> must match id="x" (not name="x"), while form submission uses name="...".',
      'Forgetting that localStorage only stores strings (needs JSON.stringify / JSON.parse) AND fetch() only rejects on network errors (needs if (!response.ok)).',
    ],
    walkthrough: [
      {
        title: '1. The WISEflow flowLOCK Rules & 60-Minute Pacing Plan',
        explanation:
          'You have 60 minutes inside flowLOCK with NO aids (no notes, no browser console, no VS Code). With 12 main questions and 40 total sub-questions, aim for 1.5 minutes per sub-question. Run a 2-pass strategy: spend the first ~35–40 minutes answering everything you recognize cleanly (marking slow JS/CSS traces for review), then spend ~15 minutes solving flagged traces on scratch paper, and reserve the final 5 minutes to check for unanswered blanks and qualifier traps.',
        codeBlock: {
          language: 'text',
          label: '60-Minute WISEflow Pacing Blueprint',
          code: `Exam Specs:  60 min | flowLOCK | NO tools/notes/DevTools | 12 main / 40 total Qs
Pace Target: ~1.5 min per sub-question (~5 min per main question)

Pass 1 (Min 0–40):  Answer all confident Recall, MCQ, T/F, and Match items fast.
Pass 2 (Min 40–55): Hand-trace flagged JS loops, CSS box-sizing, and Fetch snippets.
Pass 3 (Min 55–60): Ensure 40/40 answered; re-check "always/never" T/F & blank casing.`,
        },
        keyTakeaway: 'Never leave a blank behind, and never let one hard trace steal time from 10 easy points later in the exam.',
      },
      {
        title: '2. Strategy Playbook for All 5 WISEflow Question Types',
        explanation:
          'Each WISEflow widget rewards a different mental habit. Using the right strategy for each format prevents silly point losses when coding without DevTools.',
        codeBlock: {
          language: 'text',
          label: '5-Format Tactics Cheat Card',
          code: `1. Traditional MCQ   -> Read ALL 4 options; cross out invalid syntax first.
2. Multi-Select MCQ  -> Grade EVERY checkbox independently as True/False.
3. Fill-in-the-Blanks-> Check exact spelling, camelCase, quotes, & output vs code.
4. True / False      -> Circle qualifiers ("always", "never", "only") & hunt 1 counterexample.
5. Classify / Match  -> Pair the easiest anchors first (e.g. 404, <nav>, padding) to shrink options.`,
        },
        keyTakeaway: 'Multi-select checkboxes are just independent True/False questions; True/False statements with "never" or "always" fail if even ONE exception exists.',
      },
      {
        title: '3. Cross-Topic Mental Trace: HTML + CSS + JS Together',
        explanation:
          'Mixed exam questions often test how HTML, CSS, and JavaScript connect. Practice tracing a small component end-to-end without a browser: (1) check HTML tags & attributes (<head> vs <body>, id vs class, for vs name), (2) compute CSS Box Model width and Specificity (#id beats .class beats element), and (3) trace JS variables line by line on paper using a small state table.',
        codeBlock: {
          language: 'text',
          label: 'Hand-Trace Checklist (No DevTools Needed)',
          code: `HTML: <link> in <head>? <img alt="...">? <label for="id"> matches id? Form inputs have name?
CSS:  Specificity (Inline > #id > .class/:pseudo/[attr] > element); border-box keeps width fixed!
JS:   const (no reassign) vs let | === checks type+value | e.preventDefault() stops form reload
Data: JSON needs "double quotes" | localStorage stores strings | fetch checks !response.ok`,
        },
        keyTakeaway: 'Keep a tiny variable table on scratch paper when tracing loops—never try to hold 4 changing variables in your head.',
      },
    ],
    cheatSheet: [
      {
        id: 'w12-cs01',
        moduleId: 'w12',
        category: 'WISEflow Rules',
        item: 'Exam Environment & Size',
        syntax: '60 min | flowLOCK | 0 aids | 12 main / 40 total Qs',
        description: 'Closed-book digital exam in flowLOCK with no internet, no notes, and no DevTools. Target ~1.5 min per sub-question.',
        highYield: true,
      },
      {
        id: 'w12-cs02',
        moduleId: 'w12',
        category: 'Question Tactics',
        item: 'True/False Qualifier Rule',
        syntax: '"never" / "always" / "only" / "must"',
        description: 'Sweeping absolute words are prime False traps. If you can invent even one valid counterexample, mark False.',
        highYield: true,
      },
      {
        id: 'w12-cs03',
        moduleId: 'w12',
        category: 'Question Tactics',
        item: 'Multi-Select & Classify',
        syntax: 'Independent T/F per box | Anchor Match first',
        description: 'Test every multi-select option on its own; in Classify/Match, lock in the obvious pairs first to narrow remaining choices.',
        highYield: true,
      },
      {
        id: 'w12-cs04',
        moduleId: 'w12',
        category: 'Question Tactics',
        item: 'Fill-in-the-Blanks Precision',
        syntax: 'Exact casing + exact output',
        description: 'Check camelCase (querySelector, textContent, JSON.parse, preventDefault) and write exact output without extra punctuation.',
      },
      {
        id: 'w12-cs05',
        moduleId: 'w12',
        category: 'HTML Checklist',
        item: 'Head, Semantics & Forms',
        syntax: '<link> in <head> | <label for="id"> | name="..."',
        description: 'HTML = Hyper Text Markup Language. <link> goes in <head>; <img alt> for accessibility; for+id pairs label; name keys submitted form data.',
        highYield: true,
      },
      {
        id: 'w12-cs06',
        moduleId: 'w12',
        category: 'CSS Checklist',
        item: 'Valid Properties, Specificity & Box Model',
        syntax: 'font-family | #id > .class > tag | box-sizing: border-box',
        description: 'Use font-family (not font-name) and color (not font-color). With border-box, width includes content + padding + border.',
        highYield: true,
      },
      {
        id: 'w12-cs07',
        moduleId: 'w12',
        category: 'CSS Layout',
        item: 'Flexbox Axes',
        syntax: 'justify-content (main) | align-items (cross)',
        description: 'In default flex-direction: row, justify-content aligns horizontally and align-items aligns vertically; column swaps the axes.',
      },
      {
        id: 'w12-cs08',
        moduleId: 'w12',
        category: 'JS & DOM Checklist',
        item: '===, const, Events & Storage',
        syntax: '=== | e.preventDefault() | localStorage + JSON',
        description: '=== avoids type coercion; const allows mutating objects/arrays (not reassigning); e.preventDefault() stops form reload; localStorage stores strings only.',
        highYield: true,
      },
      {
        id: 'w12-cs09',
        moduleId: 'w12',
        category: 'JSON & Fetch Checklist',
        item: 'Strict JSON + !response.ok',
        syntax: 'Double quotes | if (!res.ok) throw ... | await res.json()',
        description: 'JSON forbids single quotes/trailing commas/comments. fetch() does not reject on 404/500—always check response.ok before response.json().',
        highYield: true,
      },
    ],
    questions: [
      {
        id: 'w12-q01',
        moduleId: 'w12',
        kind: 'mcq_single',
        difficulty: 'Core',
        title: 'Mixed HTML & CSS Validity (WISEflow Classic)',
        prompt:
          'Which of the following statements about HTML and CSS is 100% valid and follows web standards?',
        options: [
          {
            id: 'a',
            label: 'HTML stands for Hyperlinks and Text Markup Language, and CSS is linked inside <body> using <link rel="stylesheet" href="style.css">.',
          },
          {
            id: 'b',
            label: 'In CSS, the property `font-name: Arial;` sets the typeface of text inside an element.',
          },
          {
            id: 'c',
            label: 'HTML stands for Hyper Text Markup Language, `<link rel="stylesheet" href="style.css">` belongs inside `<head>`, and CSS uses `font-family` and `color`.',
          },
          {
            id: 'd',
            label: 'Every `<input>` label uses `name="..."` to link to the input’s `class="..."` when a user clicks the label.',
          },
        ],
        correctOptionIds: ['c'],
        expectedAnswer:
          'Option C: HTML stands for Hyper Text Markup Language, <link> belongs in <head>, and CSS uses font-family and color.',
        hint: 'Eliminate options with fake CSS properties (font-name), wrong HTML acronym words, or <link> in <body>.',
        steps: [
          {
            title: 'Eliminate Option A',
            explanation:
              'HTML stands for **Hyper Text Markup Language** (not "Hyperlinks and Text"), and `<link rel="stylesheet">` belongs in `<head>`, not `<body>`.',
          },
          {
            title: 'Eliminate Option B',
            explanation:
              '`font-name` is not a valid CSS property—the real CSS property is `font-family`.',
          },
          {
            title: 'Eliminate Option D',
            explanation:
              'Clicking a `<label>` focuses its input via `for="someId"` matching the input’s `id="someId"` (not `name` matching `class`).',
          },
          {
            title: 'Confirm Option C',
            explanation: 'Option C has every HTML and CSS rule completely right.',
          },
        ],
        tags: ['html', 'css', 'exam-classic', 'mcq-single'],
      },
      {
        id: 'w12-q02',
        moduleId: 'w12',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'CSS Box Model + Specificity Trace',
        prompt:
          'Given the HTML and CSS below, what is (1) the final rendered total width (border-box width in px) of the `<div>`, and (2) its final text color?',
        codeSnippet: {
          language: 'css',
          label: 'HTML + CSS',
          code: `/* HTML: <div id="featured" class="card">Hello</div> */

div {
  color: green;
}
.card {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  box-sizing: border-box;
  color: navy;
}
#featured {
  color: crimson;
}`,
        },
        options: [
          { id: 'a', label: 'Width: 250px, Color: crimson' },
          { id: 'b', label: 'Width: 200px, Color: navy' },
          { id: 'c', label: 'Width: 250px, Color: navy' },
          { id: 'd', label: 'Width: 200px, Color: crimson' },
        ],
        correctOptionIds: ['d'],
        expectedAnswer: 'Option D: Width: 200px, Color: crimson',
        hint: 'Check what `box-sizing: border-box` does to `width: 200px`, and compare selector specificity: `div` (0-0-1) vs `.card` (0-1-0) vs `#featured` (1-0-0).',
        steps: [
          {
            title: 'Calculate rendered width with box-sizing: border-box',
            explanation:
              'With `box-sizing: border-box`, the declared `width: 200px` ALREADY includes content + padding + border (so content shrinks to `200 - 40 - 10 = 150px`), keeping total rendered width at **200px**! (Without `border-box`, it would have been `200 + 40 + 10 = 250px`.)',
          },
          {
            title: 'Resolve the winning CSS color via specificity',
            explanation:
              'Specificity weights: `div` = `(0,0,1)`, `.card` = `(0,1,0)`, `#featured` = `(1,0,0)`. An ID selector always beats class and element selectors, so the text color is **crimson**.',
          },
        ],
        tags: ['css', 'box-model', 'specificity', 'predict-output'],
      },
      {
        id: 'w12-q03',
        moduleId: 'w12',
        kind: 'predict_output',
        difficulty: 'Medium',
        title: 'JSON.parse + Loop Counter Trace (WISEflow Style)',
        prompt:
          'Trace this JavaScript snippet by hand without DevTools. What exact output is printed to the console?',
        codeSnippet: {
          language: 'javascript',
          label: 'scores-trace.js',
          code: `const json = '[{"name":"Ada","score":12},{"name":"Bo","score":8},{"name":"Cai","score":15},{"name":"Dan","score":5}]';
const students = JSON.parse(json);
let passed = 0;
const names = [];

for (const s of students) {
  if (s.score >= 10) {
    passed++;
    names.push(s.name);
  }
}

console.log(passed, names.join("-"));`,
        },
        options: [
          { id: 'a', label: '2 Ada-Cai' },
          { id: 'b', label: '2 Ada,Cai' },
          { id: 'c', label: '3 Ada-Bo-Cai' },
          { id: 'd', label: '4 Ada-Bo-Cai-Dan' },
        ],
        correctOptionIds: ['a'],
        expectedAnswer: 'Option A: 2 Ada-Cai',
        hint: 'Make a 4-row trace table for Ada (12), Bo (8), Cai (15), Dan (5) and check which scores are >= 10.',
        steps: [
          {
            title: 'Parse the JSON array',
            explanation:
              '`JSON.parse(json)` produces an array of 4 student objects: Ada (12), Bo (8), Cai (15), Dan (5).',
          },
          {
            title: 'Trace each iteration of for...of',
            explanation:
              '- Ada: `12 >= 10` is true -> `passed = 1`, `names = ["Ada"]`\n- Bo: `8 >= 10` is false -> skipped\n- Cai: `15 >= 10` is true -> `passed = 2`, `names = ["Ada", "Cai"]`\n- Dan: `5 >= 10` is false -> skipped',
          },
          {
            title: 'Evaluate console.log(passed, names.join("-"))',
            explanation:
              '`passed` is `2` and `names.join("-")` is `"Ada-Cai"`, so the console prints: `2 Ada-Cai`.',
          },
        ],
        tags: ['javascript', 'json', 'loops', 'predict-output'],
      },
      {
        id: 'w12-q04',
        moduleId: 'w12',
        kind: 'mcq_multi',
        difficulty: 'Hard',
        title: 'Form Submit + Fetch POST Double Bug Hunt',
        prompt:
          'When the user submits `<form id="commentForm">`, the browser flashes/reloads the page and the server never receives valid JSON. Select BOTH fixes required in this event handler.',
        codeSnippet: {
          language: 'javascript',
          label: 'submit-comment.js',
          code: `const form = document.querySelector("#commentForm");

form.addEventListener("submit", (event) => {
  const payload = { text: "Hello" };

  fetch("https://example.com/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload
  });
});`,
        },
        options: [
          {
            id: 'a',
            label: 'Add event.preventDefault(); at the top of the submit handler so the browser does not reload the page and abort the fetch().',
          },
          {
            id: 'b',
            label: 'Change the event name from "submit" to "click" on form.addEventListener(...) so the form ignores browser submission.',
          },
          {
            id: 'c',
            label: 'Replace body: payload with body: JSON.stringify(payload) so the request sends a JSON string instead of "[object Object]".',
          },
          {
            id: 'd',
            label: 'Replace body: payload with body: JSON.parse(payload) and remove the "Content-Type" header.',
          },
        ],
        correctOptionIds: ['a', 'c'],
        expectedAnswer:
          'Options A and C: Add `event.preventDefault()` at the top of the submit handler (stops page reload) and serialize the body with `body: JSON.stringify(payload)`.',
        hint: 'Check what a browser does by default when a <form> is submitted, AND check what data type `fetch` needs in `body`.',
        steps: [
          {
            title: 'Spot Bug 1: Missing event.preventDefault()',
            explanation:
              'By default, submitting an HTML `<form>` reloads or navigates the page immediately, cancelling the in-flight `fetch()` request. Calling `event.preventDefault();` stops that default reload.',
          },
          {
            title: 'Spot Bug 2: Unstringified body object',
            explanation:
              'Passing `body: payload` turns the object into the useless string `"[object Object]"`. You must serialize it with `body: JSON.stringify(payload)`.',
          },
          {
            title: 'Review the corrected code',
            explanation: 'With both fixes in place, the form stays on the page and sends valid JSON.',
            codeBlock: {
              language: 'javascript',
              code: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  const payload = { text: "Hello" };

  fetch("https://example.com/comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
});`,
            },
          },
        ],
        tags: ['forms', 'events', 'fetch', 'json', 'spot-bug'],
      },
      {
        id: 'w12-q05',
        moduleId: 'w12',
        kind: 'mcq_multi',
        difficulty: 'Medium',
        title: 'Cross-Topic HTML, Flexbox & Accessibility Audit',
        prompt:
          'Select ALL statements that are TRUE across semantic HTML, CSS Flexbox, and Web Accessibility.',
        options: [
          {
            id: 'a',
            label: 'Using `<nav>` for main navigation and pairing `<label for="email">` with `<input id="email">` improves both semantics and screen-reader accessibility.',
          },
          {
            id: 'b',
            label: 'With default `flex-direction: row`, `justify-content` aligns items horizontally (main axis) and `align-items` aligns them vertically (cross axis).',
          },
          {
            id: 'c',
            label: 'CSS `<link rel="stylesheet" href="styles.css">` should be placed at the bottom of `<body>` because browsers reject `<link>` inside `<head>`.',
          },
          {
            id: 'd',
            label: 'Descriptive `alt` text on `<img>` and `aria-label` on icon-only buttons help assistive technologies announce content clearly.',
          },
        ],
        correctOptionIds: ['a', 'b', 'd'],
        expectedAnswer: 'A, B, and D',
        hint: 'Grade each option independently: check where <link> belongs and which axes Flexbox controls in row mode.',
        steps: [
          {
            title: 'Check Option A',
            explanation: 'True. Semantic landmarks (`<nav>`, `<main>`) and explicit `for`/`id` labels are core accessibility practices.',
          },
          {
            title: 'Check Option B',
            explanation: 'True. In `flex-direction: row`, the main axis is horizontal (`justify-content`) and the cross axis is vertical (`align-items`).',
          },
          {
            title: 'Check Option C',
            explanation: 'False. Stylesheet `<link>` tags belong inside `<head>`, not `<body>`.',
          },
          {
            title: 'Check Option D',
            explanation: 'True. `alt` describes images and `aria-label` gives an accessible name when no visible text exists.',
          },
        ],
        tags: ['html', 'flexbox', 'accessibility', 'mcq-multi'],
      },
      {
        id: 'w12-q06',
        moduleId: 'w12',
        kind: 'true_false',
        difficulty: 'Core',
        title: 'Qualifier Trap: Can a const Value Ever Change?',
        prompt:
          'True or False: In JavaScript, declaring a variable with `const` means its contents can NEVER change in any way—so you cannot `.push()` items into a `const` array or update a property on a `const` object.',
        options: [
          { id: 'true', label: 'True' },
          { id: 'false', label: 'False' },
        ],
        correctOptionIds: ['false'],
        expectedAnswer: 'False',
        hint: 'Watch the word "NEVER"! Does `const` freeze the object/array contents, or only stop you from reassigning the variable name (`arr = ...`)?',
        steps: [
          {
            title: 'Spot the "NEVER" qualifier',
            explanation:
              'On WISEflow True/False questions, "NEVER" is a major red flag—all we need is one counterexample.',
          },
          {
            title: 'Test with a counterexample',
            explanation:
              '`const list = ["a"]; list.push("b");` works completely fine! `const` prevents reassigning `list = ["c"]`, NOT mutating the array or object properties inside it.',
          },
        ],
        tags: ['javascript', 'const', 'true-false', 'exam-strategy'],
      },
      {
        id: 'w12-q07',
        moduleId: 'w12',
        kind: 'fill_blanks',
        difficulty: 'Core',
        title: 'Complete the Async Fetch Guard & JSON Parse',
        prompt:
          'Drag the two missing property/method tiles `(1)` and `(2)` into the blanks in this async fetch helper:',
        codeSnippet: {
          language: 'javascript',
          label: 'load-user.js',
          code: `async function loadUser() {
  try {
    const res = await fetch("/api/user.json");
    if (!res.___(1)___) {
      throw new Error("HTTP " + res.status);
    }
    const data = await res.___(2)___();
    return data;
  } catch (err) {
    console.error(err);
  }
}`,
        },
        fillBlanksSpec: {
          segments: [
            { text: 'if (!res.' },
            { blankIndex: 0 },
            { text: ') { ... } const data = await res.' },
            { blankIndex: 1 },
            { text: '();' },
          ],
          bank: ['status', 'json', 'ok', 'text', 'stringify', 'parse'],
          expected: ['ok', 'json'],
        },
        expectedAnswer: '(1) ok, (2) json',
        hint: '(1) is the boolean Response property that is true for 200–299 status codes; (2) is the Response method that parses a JSON body.',
        steps: [
          {
            title: 'Fill blank (1)',
            explanation:
              '`res.ok` is `true` when `res.status` is 200–299 and `false` for 404/500 errors, so `!res.ok` triggers the error throw.',
          },
          {
            title: 'Fill blank (2)',
            explanation:
              '`await res.json()` asynchronously reads the response stream and parses the JSON text into a JavaScript object.',
          },
        ],
        tags: ['fetch', 'async-await', 'fill-blanks'],
      },
      {
        id: 'w12-q08',
        moduleId: 'w12',
        kind: 'mcq_single',
        difficulty: 'Medium',
        title: 'WISEflow Rules, localStorage & Strict Equality Check',
        prompt:
          'During the 1-hour closed-book WISEflow `flowLOCK` exam (no DevTools), you encounter a question checking `localStorage.getItem("visits") === 3` after running `localStorage.setItem("visits", 3)`. Which answer is accurate?',
        options: [
          {
            id: 'a',
            label: 'It evaluates to `true`, because `localStorage` remembers that `3` was stored as a number, and you can verify it in the `flowLOCK` DevTools console.',
          },
          {
            id: 'b',
            label: 'It evaluates to `false`, because `localStorage` always stores values as strings (`"3"`), and `"3" === 3` checks both value and type without coercion.',
          },
          {
            id: 'c',
            label: 'It evaluates to `true`, because `===` converts `"3"` to `3` automatically before comparing.',
          },
          {
            id: 'd',
            label: 'It throws a ReferenceError because `localStorage` requires `await`.',
          },
        ],
        correctOptionIds: ['b'],
        expectedAnswer:
          'Option B: false, because localStorage stores strings ("3") and === checks both value and type without coercion.',
        hint: 'Remember two rules: (1) localStorage converts everything to strings, and (2) === is strict equality (no type coercion), while == coerces.',
        steps: [
          {
            title: 'Check localStorage data type',
            explanation:
              '`localStorage` only stores strings, so `localStorage.setItem("visits", 3)` actually stores `"3"`, and `getItem("visits")` returns the string `"3"`.',
          },
          {
            title: 'Check strict equality ===',
            explanation:
              '`"3" === 3` compares a `string` against a `number` without type coercion, so it evaluates to **`false`**. (You would need `Number(...)` or `JSON.parse(...)` first.)',
          },
          {
            title: 'Note the flowLOCK rule',
            explanation:
              'Also note Option A is doubly wrong: `flowLOCK` blocks DevTools and all outside aids during the 1-hour, 12-main / 40-question exam.',
          },
        ],
        tags: ['wiseflow', 'localstorage', 'strict-equality', 'mcq-single'],
      },
    ],
  },
];
