// =========================================================================
// MODULE DATA: CORE FULL-STACK SYLLABUS (MODULES 1 TO 5)
// =========================================================================

const CORE_MODULES = [
  {
    id: "frontend",
    badge: "Module 1 of 6",
    title: "Frontend Development",
    description: "HTML5 semantics, CSS3 layout engines, ES6+ internals, React architecture, routing, and performance tuning.",
    topics: [
      {
        id: "fe-html-css-js",
        title: "HTML5, CSS3 & JavaScript (ES6+) Fundamentals",
        subtitle: "Semantic markup, Box Model/Flex/Grid, Event Loop, Closures & Promises",
        content: `
          <div class="concept-block">
            <h4>1. HTML5 & CSS3 Core Mechanics</h4>
            <ul class="concept-list">
              <li><strong>Semantic HTML5:</strong> Tags like <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, and <code>&lt;nav&gt;</code> give meaning to the DOM. Why it matters: Screen readers (Accessibility/ARIA) and search engine crawlers rely on them, unlike generic <code>&lt;div&gt;</code> soup.</li>
              <li><strong>CSS Box Model:</strong> Every element is a box: <em>Content &rarr; Padding &rarr; Border &rarr; Margin</em>. Always set <code>box-sizing: border-box;</code> so padding and borders are included inside the declared width/height instead of expanding the element unexpectedly.</li>
              <li><strong>Flexbox vs. CSS Grid:</strong> Use <strong>Flexbox</strong> for 1-dimensional layouts (a single row or column, navbars, centering items). Use <strong>CSS Grid</strong> for 2-dimensional layouts (simultaneous rows and columns, full page dashboards).</li>
              <li><strong>Specificity Hierarchy:</strong> Inline styles (1000) &gt; IDs (100) &gt; Classes/Attributes/Pseudo-classes (10) &gt; Elements (1).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Modern JavaScript (ES6+) Internals</h4>
            <ul class="concept-list">
              <li><strong>Closures:</strong> A function bundled together with its lexical environment. Even after an outer function finishes executing, the inner function remembers variables from the outer scope (used heavily in React hooks and data privacy).</li>
              <li><strong>Event Loop (Microtasks vs. Macrotasks):</strong> JS is single-threaded. Synchronous code runs on the Call Stack first. Next, the Event Loop drains the <strong>Microtask Queue</strong> (<code>Promise.then</code>, <code>queueMicrotask</code>) completely before taking a single task from the <strong>Macrotask Queue</strong> (<code>setTimeout</code>, DOM events).</li>
              <li><strong><code>==</code> vs <code>===</code>:</strong> <code>==</code> performs type coercion before comparing; <code>===</code> checks both value and type strictly.</li>
              <li><strong>ES6+ Essentials:</strong> Destructuring, spread/rest operators (<code>...</code>), optional chaining (<code>user?.profile?.name</code>), nullish coalescing (<code>val ?? 'fallback'</code>), and <code>async/await</code> (syntactic sugar over Promises).</li>
            </ul>
          </div>
          <div class="code-wrapper">
            <div class="code-header"><span>JS Event Loop Execution Order Example</span><button class="copy-code-btn">Copy</button></div>
            <pre><code>console.log("1. Sync Start");

setTimeout(() => console.log("2. Macrotask (setTimeout)"), 0);

Promise.resolve().then(() => console.log("3. Microtask (Promise)"));

console.log("4. Sync End");
// Output: 1 -> 4 -> 3 -> 2 (Microtasks always beat Macrotasks!)</code></pre>
          </div>
        `,
        flashcards: [
          {
            q: "In what exact order does JavaScript execute synchronous code, Promises, and setTimeout?",
            a: "1) Synchronous Call Stack first. 2) Microtask Queue (Promise callbacks) completely drained. 3) Macrotask Queue (setTimeout, setInterval) one by one."
          },
          {
            q: "What is a Closure in JavaScript and where is it used in real apps?",
            a: "A closure occurs when an inner function retains access to variables from its outer lexical scope even after the outer function has returned. Used for private state, debouncing/throttling utilities, and React hooks."
          }
        ]
      },
      {
        id: "fe-react-core",
        title: "React.js Fundamentals: Components, Props, State & Hooks",
        subtitle: "Virtual DOM reconciliation, unidirectional data flow, useState, useEffect, useMemo & useCallback",
        content: `
          <div class="concept-block">
            <h4>Core React Mental Model</h4>
            <ul class="concept-list">
              <li><strong>Virtual DOM & Reconciliation:</strong> React keeps a lightweight JS representation of the real DOM. When state changes, React creates a new Virtual DOM tree, diffs it against the previous one (Reconciliation), and batches only the minimal real DOM updates.</li>
              <li><strong>Props vs. State:</strong> <strong>Props</strong> are read-only inputs passed from parent to child (unidirectional data flow). <strong>State</strong> is mutable data owned and managed internally by a component. Updating state triggers a re-render.</li>
              <li><strong>Why never mutate state directly?</strong> React compares object references (<code>Object.is</code>). Mutating an array/object in place keeps the same reference, so React won't know it changed and won't re-render. Always return a new copy (e.g., <code>setItems([...items, newItem])</code>).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>Essential Hooks Deep Dive</h4>
            <ul class="concept-list">
              <li><strong><code>useState</code>:</strong> Manages local component state. Use functional updates <code>setCount(prev =&gt; prev + 1)</code> when new state depends on previous state to avoid stale closures.</li>
              <li><strong><code>useEffect</code>:</strong> Synchronizes components with external systems (API calls, event listeners, timers). Empty dependency array <code>[]</code> runs once on mount; <code>[dep]</code> runs on mount and whenever <code>dep</code> changes. Return a cleanup function to prevent memory leaks.</li>
              <li><strong><code>useRef</code>:</strong> Holds a mutable value across renders <em>without</em> triggering a re-render (e.g., accessing a <code>&lt;canvas&gt;</code> DOM node in Gridcraft or storing timer IDs).</li>
              <li><strong><code>useMemo</code> vs <code>useCallback</code>:</strong> <code>useMemo</code> caches the <em>result</em> of an expensive calculation. <code>useCallback</code> caches the <em>function definition</em> itself so child components wrapped in <code>React.memo</code> don't re-render unnecessarily.</li>
            </ul>
          </div>
          <div class="callout tip">
            <span class="callout-title">Interview Gold</span>
            Mention how in <strong>Gridcraft</strong>, manipulating a 128&times;128 grid (16,384 cells) requires keeping transient drawing coordinates in <code>useRef</code> or HTML5 Canvas API rather than calling <code>useState</code> on every mousemove event, which would trigger 60+ full React re-renders per second.
          </div>
        `,
        flashcards: [
          {
            q: "Why shouldn't you mutate React state directly (e.g., arr.push())?",
            a: "React uses shallow reference comparison (Object.is) to detect state changes. Mutating an object or array keeps the exact same memory reference, so React skips re-rendering."
          },
          {
            q: "What is the difference between useMemo and useCallback?",
            a: "useMemo memoizes a computed value (runs the function and caches its return value). useCallback memoizes the function instance itself across renders so referential equality is preserved."
          }
        ]
      },
      {
        id: "fe-router-lifecycle",
        title: "React Router & Component Lifecycle",
        subtitle: "Client-side SPA routing, Protected Routes, Mount/Update/Unmount phases",
        content: `
          <div class="concept-block">
            <h4>1. Component Lifecycle Mapped to Hooks</h4>
            <div class="table-responsive">
              <table>
                <thead><tr><th>Phase</th><th>When it happens</th><th>Hook Equivalent</th></tr></thead>
                <tbody>
                  <tr><td><strong>Mounting</strong></td><td>Component is inserted into the DOM for the first time</td><td><code>useEffect(() =&gt; { /* init */ }, [])</code></td></tr>
                  <tr><td><strong>Updating</strong></td><td>Props or state change, causing a re-render</td><td><code>useEffect(() =&gt; { /* on dep change */ }, [dep])</code></td></tr>
                  <tr><td><strong>Unmounting</strong></td><td>Component is removed from the DOM</td><td>Cleanup function: <code>return () =&gt; clearInterval(id)</code></td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="concept-block">
            <h4>2. Client-Side Routing (React Router)</h4>
            <ul class="concept-list">
              <li><strong>How SPA Routing Works:</strong> Instead of requesting a brand-new HTML page from the server on every click, React Router uses the browser's <strong>History API</strong> (<code>history.pushState</code>) to update the URL and swap components in memory instantly.</li>
              <li><strong>Dynamic & Protected Routes:</strong> Dynamic segments like <code>/album/:albumId</code> are read via <code>useParams()</code>. Protected routes wrap private pages in a guard component that checks auth state and redirects unauthenticated users via <code>&lt;Navigate to="/login" replace /&gt;</code>.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "How does React Router change pages without triggering a full browser reload?",
            a: "It intercepts link clicks (<Link>) and uses the HTML5 History API (pushState) to change the URL in the address bar while conditionally rendering the matching React component tree in memory."
          }
        ]
      },
      {
        id: "fe-responsive-perf",
        title: "Responsive Design, API Integration & Frontend Performance",
        subtitle: "Mobile-first CSS, Fetch/Axios, Debouncing, Code Splitting & Web Vitals",
        content: `
          <div class="concept-block">
            <h4>1. Responsive Web Design</h4>
            <ul class="concept-list">
              <li><strong>Mobile-First Approach:</strong> Write base CSS for mobile screens first, then add <code>@media (min-width: 768px)</code> breakpoints upward. This keeps mobile CSS lean and overrides minimal.</li>
              <li><strong>Fluid Units:</strong> Prefer <code>rem</code> (relative to root font size), <code>%</code>, <code>vw/vh</code>, and <code>clamp(min, preferred, max)</code> over hardcoded <code>px</code> widths.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. API Integration & Performance Optimisation</h4>
            <ul class="concept-list">
              <li><strong>Handling Async States Properly:</strong> Every API call in UI should handle 3 states: <code>loading</code>, <code>error</code>, and <code>data</code>, plus an <code>AbortController</code> to cancel in-flight requests if the user navigates away.</li>
              <li><strong>Debouncing vs. Throttling:</strong> <strong>Debounce</strong> delays execution until the user stops triggering an event for X ms (e.g., search input). <strong>Throttle</strong> guarantees execution at most once every X ms (e.g., window scroll/resize).</li>
              <li><strong>Bundle & Render Optimization:</strong> Lazy load heavy routes with <code>React.lazy()</code> + <code>&lt;Suspense&gt;</code>, optimize images (WebP, lazy loading), and avoid layout shifts (CLS) by reserving dimensions for async media.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "Explain the difference between Debouncing and Throttling with a real example.",
            a: "Debouncing waits until an action pauses for a set time before firing (e.g., waiting 300ms after typing stops before calling a Search API). Throttling limits execution to once per time interval regardless of how many events fire (e.g., tracking scroll position every 100ms)."
          }
        ]
      }
    ]
  },
  {
    id: "backend",
    badge: "Module 2 of 6",
    title: "Backend Development",
    description: "Node.js non-blocking I/O, Express middleware pipeline, RESTful architecture, Auth (JWT/OAuth), and centralized error handling.",
    topics: [
      {
        id: "be-node-express",
        title: "Node.js & Express.js Architecture",
        subtitle: "Non-blocking Event-Driven I/O, Middleware chain, Layered Folder Structure",
        content: `
          <div class="concept-block">
            <h4>1. Why Node.js is Fast for Web APIs</h4>
            <ul class="concept-list">
              <li><strong>Single-Threaded Event Loop + libuv:</strong> Node executes JS on one main thread, delegating heavy I/O operations (DB queries, file reads, network requests) to the OS kernel or libuv thread pool. When I/O completes, a callback is queued. This avoids thread-per-request memory overhead.</li>
              <li><strong>When NOT to use Node.js:</strong> CPU-intensive tasks (video encoding, heavy ML training) block the single main thread, stalling all other users.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Clean Backend Architecture (Separation of Concerns)</h4>
            <ul class="concept-list">
              <li><strong>Routes Layer:</strong> Maps HTTP endpoints (<code>GET /api/albums</code>) to controllers.</li>
              <li><strong>Middleware Layer:</strong> Runs cross-cutting logic (auth verification, rate limiting, request logging, body parsing).</li>
              <li><strong>Controller Layer:</strong> Extracts <code>req.params</code>/<code>req.body</code>, calls the service layer, and formats HTTP responses.</li>
              <li><strong>Service / Repository Layer:</strong> Contains core business rules and database queries—completely decoupled from Express <code>req/res</code> objects so it's easily unit-testable.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "If Node.js is single-threaded, how does it handle thousands of concurrent requests?",
            a: "Through non-blocking asynchronous I/O powered by libuv and the Event Loop. Slow I/O tasks (DB, network, disk) are offloaded to the OS/worker pool while the main thread continues serving incoming requests."
          }
        ]
      },
      {
        id: "be-rest-http",
        title: "REST APIs, HTTP Methods, Status Codes & Middleware",
        subtitle: "Idempotency, REST constraints, Status code precision, Custom Express Middleware",
        content: `
          <div class="concept-block">
            <h4>1. REST Principles & HTTP Methods</h4>
            <ul class="concept-list">
              <li><strong>Statelessness:</strong> Every request from client to server must contain all info needed to understand it (e.g., Auth token). The server stores no client session state in memory across requests.</li>
              <li><strong>Idempotency:</strong> Calling an operation multiple times produces the same server state as calling it once. <code>GET</code>, <code>PUT</code>, and <code>DELETE</code> are idempotent; <code>POST</code> is NOT (calling POST twice creates two resources).</li>
              <li><strong><code>PUT</code> vs. <code>PATCH</code>:</strong> <code>PUT</code> replaces the entire resource; <code>PATCH</code> partially updates specific fields.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Essential HTTP Status Codes</h4>
            <div class="table-responsive">
              <table>
                <thead><tr><th>Code</th><th>Meaning</th><th>When to Return It</th></tr></thead>
                <tbody>
                  <tr><td><code>200 OK</code></td><td>Success</td><td>Standard GET, PUT, PATCH success</td></tr>
                  <tr><td><code>201 Created</code></td><td>Resource Created</td><td>After POST creates a new DB record or GitHub file</td></tr>
                  <tr><td><code>400 Bad Request</code></td><td>Client Validation Error</td><td>Missing required fields, invalid JSON schema</td></tr>
                  <tr><td><code>401 Unauthorized</code></td><td>Unauthenticated</td><td>Missing, invalid, or expired JWT / OAuth session</td></tr>
                  <tr><td><code>403 Forbidden</code></td><td>Authenticated but Denied</td><td>Valid user trying to edit someone else's private album</td></tr>
                  <tr><td><code>404 Not Found</code></td><td>Missing Resource</td><td>Invalid ID or non-existent route</td></tr>
                  <tr><td><code>409 Conflict</code></td><td>State Conflict</td><td>Duplicate email OR stale SHA mismatch on save (Gridcraft!)</td></tr>
                  <tr><td><code>500 Server Error</code></td><td>Unhandled Exception</td><td>Database crash or unexpected server bug</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="code-wrapper">
            <div class="code-header"><span>Express Middleware & Centralized Error Handler</span><button class="copy-code-btn">Copy</button></div>
            <pre><code>// Middleware signature: (req, res, next)
const requireAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Token missing" });
  try {
    req.user = verifyToken(token);
    next(); // Pass control to next handler
  } catch (err) {
    next(err); // Forward error to Express error middleware
  }
};

// Centralized Error Middleware (4 arguments!)
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});</code></pre>
          </div>
        `,
        flashcards: [
          {
            q: "What is the exact difference between HTTP 401 Unauthorized and 403 Forbidden?",
            a: "401 means the server doesn't know WHO you are (missing or invalid credentials/token). 403 means the server knows who you are, but you lack permission to access that specific resource."
          },
          {
            q: "Which HTTP methods are idempotent and what does idempotent mean?",
            a: "GET, PUT, and DELETE are idempotent: making the exact same request 1 time or 10 times leaves the server in the identical final state. POST is not idempotent."
          }
        ]
      },
      {
        id: "be-auth",
        title: "Authentication & Authorisation (JWT, Sessions, OAuth)",
        subtitle: "Stateless JWTs vs Stateful Sessions, OAuth 2.0 flow, Password hashing",
        content: `
          <div class="concept-block">
            <h4>1. Authentication (Who are you?) vs. Authorisation (What can you do?)</h4>
            <ul class="concept-list">
              <li><strong>Password Storage:</strong> Never store plain-text or fast-hashed (MD5/SHA256) passwords. Always use slow, salted adaptive hashing like <strong>bcrypt</strong> or <strong>Argon2</strong> to defeat rainbow tables and brute-force GPUs.</li>
              <li><strong>JWT (JSON Web Token):</strong> Contains 3 Base64Url parts: <code>Header.Payload.Signature</code>. The server signs it with a secret key. Note: JWT payloads are <em>encoded, not encrypted</em>—anyone can decode them, so never put sensitive secrets inside a JWT!</li>
              <li><strong>Where to store tokens on Frontend?</strong> <code>HttpOnly; Secure; SameSite=Strict</code> cookies protect against XSS (JS cannot read <code>document.cookie</code>), whereas <code>localStorage</code> is vulnerable if an XSS vulnerability exists.</li>
              <li><strong>OAuth 2.0 Authorization Code Flow (Used in Gridcraft):</strong> User clicks "Login with GitHub" &rarr; redirected to GitHub &rarr; GitHub redirects back with a temporary <code>code</code> &rarr; Backend exchanges <code>code + CLIENT_SECRET</code> securely server-to-server for an <code>access_token</code>.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "Is a JWT payload encrypted? What happens if someone tampers with it?",
            a: "No, it is only Base64Url encoded (anyone can read it). However, if someone alters the payload, the cryptographic signature will no longer match when verified with the server's secret key, and the server rejects it."
          }
        ]
      }
    ]
  },
  {
    id: "database",
    badge: "Module 3 of 6",
    title: "Database Management",
    description: "SQL (MySQL/PostgreSQL/SQLite) vs NoSQL (MongoDB), ACID, Normalization, Indexing, and Backend ORM/Driver integration.",
    topics: [
      {
        id: "db-sql-nosql",
        title: "SQL (MySQL/SQLite) vs. NoSQL (MongoDB) Fundamentals",
        subtitle: "Relational tables vs Document stores, ACID properties, When to choose which",
        content: `
          <div class="concept-block">
            <h4>1. Architectural Comparison</h4>
            <div class="table-responsive">
              <table>
                <thead><tr><th>Feature</th><th>Relational (MySQL, PostgreSQL, SQLite)</th><th>Document NoSQL (MongoDB)</th></tr></thead>
                <tbody>
                  <tr><td><strong>Data Model</strong></td><td>Tables with strict rows & columns</td><td>Collections with flexible JSON/BSON documents</td></tr>
                  <tr><td><strong>Schema</strong></td><td>Fixed schema enforced at DB level</td><td>Dynamic schema (enforced via Mongoose/app)</td></tr>
                  <tr><td><strong>Relationships</strong></td><td>Foreign Keys & <code>JOIN</code> operations</td><td>Embedded sub-documents or manual references</td></tr>
                  <tr><td><strong>Transactions</strong></td><td>Full multi-row <strong>ACID</strong> compliance</td><td>Single-document atomic; multi-doc in newer versions</td></tr>
                  <tr><td><strong>Best Fit</strong></td><td>Structured relational data (users, orders, Gridcraft's issues/PRs/reviews in SQLite)</td><td>Rapidly evolving schemas, hierarchical logs, unstructured content</td></tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="concept-block">
            <h4>2. ACID Properties (Crucial Interview Question)</h4>
            <ul class="concept-list">
              <li><strong>Atomicity:</strong> All operations in a transaction succeed, or all roll back ("all or nothing").</li>
              <li><strong>Consistency:</strong> A transaction brings the database from one valid state to another, respecting all constraints/foreign keys.</li>
              <li><strong>Isolation:</strong> Concurrent transactions execute without interfering with each other's intermediate states.</li>
              <li><strong>Durability:</strong> Once committed, data survives power loss or crashes (written to non-volatile storage/WAL).</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "What do the four letters in ACID stand for?",
            a: "Atomicity (all or nothing), Consistency (valid state & constraints preserved), Isolation (concurrent transactions don't corrupt each other), Durability (committed data persists even after crashes)."
          }
        ]
      },
      {
        id: "db-schema-indexing",
        title: "Schema Design, Relationships, Queries & Indexing",
        subtitle: "1:1, 1:N, M:N relationships, B-Tree indexes, Query optimization",
        content: `
          <div class="concept-block">
            <h4>1. Database Relationships</h4>
            <ul class="concept-list">
              <li><strong>One-to-Many (1:N):</strong> Place the Foreign Key on the "Many" side. Example: One <code>User</code> has many <code>Issues</code> &rarr; <code>issues.author_id</code> references <code>users.id</code>.</li>
              <li><strong>Many-to-Many (M:N):</strong> Requires a Junction (Join) Table. Example: <code>Students</code> and <code>Courses</code> &rarr; <code>enrollments(student_id, course_id)</code>.</li>
              <li><strong>Normalization (1NF, 2NF, 3NF):</strong> Organizing tables to eliminate data redundancy and update anomalies (every non-key column depends on the key, the whole key, and nothing but the key).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. How Database Indexing Works</h4>
            <ul class="concept-list">
              <li><strong>What is an Index?</strong> A separate lookup data structure (typically a <strong>B-Tree</strong>) sorted by the indexed column, storing pointers to actual table rows.</li>
              <li><strong>Performance Impact:</strong> Turns a slow <code>O(N)</code> Full Table Scan into a fast <code>O(log N)</code> tree lookup.</li>
              <li><strong>The Trade-off:</strong> Indexes speed up <code>SELECT</code> / <code>WHERE</code> / <code>JOIN</code> queries, but <em>slow down</em> <code>INSERT</code>, <code>UPDATE</code>, and <code>DELETE</code> because the DB must also update the B-Tree index on every write, plus they consume extra disk/RAM.</li>
            </ul>
          </div>
          <div class="callout">
            <span class="callout-title">Security Note: Parameterized Queries</span>
            Never concatenate user input into SQL strings (<code>"SELECT * FROM users WHERE email = '" + email + "'"</code>). Always use parameterized queries / prepared statements (<code>WHERE email = ?</code>) to completely prevent <strong>SQL Injection</strong>.
          </div>
        `,
        flashcards: [
          {
            q: "Why shouldn't you put an index on every single column of a database table?",
            a: "Every index consumes extra storage/memory and slows down write operations (INSERT, UPDATE, DELETE) because the database must update all associated B-Tree indexes whenever data changes."
          }
        ]
      }
    ]
  },
  {
    id: "fullstack",
    badge: "Module 4 of 6",
    title: "Full Stack Application Development",
    description: "End-to-end request lifecycle, CORS, RBAC, dual-layer validation, and real-world engineering scenarios.",
    topics: [
      {
        id: "fs-communication",
        title: "Frontend-Backend Communication & CORS",
        subtitle: "Complete HTTP lifecycle, Preflight OPTIONS requests, Optimistic UI",
        content: `
          <div class="concept-block">
            <h4>1. End-to-End Request Lifecycle</h4>
            <p>When a user clicks "Save Artwork" in a React app:</p>
            <ol class="concept-list">
              <li>Frontend validates input and fires <code>fetch('/api/artworks', { method: 'POST', ... })</code>.</li>
              <li>Browser checks origin; if cross-origin, sends an automatic <code>OPTIONS</code> preflight request.</li>
              <li>Express receives request &rarr; runs CORS, JSON body-parser, and Auth middleware.</li>
              <li>Controller validates payload &rarr; Service writes to DB / external API (e.g., GitHub API).</li>
              <li>Backend sends JSON + HTTP status (<code>201 Created</code>) &rarr; React updates state and renders feedback toast.</li>
            </ol>
          </div>
          <div class="concept-block">
            <h4>2. Understanding CORS (Cross-Origin Resource Sharing)</h4>
            <ul class="concept-list">
              <li><strong>What is an Origin?</strong> Combination of <code>Protocol + Domain + Port</code> (e.g., <code>http://localhost:5173</code> and <code>http://localhost:4000</code> are <em>different</em> origins!).</li>
              <li><strong>Why CORS happens:</strong> It is a <strong>browser security feature</strong> (Same-Origin Policy) that blocks malicious websites from reading API responses from your bank/app using your cookies.</li>
              <li><strong>How to solve it cleanly:</strong> In development, configure a Vite dev proxy (<code>/api &rarr; localhost:4000</code>) so both appear on the same origin. In production, configure Express <code>cors({ origin: process.env.ALLOWED_ORIGIN, credentials: true })</code>.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "Is CORS enforced by the backend server or the web browser?",
            a: "CORS is enforced by the web browser (Same-Origin Policy). Tools like Postman or curl ignore CORS headers; the server simply sends Access-Control-Allow-* headers telling the browser which origins are permitted."
          }
        ]
      },
      {
        id: "fs-rbac-validation",
        title: "Role-Based Access Control (RBAC) & Dual-Layer Validation",
        subtitle: "Client UX validation vs Server security validation, RBAC middleware design",
        content: `
          <div class="concept-block">
            <h4>1. Dual-Layer Validation Rule</h4>
            <ul class="concept-list">
              <li><strong>Frontend Validation (HTML5 / Zod / React state):</strong> Exists purely for <em>User Experience</em> (instant red error text without network latency). It provides <strong>zero security</strong> because anyone can bypass React using curl or DevTools.</li>
              <li><strong>Backend Validation (Express + Schema Validator):</strong> Exists for <em>Security & Data Integrity</em>. Never trust incoming <code>req.body</code>. Validate types, string lengths, and allowed enums before touching the database.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Implementing Role-Based Access Control (RBAC)</h4>
            <ul class="concept-list">
              <li>Store user roles (<code>'user'</code>, <code>'moderator'</code>, <code>'admin'</code>) in the database.</li>
              <li>Chain an authorization middleware factory after authentication: <code>router.delete('/posts/:id', requireAuth, requireRole('admin'), deletePost)</code>.</li>
              <li><strong>Resource Ownership Check (IDOR Prevention):</strong> Even if a user has the <code>'user'</code> role, always check <code>if (resource.ownerId !== req.user.id) return res.status(403).json(...)</code> so User A cannot delete User B's data by guessing IDs.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "What is IDOR (Insecure Direct Object Reference) and how do you prevent it?",
            a: "IDOR happens when an API trusts a user-supplied ID (like /api/albums/42) without verifying ownership. Prevent it on the backend by checking that the authenticated req.user.id matches the resource's owner_id."
          }
        ]
      }
    ]
  },
  {
    id: "devops-security",
    badge: "Module 5 of 6",
    title: "Git, Deployment & Security",
    description: "Branching/PR workflows, CI/CD & Vercel deployment, Env variable hygiene, XSS/CSRF/Rate-limiting, and systematic debugging.",
    topics: [
      {
        id: "sec-git-deploy",
        title: "Git Workflows & Application Deployment Fundamentals",
        subtitle: "Feature branches, Pull Requests, Merge vs Rebase, Build & Serverless Hosting",
        content: `
          <div class="concept-block">
            <h4>1. Git & Open-Source Collaboration Workflows</h4>
            <ul class="concept-list">
              <li><strong>Feature Branch Workflow:</strong> Never commit directly to <code>main</code>. Create a branch (<code>git checkout -b feat/gif-export</code>), commit atomic changes, push, and open a Pull Request (PR) for code review and automated test checks.</li>
              <li><strong><code>git merge</code> vs. <code>git rebase</code>:</strong> <code>merge</code> preserves exact chronological history and adds a merge commit. <code>rebase</code> replays your branch commits onto the tip of <code>main</code> for a clean, linear history (never rebase shared public branches!).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Deployment Fundamentals (Vercel / Full Stack)</h4>
            <ul class="concept-list">
              <li><strong>Build Step:</strong> Frontend tools (Vite/React) transpile JSX/TS and bundle assets into static HTML/CSS/JS files in <code>dist/</code>, served globally via CDN edge nodes.</li>
              <li><strong>Serverless Functions vs. Persistent Servers:</strong> Platforms like Vercel run backend routes (<code>/api/*</code>) as stateless serverless functions that spin up on demand. Important implication: local filesystem writes (like SQLite files) are ephemeral in serverless environments unless stored in <code>/tmp</code> or an external managed DB!</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "Why should you never run 'git rebase' on a shared branch like main?",
            a: "Rebasing rewrites commit hashes. If teammates already pulled the old commits, rewriting history causes divergent branches and painful duplicate merge conflicts."
          }
        ]
      },
      {
        id: "sec-env-web",
        title: "Environment Variables, Web Security & Debugging",
        subtitle: "Secret management, XSS, CSRF, Rate Limiting, Systematic Debugging",
        content: `
          <div class="concept-block">
            <h4>1. Environment Variables & API Security</h4>
            <ul class="concept-list">
              <li><strong>Never commit <code>.env</code>:</strong> Keep <code>.env</code> in <code>.gitignore</code> and provide a safe <code>.env.example</code> template with dummy keys for contributors.</li>
              <li><strong>Frontend Exposure Trap:</strong> Any env var prefixed with <code>VITE_</code> or <code>NEXT_PUBLIC_</code> gets bundled straight into client JS and is visible to everyone in DevTools. Keep API secrets strictly on the backend.</li>
              <li><strong>Startup Validation:</strong> Fail fast at boot if required secrets are missing or malformed (exactly what your <strong>Envguard</strong> package solves!).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. Core Website Security Practices</h4>
            <ul class="concept-list">
              <li><strong>XSS (Cross-Site Scripting):</strong> Attacker injects malicious JS into your page. Defense: React auto-escapes JSX expressions by default; never use <code>dangerouslySetInnerHTML</code> without sanitizing (e.g., DOMPurify), and set Content-Security-Policy (CSP) headers.</li>
              <li><strong>CSRF (Cross-Site Request Forgery):</strong> Malicious site tricks a logged-in user's browser into sending unwanted requests. Defense: Use <code>SameSite=Lax/Strict</code> cookies and anti-CSRF tokens.</li>
              <li><strong>API Hardening:</strong> Use <code>helmet</code> for secure HTTP headers, <code>express-rate-limit</code> to stop brute-force/DDoS, and strict CORS allowlists.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>3. Systematic Debugging Checklist</h4>
            <ul class="concept-list">
              <li><strong>Reproduce reliably</strong> &rarr; <strong>Isolate the layer</strong> (Check Browser Network tab: did the request fail before sending, return 4xx, or return 5xx?) &rarr; <strong>Inspect logs/stack trace</strong> &rarr; <strong>Verify fix with a regression test</strong>.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "How does React protect against XSS out of the box, and what can still break that protection?",
            a: "React escapes all string values rendered inside JSX before inserting them into the DOM. However, using dangerouslySetInnerHTML with unsanitized user HTML or passing javascript: URLs into href attributes can still expose XSS."
          }
        ]
      }
    ]
  }
];
