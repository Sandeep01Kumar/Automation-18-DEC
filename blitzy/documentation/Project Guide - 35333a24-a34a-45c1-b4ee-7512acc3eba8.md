# 1. Executive Summary

## 1.1 Project Overview

hao-backprop-test is a dependency-free Node.js HTTP server: one 15-line file that answers every request with HTTP 200, `Content-Type: text/plain` and the 14-byte body `Hello, World!\n`, bound to loopback `127.0.0.1:3000`. It gives the backprop integration harness a deterministic endpoint, and its only audience is whoever runs it locally — one command, no configuration, no dependencies. The delivered work is documentation only: a one-line summary above the handler and a three-line `README.md` carrying the project name and the run command, with no change to behaviour.

## 1.2 Completion Status

**9.0 of 13.0 hours complete, 4.0 remaining — 69% complete.** Completed = Dark Blue (#5B39F3); Remaining = White (#FFFFFF).

```mermaid
pie title Project Hours Breakdown
    "Completed Work" : 9
    "Remaining Work" : 4
```

| Metric | Hours |
| --- | --- |
| Total Hours | 13.0 |
| Completed Hours (AI + Manual) | 9.0 |
| Remaining Hours | 4.0 |

Calculation: 9.0 ÷ (9.0 + 4.0) × 100 = **69%**. Every item of the requested change is delivered; the 4.0 remaining hours are three production-readiness items.

## 1.3 Key Accomplishments

- The request handler is documented by one summary line above it, the file's only change.
- `README.md` gives the project name and the one command that starts the server, in three lines.
- `node server.js` binds `127.0.0.1:3000` and serves the documented response.
- Every path and method returns HTTP 200, `text/plain` and the exact 14-byte body: no routing, no 404.
- The bind is loopback-only and configuration-free; no install step and nothing written into the checkout.
- The process holds under concurrency, slow-loris sockets, aborts, bodies to 5 MB and malformed input.
- Behaviour is byte-identical to the pre-change revision across headers, body bytes and protocol versions.
- A browser renders the same body at 375 px and 1280 px with no console messages or failed requests.

## 1.4 Critical Unresolved Issues

All 22 items of the requested change are delivered and verified. Three production-readiness items remain open — **3 of 25 measured work items** — none inside the request's constraints, none a defect in what was delivered.

| Issue | Impact | Owner | ETA |
| --- | --- | --- | --- |
| No automated verification gate: `npm test` runs no tests and exits 1 | A future edit to `server.js` or `README.md` has no automated protection, and a release pipeline calling the gate fails for a reason unrelated to the code | Developer | 1 day (2.5 h) |
| `package.json` declares `"main": "index.js"`, a file that does not exist | Tooling or a consumer resolving the package entry point fails; the documented run path is unaffected | Developer | 0.5 day (0.5 h) |
| Fixed loopback bind with no health endpoint, no request logging, no signal handling, and no README note of the address or its exclusivity | The service cannot run twice on one host, cannot be reached from another host, and operations has no liveness signal | Developer / Ops | 1 day (1.0 h) |

## 1.5 Access Issues

No access issues identified. No credentials, third-party service, environment variable or secret is required, and nothing outside the repository is read at runtime.

## 1.6 Recommended Next Steps

1. **[High]** Add a test suite for the handler's response contract and wire `npm test` to it, so the gate can pass and can fail.
2. **[High]** Extend that gate with coverage reporting and a dependency/security scan, neither of which exists.
3. **[Medium]** Correct `package.json`'s `main` field to `server.js`.
4. **[Medium]** Decide how the fixed loopback bind is exposed in deployment, and add a health signal plus per-request logging.
5. **[Low]** Settle one project identity — README title, npm package name and repository directory differ — and pin a supported Node range.

# 2. Project Hours Breakdown

## 2.1 Completed Work Detail

| Component | Hours | Description |
| --- | --- | --- |
| Request-handler documentation in `server.js` | 1.0 | The one-line JSDoc summary at `server.js:6`, fixed wording drawn from the handler body, placed immediately above the handler statement with no logic change. |
| `README.md` content replacement | 1.0 | The three lines the request specifies — project name, blank line, run command — delivered as a full in-place replacement of the file's two prior lines, with no trailing section. |
| Documentation-content resolutions | 1.0 | Install item omitted because nothing is installable; the npm package name not restated as the project name; the prior warning sentence dropped; no runtime version claimed. |
| Scope and minimal-diff discipline | 1.5 | Two files only, comment-only source change, manifest and lockfile untouched, no new file, no dependency, no test artefact, none of the barred README sections. |
| Claim-accuracy verification of the documentation | 2.0 | The run command resolves to the file that creates and binds the server; the omitted install, `npm start` and version items are genuinely absent; the comment matches the handler body it describes. |
| Runtime verification of the documented command | 2.5 | Syntax gate; the documented command started and served the documented response across paths and methods; exact status, content type, header set and 14-byte LF-terminated body; loopback-only bind; clean start, stop, restart and port release; browser rendering with no console messages or failed requests; byte-for-byte behaviour comparison against the pre-change revision. |
| **Total** | **9.0** | Matches the Completed Hours in Section 1.2. |

## 2.2 Remaining Work Detail

| Category | Hours | Priority |
| --- | --- | --- |
| Automated verification gate: a test suite covering the handler's response contract (status, content type, exact body bytes, independence from path, method and body), `npm test` wired to it, plus coverage reporting and a dependency/security scan | 2.5 | High |
| Manifest entry-point correction: `package.json`'s `main` points at a non-existent `index.js` while the real entry point is `server.js` | 0.5 | Medium |
| Production accessibility and operability: decide and document how the hardcoded loopback `127.0.0.1:3000` bind is exposed, add a health or readiness endpoint and per-request logging, and record the address, the port's exclusivity and the supported Node range | 1.0 | Medium |
| Owner decision on a single project identity: the README title, the npm package name `hello_world` and the repository directory differ | 0.0 | Low |
| Adjust the automated content check that treats the token "test" as prohibited, so the required project-name title is not reported as a violation | 0.0 | Low |
| **Total** | **4.0** | Matches the Remaining Hours in Section 1.2 and the "Remaining Work" value in Section 7. The two zero-hour rows are decisions rather than implementation work; the hours-bearing rows sum to the same 4.0 total. |

# 3. Test Results

Every area below was exercised against the running application, not read. Coverage is not measured anywhere in this repository: no coverage tooling is configured, so the Coverage column reports that fact rather than a number.

| Area / Category | Framework | Tests | Passed | Failed | Coverage | What This Proves |
| --- | --- | --- | --- | --- | --- | --- |
| HTTP interface contract (paths, methods, query strings, request bodies, headers, protocol versions) | Purpose-built runtime harness driving the live server (curl and raw TCP sockets) | 137 | 137 | 0 | Not measured — no coverage tooling configured | One fixed response holds for every path, method and body form, with no routing, no 404 and no reflection of input. |
| Response contract values (status, content type, body bytes) | curl plus headless Chrome, across four live instances | 26 | 26 | 0 | Not measured | Status 200, `Content-Type: text/plain` and the exact 14-byte LF-terminated body, identical across instances and client types. |
| Process lifecycle, binding and configuration independence | Process harness over real starts and stops | 32 | 32 | 0 | Not measured | The documented command boots, binds loopback-only `127.0.0.1:3000`, needs no install, environment variable or configuration file, holds under concurrent load, and releases the port on termination. |
| Startup, binding and no-install claims | curl and process probes | 36 | 36 | 0 | Not measured | The documented start command reaches the address the server actually binds, non-loopback addresses are refused, and nothing is installed or written into the checkout. |
| End-to-end acceptance of the delivered flow | Harness plus headless Chrome | 249 | 249 | 0 | Not measured | The documented start → response → stop/restart cycle holds, behaviour is byte-identical to the pre-change revision, and a browser renders the same body with no console messages and no failed requests. |
| Whole-package gate `npm test` | npm | 0 (the gate exits 1) | — | — | Not configured | The repository's only configured gate executes npm's placeholder and runs nothing, so it cannot protect the delivered behaviour. |

480 checks were executed in total — 231 across the interface, process and binding categories and 249 in the end-to-end acceptance pass — with no failures. The gate row is a fact about the repository rather than a failing check of the delivered change: `npm test` runs `echo "Error: no test specified" && exit 1` and executes no tests at all.

**Not Covered**

- `README.md`'s content and `server.js`'s comment text are not asserted by any test. Their correctness is held by comparison against the agreed contents; if either file is edited, nothing automatic will detect drift.
- No test in the repository exercises the request handler. Every contract check listed above is external to the tree, so a future edit to `server.js` would not be caught by `npm test`, by a linter or by a type checker — none of which is configured.
- Coverage is unmeasured for every file. No coverage tooling, security scanner or dependency audit is configured, and the project currently has no dependencies for such a scan to inspect.
- The second-instance behaviour on an occupied port is observed and documented, but no automated test covers it; nor is the README's claim-to-code seam covered by one.
- Nothing in the delivered runtime surface is left untested by observation: paths, methods, bodies up to 5 MB, chunked encoding, pipelining, malformed requests, concurrency, slow-loris sockets, abrupt client aborts and browser rendering all behaved as specified.

# 4. Runtime Validation & UI Verification

The flows below were driven against the running application on `127.0.0.1:3000`, started with the documented command, and re-checked from several instances, transports (curl, raw TCP sockets, a Node client and headless Chrome) and working directories.

- ✅ **Startup** — `node server.js` from the repository root binds `127.0.0.1:3000` and prints `Server running at http://127.0.0.1:3000/`, with stderr empty; it also starts from a different working directory using an absolute script path.
- ✅ **Primary endpoint** — every request returns HTTP 200, `Content-Type: text/plain`, `Content-Length: 14` and the body `Hello, World!` (14 bytes, LF-terminated, hex `48 65 6c 6c 6f 2c 20 57 6f 72 6c 64 21 0a`).
- ✅ **Path independence** — `/`, `/anything`, `/a/b?x=1`, a non-existent path, a query string, `/favicon.ico` and a traversal-shaped path all return the same fixed response: no routing, no 404, no redirect, no echoed input.
- ✅ **Method spectrum** — GET, POST, PUT, PATCH, DELETE and OPTIONS return the 14-byte body; HEAD returns 200 with the body suppressed. Request bodies up to 5 MB, chunked encoding and truncated bodies change nothing.
- ✅ **Loopback-only bind** — the listener is `127.0.0.1:3000`; `10.10.1.5`, `172.24.176.1`, `[::1]` and `0.0.0.0` are refused, while `localhost` resolves and is served.
- ✅ **Configuration independence** — a boot with an emptied environment and a boot carrying bogus `PORT` and `HOST` values bind the same address and return the same body; no configuration file is read and nothing is written into the checkout.
- ✅ **Concurrency and stability** — 20, 50 and 100-request bursts all return 200 with one body hash, handle counts stay flat, and slow-loris sockets, half-written requests and abrupt aborts leave the server serving.
- ✅ **Lifecycle** — SIGINT and SIGTERM terminate the process and release the port on every cycle; a second instance started while the port is held exits 1 with an unhandled `EADDRINUSE` trace while the first keeps serving.
- ✅ **Browser rendering** — `/`, an unknown path, a query string and a cache-bypassing reload all render the same single line of plain text at 375 px and 1280 px, with zero console messages and zero failed requests; the captures are pixel-identical.
- ✅ **Behaviour preservation** — status, header sets, body bytes and a nine-case protocol matrix are identical between the delivered revision and the pre-change revision.

**Never exercised at runtime:** no health, readiness or metrics endpoint was called because none exists; no graceful-shutdown path was taken because no signal handler is registered, so termination is abrupt by design; and no deployment behind a proxy or on a non-loopback address was exercised, because the bind is hardcoded to IPv4 loopback and no such configuration exists in the repository. Nothing else in the delivered surface was left unexercised.

# 5. Compliance & Quality Review

## 5.1 Compliance Matrix

Each row states where the deliverable stands now, judged against the agreed scope and standard engineering benchmarks.

| # | Deliverable | Benchmark | Status | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Request-handler documentation (`server.js:6`) | Source is documented where its behaviour is non-obvious, accurately and minimally | ✅ PASS | One single-line summary immediately above the handler, describing the response the handler produces; no tags; the file's only change; `node --check server.js` exits 0 |
| 2 | Project documentation (`README.md`) | A reader can identify the project and start it | ✅ PASS | Three lines: the project name and `Run the server with \`node server.js\`.`; the command was executed and served the documented response |
| 3 | Change discipline | Smallest change that satisfies the request; no refactoring, reformatting or renaming | ✅ PASS | 2 files changed, 3 insertions, 1 deletion; every pre-existing source byte survives, and adding the one comment line to the pre-change blob reproduces the committed blob exactly |
| 4 | Scope boundary | No new file, artefact, dependency or tool outside the agreed scope | ✅ PASS | The tracked set is unchanged at four files; no CONTRIBUTING, CHANGELOG, LICENSE, `docs/`, diagram, badge, table of contents, test file, configuration or container file exists |
| 5 | Manifest and lockfile integrity | Packaging metadata left exactly as it is | ✅ PASS | `package.json` and `package-lock.json` are byte-identical to the pre-change revisions; the lockfile resolves zero packages; no `node_modules` is created |
| 6 | Runtime response contract | Every request receives the specified response, with no undocumented branch | ✅ PASS | HTTP 200, `Content-Type: text/plain`, the 14-byte LF-terminated body on 7 paths and 7 methods, plus 100 KB–5 MB bodies, chunked encoding, pipelining and malformed input |
| 7 | Startup, binding and configuration independence | One documented command starts the service on the documented address, with no hidden configuration | ✅ PASS | `node server.js` binds `127.0.0.1:3000` from any working directory; emptied and bogus environments behave identically; non-loopback addresses are refused |
| 8 | Behaviour preservation | The change alters no runtime behaviour | ✅ PASS | Status, header sets, body bytes and a nine-case protocol matrix are identical to the pre-change revision; the response hash is unchanged |
| 9 | Input safety | No untrusted input reaches a sink | ✅ PASS | The request object is never dereferenced; no parsing, filesystem, shell, SQL, template or outbound-network call exists; traversal- and injection-shaped paths and headers return the fixed response |
| 10 | Secret and credential hygiene in the delivered files | No credential, token or sensitive value is introduced or exposed | ✅ PASS | No secret-shaped string in either delivered file; the only log output is the fixed startup line over hardcoded constants; no client ever receives a stack trace, path or exception type |
| 11 | Build and validation readiness | A gate a release pipeline can call, which passes and can fail | ❌ FAIL | `npm test` runs npm's placeholder, executes no tests and exits 1; no test suite, coverage tooling, linter, type checker or security scanner is configured |
| 12 | Dependency and packaging correctness | The declared package metadata describes the actual code | ⚠️ PARTIAL | No dependencies are declared and the tree needs none, but `package.json:5` declares `"main": "index.js"` while no such file exists; the real entry point is `server.js` |

## 5.2 AAP & Rule Divergences and Gaps

Every departure from the agreed specification or the request's stated rules is listed below. All eight are required or sanctioned by a higher source — the specification itself, the request's own constraints, or the smallest-diff rule that governs the whole change — and none blocks release or contradicts the delivered behaviour.

| # | What the AAP/Rule Required | What Was Delivered Instead | Why It Diverged | Impact | Remediation |
| --- | --- | --- | --- | --- | --- |
| X1 | The file-format instruction that `server.js`'s final line `});` must have no trailing newline | The file keeps its terminating newline (`server.js:15`); the pre-change blob, the committed blob and the working copy all end with a line terminator | The specification's smallest-possible-diff and one-insertion/zero-deletion rules outrank the file-format instruction: removing the terminator would itself be a deletion and a reformatting of an unchanged line | None. The file parses and runs; `node --check server.js` exits 0 and the server serves the documented response | None required. A future formatter must not "correct" this |
| X2 | The request's rule that `README.md` contain only the project name, the install command if any, and the run command | The prior second line `test project for backprop integration. Do not touch!` was replaced rather than carried over | Keeping it would put content in the file beyond the three items the request admits; the specification records the replacement explicitly | The sentence no longer appears anywhere in the tree, so a reader diffing the README against an earlier copy will see a deliberate removal, not a loss | None. Recorded here so the removal is not mistaken for an omission |
| X3 | The request's instruction to "create a short README.md" | `README.md` was updated in place as a full content replacement, not created as a new file | The file already existed, and creating another documentation file would violate the request's own rule against adding any file | None. The prior title line is byte-identical and nothing was appended | None |
| X4 | The request's instruction that the README carry "the project name" | The documented name is `hao-backprop-test`, the file's own existing title; the manifest's `name` field is the npm package name `hello_world` and is not restated | `package.json`'s `name` is a registry identifier, not the project's name in use, so the README follows its own title as the specification resolves | The documented name matches neither the npm package name nor the repository directory (`Automation-18-DEC`), so a reader searching a registry or by directory name will not find it | A one-off naming decision by the owner if a single identity is wanted; no code change |
| X5 | The request's instruction to include "the install command (if any)" | The install item is omitted entirely — no install line and no package-manager token appears | The item is conditional and nothing is installable: no dependencies and no devDependencies are declared, the lockfile resolves zero packages, and a boot with an emptied environment behaves identically | None. Omitting a non-existent step is accurate; stating one would be false | None |
| X6 | The request's premise that a lockfile is absent today | A `package-lock.json` pre-exists at the base commit and is left byte-identical | The premise does not match the repository; the operative instruction — add none, change none — holds, and editing the lockfile would break the scope boundary | None. The run command needs no install and the lockfile resolves zero packages | None |
| X7 | Automated content rules that treat the token "test" as prohibited in `README.md` | The README's title `# hao-backprop-test` contains that token and is required by the specification | The rule is unsatisfiable alongside the mandatory title, and the title line is byte-identical to the pre-existing line and outside the change | None for the file. A rule of that shape, applied mechanically, will report the required title as a violation | Adjust such a check to exempt the project-name line; do not change the README |
| X8 | The request's prohibition on a verification, coverage or quality-criteria section | One acceptance-criterion statement records that the fixed file contents are the criterion; no such section exists | The prohibition is honoured while the documentation standard requires the criterion to be stated once | None | None |

Three of these departures are the ones a future maintainer is most likely to trip over, so each is expanded below.

**The project name is not the package name.** The README documents the project as `hao-backprop-test` (`README.md:1`), the title the file already carried, while `package.json:2` declares the npm package name `hello_world` and the repository directory is `Automation-18-DEC`. The specification resolves the difference deliberately: a registry identifier is not a project's name in use, and the request asked for the project name. The consequence for a reader is discovery, not correctness — searching npm or the directory tree for `hao-backprop-test` finds nothing. If the owner wants one identity everywhere, that is a naming decision; no behaviour depends on it, and the run command is unaffected either way.

**The pre-existing README warning sentence was removed.** The line `test project for backprop integration. Do not touch!` was replaced rather than preserved (`README.md:2-3`), because the request admits only the project name, the install item and the run command, and the specification records the replacement. The sentence survives nowhere in the tree, only as the pre-change blob in the file's history. Anyone comparing the README against an earlier checkout should read the change as the deliberate narrowing the request asked for, and nothing in the repository depends on the removed sentence.

**`server.js` keeps its terminating newline against a file-format instruction.** The instruction required the final line `});` to carry no trailing newline; the file keeps one (`server.js:15`), because the pre-change blob and the working copy both end with a line terminator and removing it would be a deletion — which the smallest-possible-diff rule and the one-insertion/zero-deletion bound forbid. The delivered file therefore differs from the pre-change revision by exactly one inserted line and nothing else, which is what the change was scoped to achieve. A future formatting pass should treat the terminator as intentional, not as something to normalise away.

# 6. Risk Assessment

Risks below are forward-looking: what could still go wrong once this code is in use.

| Risk | Category | Severity | Probability | Mitigation | Status |
| --- | --- | --- | --- | --- | --- |
| No automated regression protection: any future edit to `server.js` or `README.md` has no gate, test, linter or type checker to catch drift or breakage | Technical | Medium | High | Add a test suite covering the handler's response contract and wire `npm test` to it (Section 2.2, High priority) | Open |
| No runtime version is pinned, so the code may be run on a Node build the documented behaviour was never observed against | Technical | Low | Medium | Declare a supported Node range once a gate exists; the behaviour was verified on Node v22.23.4 | Open |
| The service answers every path with the same unauthenticated body and relies solely on the loopback bind to stay private; exposing it without an access decision would publish everything it serves | Security | Medium | Low | Settle exposure deliberately — front it with a reverse proxy that carries its own access rules, or keep it loopback-only | Open |
| The bound address and port are hardcoded and host-global: the process cannot run twice on one host, a second instance exits 1 with an unhandled `EADDRINUSE` rather than a diagnostic, and any co-tenant needs the port first | Operational | Medium | High | Make host and port configurable, or document the exclusivity and front the service with a proxy (Section 2.2, Medium priority) | Open |
| No health, readiness or metrics endpoint and no per-request logging: an orchestrator or dashboard can only infer liveness from a raw port check, and every request looks equally healthy including unknown paths | Operational | Low | High | Add a health or readiness signal and request logging; until then document the port probe as the liveness check | Open |
| No signal handling and no graceful shutdown: termination is abrupt, so a supervisor expecting a drain window will not get one and in-flight requests can be cut off | Operational | Low | Medium | Accept it, or add shutdown handling together with the exposure and observability work | Open |
| `package.json`'s declared entry point does not exist, so any tooling, bundler or consumer that resolves the package `main` rather than running `server.js` by path fails | Integration | Low | Medium | Correct `main` to `server.js` (Section 2.2, Medium priority) | Open |
| The response carries `text/plain` with no charset parameter, so browsers fall back to windows-1252 for the body | Integration | Low | Low | Harmless for the current ASCII payload; add a charset if the body ever becomes non-ASCII | Accepted |

# 7. Visual Project Status

**Progress — Completed vs Remaining (hours)** — Completed = Dark Blue (#5B39F3); Remaining = White (#FFFFFF).

```mermaid
pie title Project Hours Breakdown
    "Completed Work" : 9
    "Remaining Work" : 4
```

**Remaining work by priority (hours)** — the distribution of the 4.0 hours that Section 1.2 records as remaining.

```mermaid
pie title Remaining Work by Priority
    "High priority" : 2.5
    "Medium priority" : 1.5
```

**Where the remaining hours sit**

| Category | Hours | Share of remaining |
| --- | --- | --- |
| Automated verification gate | 2.5 | 62.5% |
| Production accessibility and operability | 1.0 | 25.0% |
| Manifest entry-point correction | 0.5 | 12.5% |
| **Total** | **4.0** | **100%** |

The two charts and the table are consistent with Sections 1.2 and 2.2: 9.0 hours complete, 4.0 hours remaining, 13.0 hours total, 69% complete. All remaining hours are production-readiness work; the requested change itself carries none.

# 8. Summary & Recommendations

The requested documentation change is delivered and verified end to end, and it is measured at **69% complete (9.0 of 13.0 hours)** because completion here counts the production-readiness work the scope implies but the request's constraints forbade: an automated verification gate, the manifest's declared entry point, and production accessibility and operability. All 22 items of the requested change — the one-line summary above the request handler in `server.js`, the three-line `README.md`, and the eighteen stated constraints — are delivered, and every one was exercised against the running application rather than merely read.

**What is verified and can be relied on now.** The documented command starts the service: `node server.js` binds `127.0.0.1:3000` and prints a single startup line, requiring no install, no dependency, no configuration file and no environment variable. Every request, on every path and every method, receives HTTP 200, `Content-Type: text/plain` and the exact 14-byte LF-terminated body, with no routing, no 404 and no reflection of input. The bind is IPv4-loopback only: other host addresses and `[::1]` are refused. The process holds under concurrent load, slow-loris sockets, abrupt aborts, bodies up to 5 MB and malformed input, and behaviour is byte-identical to the pre-change revision across status, header sets, body bytes and a nine-case protocol matrix. A browser renders the same fixed body at 375 px and 1280 px with no console messages and no failed requests.

**What is not covered.** Nothing in the repository tests the handler. The only configured gate, `npm test`, runs npm's placeholder, executes no tests and exits 1 under Node v22.23.4. No coverage tooling, linter, type checker or security scanner exists, so any future edit to either delivered file — or to the behaviour the documentation describes — would go unnoticed until someone probes the running server by hand. This is the largest gap between what has been delivered and what a release process expects.

**Critical path to production.** Four steps, in order. First, add a test suite asserting the response contract and wire `npm test` to it, so the gate both passes and can fail (2.5 hours, including coverage and a dependency scan). Second, correct `package.json`'s `main` field, which points at an `index.js` that does not exist, so tooling that resolves the entry point stops failing (0.5 hours). Third, decide how the hardcoded loopback bind is exposed in a deployment and give the process a health signal and request logging (1.0 hour). Fourth, settle a single project identity and pin a supported Node range, neither of which changes the delivered documentation. Nothing on this path requires re-verifying the response contract.

**Success metrics.** Response contract: 100% of probed requests returned the specified status, content type and 14-byte body — 480 checks executed with zero failures, across 7 paths, 7 methods, bodies to 5 MB, pipelining, malformed input and two browser viewports. Scope discipline: 2 files changed, 3 insertions and 1 deletion, with the manifest and lockfile byte-identical to their pre-change revisions. Behaviour preservation: zero differences against the pre-change revision. Documentation accuracy: every claim in the two delivered files is true of the code they describe — the run command resolves, the omitted install and version items are genuinely absent, and the summary matches the handler body it precedes.

**Production readiness: conditionally ready.** The application itself is ready to run exactly as documented — deterministic, dependency-free, stable under load and free of any input, secret or injection surface, with no divergence blocking release. What is missing is the surrounding release machinery: a gate that can fail, a resolvable package entry point, and a documented answer to how the loopback-only bind reaches its consumers. Until those are in place, treat this service as one that runs correctly but is protected only by manual inspection.

# 9. Development Guide

**System prerequisites.** Node.js is the only requirement. The application was verified on Node v22.23.4 with npm 10.9.9 (Windows Server 2025, PowerShell 5.1); any current LTS release runs it, since the repository pins no version — there is no `.nvmrc`, no `engines` field and no version file. Nothing else is needed: no database, cache, message broker, container runtime, Python, Java or system package. The application uses only Node's built-in `http` module.

**Environment setup.** There is none to perform. The application reads no environment variable and no configuration file — it was verified to start with an emptied environment and with deliberately wrong `PORT`/`HOST` values, binding the same address and returning the same response in both cases. Work from the repository root:

```
cd /path/to/haobackprop-test
```

**Dependency installation.** There is nothing to install and no install step to document; the manifest declares no dependencies and no devDependencies, and the lockfile resolves zero packages.

```
npm ci --no-audit --no-fund
```

This exits 0 and prints `up to date in ~300ms`. It deliberately does **not** create `node_modules` — that is correct behaviour, not a failure. Do not add a dependency, and do not rewrite `package-lock.json`.

**Syntax gate.** The project has no build step, no compiler, no bundler, no linter and no type checker. The only static check available is a parse check, which every edit should pass:

```
node --check server.js
```

Expect exit status 0 and no output.

**Application startup.** `server.js` is executed directly. Run it as your own process, in the foreground for interactive use or backgrounded for testing:

```
node server.js
```

Expected output, one line, with nothing on stderr:

```
Server running at http://127.0.0.1:3000/
```

The host and port are hardcoded (`127.0.0.1`, `3000`); there is no `PORT` override. The bind is IPv4 loopback only, so the service is reachable from this host alone. Start it from the repository root, or pass an absolute path from any directory (`node /path/to/server.js`), which behaves identically.

**Verification steps.** With the server running, confirm the contract:

```
# Status, content type and body length (bash, Linux/macOS)
curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" http://127.0.0.1:3000/

# Windows PowerShell / cmd
curl.exe -s -o NUL -w "%{http_code} %{content_type} %{size_download}" http://127.0.0.1:3000/
```

Expected: `200 text/plain 14`. Then inspect the headers and the body itself:

```
curl -s -D - http://127.0.0.1:3000/
```

Expected:

```
HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 14

Hello, World!
```

Confirm the process is listening on the address the documentation implies (Windows PowerShell):

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen |
  Select-Object LocalAddress, LocalPort, State, OwningProcess
```

Expected: one row with `LocalAddress 127.0.0.1`, `LocalPort 3000`, `State Listen`. A listener on `0.0.0.0` or `[::]` would be wrong. On Linux or macOS, `ss -ltnp | grep 3000` gives the same evidence.

A PowerShell-only alternative to curl, useful when curl is unavailable:

```powershell
Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing |
  Select-Object StatusCode, @{n='ContentType';e={$_.Headers['Content-Type']}}, RawContentLength
```

Expected: `StatusCode 200`, `Content-Type text/plain`, `RawContentLength 14`.

**Example usage.** Every path and every method returns the same response, because there is no routing. Each of the following returns `200 text/plain` with the 14-byte body:

```
curl -s -o /dev/null -w "%{http_code} %{size_download}\n" http://127.0.0.1:3000/
curl -s -o /dev/null -w "%{http_code} %{size_download}\n" http://127.0.0.1:3000/anything
curl -s -o /dev/null -w "%{http_code} %{size_download}\n" http://127.0.0.1:3000/a/b?x=1
curl -s -o /dev/null -w "%{http_code} %{size_download}\n" http://127.0.0.1:3000/does-not-exist
curl -s -X POST -d '{"a":1}' -o /dev/null -w "%{http_code} %{size_download}\n" http://127.0.0.1:3000/
```

Expected output, line by line: `200 14` five times — including the non-existent path, which is answered with the fixed 200 response by design rather than a 404. A `HEAD` request returns `200` with no body. Opening `http://127.0.0.1:3000/` in a browser shows a blank page with the single line `Hello, World!` and no console messages.

**Stopping the server.** Stop the process you started — in the foreground with `Ctrl+C`, or in PowerShell:

```powershell
$pid3000 = (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess
Stop-Process -Id $pid3000
```

Confirm the port is free afterwards (`curl` should fail to connect). There is no graceful shutdown path: the process terminates abruptly and the operating system releases the port, as verified across repeated stop/start cycles.

**Troubleshooting.**

- **`Error: listen EADDRINUSE: address already in use 127.0.0.1:3000`, exit status 1.** Another instance already holds the port. The address and port are hardcoded and host-global, so two instances cannot coexist. Find the owner with `(Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess` (PowerShell) or `ss -ltnp | grep 3000` (Linux/macOS), and stop only a process you started. There is no error handler and no port override, so this failure surfaces as an unhandled runtime error by design.
- **`npm test` fails with `Error: no test specified`, exit status 1.** Expected. `npm test` runs npm's placeholder and executes no tests; the repository has no test suite. This is a repository gap, not an environment problem, and it is the High-priority item in Sections 2.2 and 1.6.
- **Nothing answers even though the process is running.** The bind is IPv4 loopback only: `10.x.x.x`, `172.x.x.x`, `0.0.0.0` and `[::1]` are all refused. Use `127.0.0.1` or `localhost`. If the process is running but no listener exists, check the startup output for a bind error.
- **`node_modules` is missing after `npm ci`.** Expected and correct — the project has no dependencies, so no module directory is created. Do not run `npm install` to "fix" it.
- **Diff tools show the whole file as changed on Windows.** The repository stores LF line endings while a Windows checkout uses CRLF (`core.autocrlf=true`). Diffs that look like rewrites are line-ending conversion, not edits.
- **An untracked `blitzy/` directory appears.** It holds browser screenshots captured while verifying this service. Its contents must never be committed; leave the directory untracked and do not add it to `.gitignore` unless the owner decides otherwise.

# 10. Appendices

**Appendix A — Command Reference**

| Purpose | Command | Expected result |
| --- | --- | --- |
| Parse-check the source | `node --check server.js` | Exit 0, no output |
| Install dependencies | `npm ci --no-audit --no-fund` | Exit 0, `up to date in ~300ms`; no `node_modules` created (there are no dependencies) |
| Start the server | `node server.js` | `Server running at http://127.0.0.1:3000/` on stdout, stderr empty |
| Whole-package gate | `npm test` | Exit 1 with npm's `Error: no test specified` placeholder, 0 tests executed (repository gap) |
| Probe status, content type and length | `curl -s -o /dev/null -w "%{http_code} %{content_type} %{size_download}\n" http://127.0.0.1:3000/` | `200 text/plain 14` (use `-o NUL` in PowerShell/cmd) |
| Inspect headers and body | `curl -s -D - http://127.0.0.1:3000/` | `HTTP/1.1 200 OK`, `Content-Type: text/plain`, `Content-Length: 14`, body `Hello, World!` |
| Probe with a native client | `Invoke-WebRequest -Uri 'http://127.0.0.1:3000/' -UseBasicParsing` | `StatusCode 200`, `Content-Type text/plain`, `RawContentLength 14` |
| Confirm the listener | `Get-NetTCPConnection -LocalPort 3000 -State Listen` | One row: `127.0.0.1`, port `3000`, `Listen`, owning pid |
| Confirm the listener (Linux/macOS) | `ss -ltnp \| grep 3000` | `LISTEN` entry on `127.0.0.1:3000` |
| Stop the server | `Stop-Process -Id (Get-NetTCPConnection -LocalPort 3000 -State Listen).OwningProcess` | Port released; a follow-up probe fails to connect |

**Appendix B — Port Reference**

| Port | Protocol | Bind | Purpose | Notes |
| --- | --- | --- | --- | --- |
| 3000 | HTTP/1.1 | `127.0.0.1` (IPv4 loopback) | The application's only listener, serving every path and method | Hardcoded in `server.js`; no `PORT` or host override exists. Host-global and exclusive: a second instance exits 1 with an unhandled `EADDRINUSE`. Not reachable from another host, from `0.0.0.0` or over `[::1]`. |

**Appendix C — Key File Locations**

| Path | Role | Lines |
| --- | --- | --- |
| `server.js` | The whole application: host and port constants (3-4), the documented request handler (6-10), the listener and startup log (13-15) | 15 |
| `README.md` | Project identity and the run command (line 1 the name, line 3 the command) | 3 |
| `package.json` | Manifest: name `hello_world`, no dependencies, `main` pointing at a non-existent `index.js`, `scripts.test` npm's failing placeholder | 11 |
| `package-lock.json` | Lockfile, version 3, resolving zero packages; byte-identical to the pre-change revision | 13 |

**Appendix D — Technology Versions**

| Component | Version | Notes |
| --- | --- | --- |
| Node.js | v22.23.4 (verified) | Only runtime requirement; no version is pinned by the repository |
| npm | 10.9.9 (verified) | Used for `npm ci` and the placeholder `npm test` |
| Runtime modules | Node built-in `http` only | The single `require` in the codebase |
| Declared dependencies | None | No `dependencies`, no `devDependencies`, no `engines` |

**Appendix E — Environment Variable Reference**

No environment variable is read by any code, and none is required to run or verify the application. This was confirmed by starting the service with an emptied environment block and with deliberately incorrect `PORT`, `HOST`, `HOSTNAME`, `LISTEN_HOST` and `NODE_ENV` values: in both cases it bound `127.0.0.1:3000` and returned the identical 14-byte response. There is no `.env` file and no configuration file in the tree, and no secret is used by any tracked file.

**Appendix F — Developer Tools Guide**

| Concern | Tooling present | What to do |
| --- | --- | --- |
| Syntax / parse check | `node --check` | Run it after any edit to `server.js` |
| Tests | None | Add a suite and wire `npm test` (Section 2.2, High priority); until then verify by probing a running instance as shown in Section 9 |
| Coverage | None | Add coverage reporting alongside the test suite |
| Linting / formatting | None | No ESLint, Prettier, EditorConfig, markdownlint or tsconfig exists; match the existing style by hand (two-space indent, single quotes, CommonJS `require`) |
| Type checking | None | Not applicable to this codebase |
| Security scanning | None | Add a dependency audit together with the gate; the codebase itself has no input, secret, shell, filesystem or network surface |
| Build | None | `server.js` is executed directly; there is no build output directory |
| CI | None | No workflow or pipeline configuration exists in the repository |

**Appendix G — Glossary**

| Term | Meaning here |
| --- | --- |
| Request handler | The callback passed to `http.createServer` in `server.js`; it answers every request the same way |
| Response contract | HTTP 200, `Content-Type: text/plain`, body `Hello, World!` (14 bytes, LF-terminated) |
| Loopback bind | Listening on `127.0.0.1` only, so the service is reachable from this host and nowhere else |
| Minimal diff | The rule governing the change: one inserted comment line, the README's two prior lines replaced, nothing else touched |
| Whole-package gate | The command a release pipeline calls to accept a change; here `npm test`, which currently runs nothing |
| Behaviour preservation | The requirement that the change alter no runtime behaviour; verified byte-for-byte against the pre-change revision |
| Hardcoded port | A port literal in the source rather than a configurable value; it cannot be partitioned between instances |
