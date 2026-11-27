// =========================================================================
// MODULE DATA: MODULE 6 — PROJECTS & PRACTICAL EXPERIENCE
// Tailored from Rohan S Mirjankar's Resume + Gridcraft & Envguard Codebases
// =========================================================================

const PROJECT_MODULES = [
  {
    id: "projects",
    badge: "Module 6 of 6",
    title: "Projects & Practical Experience",
    description: "Deep-dive walkthroughs of Gridcraft and Envguard aligned with your resume, architecture, challenges, and trade-offs.",
    topics: [
      {
        id: "proj-gridcraft",
        title: "Project 1: Gridcraft — Full-Stack Pixel Art & Collaboration Workspace",
        subtitle: "React, Vite, Node.js, Express, SQLite, GitHub OAuth & Vercel (20★, 32 forks)",
        content: `
          <div class="concept-block">
            <h4>1. 30-Second Elevator Pitch (Aligned to Resume)</h4>
            <p>
              "Gridcraft is an open-source, full-stack pixel art editor and collaboration platform—essentially 'GitHub for pixel artworks.' 
              Users can draw on 16&times;16 up to 128&times;128 grids with full RGB support, flood fill, undo/redo history, image/SVG import, and PNG/animated GIF export. 
              What makes the architecture unique is its hybrid storage: when a user logs in via GitHub OAuth (<code>gridcraft-auth</code> GitHub App), Gridcraft initializes a public <code>gridcraft-artworks</code> repository on their own GitHub account where albums map to folders, Stories map to nested folders, and artworks save as versioned JSON files with SHA-checked optimistic locking."
            </p>
          </div>
          <div class="concept-block">
            <h4>2. System Architecture & Hybrid Storage Design</h4>
            <ul class="concept-list">
              <li><strong>Frontend (React + Vite):</strong> Handles interactive grid rendering, keyboard shortcuts (Brush <code>A</code>, Fill <code>B</code>, Transparent Fill <code>C</code>, Clear <code>D</code>, Eraser <code>E</code>, Undo/Redo), theme toggling, and animated Story playback/GIF export.</li>
              <li><strong>Backend (Node.js + Express + Vercel Serverless):</strong> Acts as a secure proxy and orchestration layer (<code>/api/*</code>), keeping <code>GITHUB_CLIENT_SECRET</code> and <code>GITHUB_PRIVATE_KEY</code> strictly server-side.</li>
              <li><strong>Dual Persistence Model:</strong>
                <ul>
                  <li><em>Artwork Content & Version History &rarr; GitHub API:</em> Stored directly in the creator's <code>gridcraft-artworks</code> repo so creators truly own their data and get built-in commit history and branch workflows.</li>
                  <li><em>Social & Collaboration Metadata &rarr; SQLite:</em> Gridcraft's own Issues, Pull Requests, comments, and reviews are stored in SQLite so artwork collaboration stays decoupled from code-oriented GitHub Issues.</li>
                </ul>
              </li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>3. Key Technical Challenges & How You Solved Them</h4>
            <ul class="concept-list">
              <li><strong>Challenge 1 — Preventing Stale Overwrites (Race Conditions):</strong> If a user has two tabs open or edits while a network save is in flight, a blind write could overwrite newer pixels. <em>Solution:</em> Implemented <strong>SHA-checked saves</strong> (Optimistic Concurrency Control) using GitHub's blob/file SHA hash—if the remote SHA changed since fetch, the save blocks stale overwrites and preserves in-progress edits.</li>
              <li><strong>Challenge 2 — Responsive Canvas Performance & Undo/Redo:</strong> Storing 16,384 cells (128&times;128) across unlimited states can bloat memory. <em>Solution:</em> Capped history at 15 discrete snapshots and separated transient pointer drag strokes from committed state updates.</li>
              <li><strong>Challenge 3 — Serverless SQLite Pathing on Vercel:</strong> Serverless functions have read-only deployment bundles. <em>Solution:</em> Configured environment-aware database pathing and Node.js engine constraints in <code>vercel.json</code> and <code>package.json</code>.</li>
            </ul>
          </div>
          <div class="callout tip">
            <span class="callout-title">If Developing Gridcraft Again (Future Improvements)</span>
            1) Move SQLite to a managed edge database (like Turso/libSQL or PostgreSQL) so collaboration metadata persists seamlessly across cold starts in multi-region serverless deployments.<br>
            2) Add WebSockets / CRDTs for real-time multiplayer pixel canvas co-editing.<br>
            3) Store diffs/patches instead of full grid snapshots in the 15-step Undo/Redo stack to cut memory usage by ~90%.
          </div>
        `,
        flashcards: [
          {
            q: "In Gridcraft, why did you store artworks in the user's GitHub repo while keeping Issues/PRs in SQLite?",
            a: "Storing artwork JSONs in a user-owned 'gridcraft-artworks' GitHub repo gives creators data ownership, commit history, and branch workflows with zero blob-storage cost. Keeping Gridcraft Issues/PRs/reviews in SQLite keeps art collaboration workflows clean and independent from developer GitHub Issues."
          },
          {
            q: "How does Gridcraft prevent stale overwrites when saving artwork to GitHub?",
            a: "It uses SHA-checked saves (optimistic concurrency control). Every file update passes the expected Git blob SHA; if the remote file's SHA has changed, GitHub rejects the stale write (409 Conflict) so recent edits aren't silently clobbered."
          }
        ]
      },
      {
        id: "proj-envguard",
        title: "Project 2: Envguard — Zero-Boilerplate Env Validator, CLI Scanner & Dev UI",
        subtitle: "Node.js, JavaScript, Static Code Analysis, AST/Regex Parsing & npm (1.6k+ downloads)",
        content: `
          <div class="concept-block">
            <h4>1. 30-Second Elevator Pitch (Aligned to Resume)</h4>
            <p>
              "Envguard (<code>@rohansm14/envguard</code>) is a zero-dependency Node.js library and CLI tool published on npm with 1,600+ downloads. 
              In Node apps, missing or string-typed environment variables (like <code>PORT="3000"</code> or <code>DEBUG="false"</code> being truthy) often cause silent runtime bugs late in execution. 
              Envguard solves this in three ways: 1) Fail-fast startup schema validation and automatic type coercion (<code>guard()</code> and zero-schema <code>inferEnv()</code>), 2) A CLI static scanner (<code>npx envguard</code>) that parses source files to find unused, missing, or invalid env variables, and 3) A real-time local dev dashboard (<code>npx envguard dev-ui</code>)."
            </p>
          </div>
          <div class="concept-block">
            <h4>2. Core Engineering & Design Decisions</h4>
            <ul class="concept-list">
              <li><strong>Zero Dependencies:</strong> Built purely on native Node.js modules (<code>fs</code>, <code>path</code>, <code>http</code>, <code>node:test</code>) so installing Envguard never bloats a project's <code>node_modules</code> or introduces supply-chain vulnerabilities.</li>
              <li><strong>Aggregated Fail-Fast Reporting:</strong> Instead of throwing on the <em>first</em> missing variable (forcing developers to restart 5 times to find 5 missing keys), <code>guard()</code> collects all schema violations and throws one combined, readable error report at startup.</li>
              <li><strong>Deep Source Code Scanner:</strong> Traverses project files to detect all three JavaScript/TypeScript access patterns:
                <ul>
                  <li>Dot notation & optional chaining: <code>process.env.API_KEY</code>, <code>process.env?.API_KEY</code></li>
                  <li>Bracket notation: <code>process.env['API_KEY']</code></li>
                  <li>Object destructuring: <code>const { PORT, DB_URL } = process.env</code></li>
                </ul>
              </li>
              <li><strong>Real-Time Dev Dashboard (<code>dev-ui</code>):</strong> Spins up a local HTTP server at <code>localhost:3000</code> with live polling to visualize <code>&check;</code> valid, <code>&#9888;</code> unused, and <code>&#10007;</code> missing/type-mismatched variables against <code>env.schema.js</code>.</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>3. Technical Challenges & Solutions</h4>
            <ul class="concept-list">
              <li><strong>Challenge 1 — False Positives in Static Code Scanning:</strong> Naive regex matching picks up commented-out <code>// process.env.OLD_KEY</code> or string literals. <em>Solution:</em> Built robust parsing that strips single/multi-line comments and handles quoted keys accurately, backed by a comprehensive Node test suite covering validation, inference, scanning, and parsing.</li>
              <li><strong>Challenge 2 — Boolean Type Coercion Edge Cases:</strong> In JavaScript, <code>Boolean("false")</code> evaluates to <code>true</code>. <em>Solution:</em> Implemented explicit string-to-boolean parsing (<code>"true"/"1" &rarr; true</code>, <code>"false"/"0" &rarr; false</code>) and strict numeric/minLength checks.</li>
            </ul>
          </div>
          <div class="callout tip">
            <span class="callout-title">If Developing Envguard Again (Future Improvements)</span>
            1) Upgrade static scanning from regex-based parsing to a lightweight AST parser (like Acorn) to also track aliased references (e.g., <code>const env = process.env; env.SECRET</code>).<br>
            2) Generate automatic TypeScript <code>env.d.ts</code> declarations from <code>env.schema.js</code> so developers get autocomplete on <code>process.env</code>.<br>
            3) Replace HTTP polling in <code>dev-ui</code> with Server-Sent Events (SSE) + <code>fs.watch</code> for instant push updates without periodic polling.
          </div>
        `,
        flashcards: [
          {
            q: "Why does Envguard report all missing/invalid environment variables in one combined error instead of throwing immediately on the first one?",
            a: "Failing on the first variable forces developers to fix one key, restart the app/CI pipeline, hit the next missing key, and repeat. Aggregating all validation failures into one clear error lets developers fix the entire .env file in a single pass."
          },
          {
            q: "What three JavaScript patterns does Envguard's CLI scanner detect across a codebase?",
            a: "1) Dot notation & optional chaining (process.env.VAR, process.env?.VAR), 2) Bracket notation (process.env['VAR']), and 3) Destructuring assignments (const { VAR } = process.env)."
          }
        ]
      },
      {
        id: "proj-behavioral-pitch",
        title: "Interview Delivery: Internship, Open Source & Cross-Question Cheat Sheet",
        subtitle: "Prodigy Infotech internship, EduLinkUp SOC'26 (14th place, 42 PRs), and behavioral framing",
        content: `
          <div class="concept-block">
            <h4>1. How to Frame Your Experience & Open-Source Impact</h4>
            <ul class="concept-list">
              <li><strong>Prodigy Infotech Internship (July–Aug 2026):</strong> Emphasize shipping 5 cross-device responsive web apps and authoring a technical evaluation report on React + Express.js that directly guided team tech-stack decisions.</li>
              <li><strong>Open Source Leadership (Gridcraft + EduLinkUp SOC'26):</strong> Highlight both sides of open source—as a <em>maintainer</em> (reviewing/merging outside PRs, writing <code>CONTRIBUTING.md</code>, <code>AUDIT.md</code>, and managing releases up to v4.0.0 on Gridcraft) and as a <em>contributor</em> (ranking 14th with 42 merged PRs across 10+ repositories).</li>
            </ul>
          </div>
          <div class="concept-block">
            <h4>2. High-Probability Interview Cross-Questions</h4>
            <ul class="concept-list">
              <li><strong>"Walk me through your individual contribution on Gridcraft."</strong> &rarr; Focus on designing the end-to-end architecture: the React pixel grid engine, GitHub App OAuth flow, SHA-checked JSON persistence in <code>gridcraft-artworks</code>, SQLite collaboration schema, and maintaining code quality while merging external contributor PRs.</li>
              <li><strong>"How did you validate that Envguard works reliably?"</strong> &rarr; Point to your automated test suite (<code>tests/</code> and <code>scan-test.js</code>) testing schema coercion, <code>inferEnv()</code> heuristics, comment/quote edge cases in the scanner, and real user feedback from 1.6k+ npm downloads.</li>
            </ul>
          </div>
        `,
        flashcards: [
          {
            q: "How do you summarize your technical profile in 45 seconds at the start of an interview?",
            a: "I'm a third-year CSE undergrad at BMSCE (9.68 CGPA) focused on full-stack JavaScript/TypeScript engineering. I've built and shipped production open-source tools—including Gridcraft, a full-stack React/Express/SQLite pixel art workspace backed by GitHub OAuth storage, and Envguard, a zero-dependency env validator and CLI scanner on npm with 1,600+ downloads—alongside merging 42+ open-source PRs across 10+ projects."
          }
        ]
      }
    ]
  }
];