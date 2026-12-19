# BEKIUZ Project Portfolio

**Audit date:** 2026-11-25  
**Purpose:** one verified index for the BEKIUZ project ecosystem and the next practical work item for each active product.

## Operating rules

- Prefer the existing repository; do not create duplicate projects for the same product.
- Read and test before changing code. Keep changes small and reviewable.
- Keep secrets out of source files and commits.
- Keep the default mode read-only. Use a separate branch/PR for substantial code changes.
- Do not deploy, delete data, rotate secrets, publish external posts, or send user-facing messages without the owner's explicit approval.
- A successful GitHub commit or CI check does not prove that a production service is live.

## Priority queue

| Priority | Project / repository | Verified state | Next practical milestone |
|---:|---|---|---|
| 1 | **BEKIUZ AI Manager** — `bekiuz-ai_agnet` | Latest code commit `8af6f6d` (2026-11-18); CI and manual deploy workflow succeeded on that commit. The Worker plans tasks and delegates specialist steps, but does not yet modify repositories or run deployments. | Add GitHub App read-only repository inventory and sync project status; then introduce branch/patch/test/PR workflow with approval gates. |
| 2 | **JJK Cursed Arena** — `jjk-cursed-arena` | Latest commit `c5d035e` (2026-11-24). JavaScript validation and Pages artifact upload passed; the final Pages deployment failed because the deploy action reported zero artifacts. This is a deployment/API issue, not a JavaScript syntax failure. | With deployment approval, retry the Pages deployment; then work on rigged animations, character models, more curses and boss encounters. |
| 3 | **Bekiuz DubLab** — `bekiuz-dublab` | Latest commit `aca8ed5` (2026-11-21); Python checks and Docker image build checks passed. Studio currently replaces the original audio track, so music and background effects are lost. | Research and prototype speech/source separation so dialogue can be replaced while preserving music and effects; improve timing correction. |
| 4 | **BEKIUZ AI Workers** — `bekiuz-ai-workers` | Latest commit `fa97560` (2026-11-22), fixing Developer AI source-scan syntax. | Add regression tests for Worker actions used by Market AI and ClipForge, plus timeout, CORS and failure-fallback checks. |
| 5 | **BEKIUZ COMPANY** — `bekiuz-company` | Latest commit `e49cbbb` (2026-11-15), fixing the Workers AI function-tool schema. It remains a customer-facing platform, separate from the internal AI Manager. | Verify the customer lead/project-brief flow and define a protected handoff into AI Manager. |
| 6 | **ODIY IELTS** — `odiy-ai` | Latest commit `34293f8` (2026-11-10); GitHub Pages deployment succeeded on that commit. The repository still has an unchecked delivery checklist. | Run a complete learner-flow audit: Reading, Listening, Writing, Speaking, mock timer, feedback, progress and local fallback; update `TODO.md` only after verification. |
| 7 | **BEKIUZ BUILD** — `BEKIUZ_BUILD` | Latest commit `cf91e47` (2026-10-29); validation and Pages build succeeded. The project has a separate imported mirror repository. | Verify the AI Worker connection and decide which repository is canonical before syncing further changes. |
| 8 | **BEKIUZ Usta** — `BEKIUZ-Usta` | Code update `b0f67c8` (2026-11-24) subtracts door/window area; material calculator is present. README was refreshed on 2026-11-25. | Add saved house estimates and configurable local material prices; keep engineering limitations visible. |
| 9 | **BEKIUZ Market AI** — `BEKIUZ-Market-AI` | Code update `5696aef` (2026-11-24) connects listing generation to Workers AI; local fallback remains. README was refreshed on 2026-11-25. | Test each platform format and add photo-based product detail extraction without inventing product facts. |
| 10 | **KunAI** — `KunAI` | Code update `b07a258` (2026-11-24) improves sorting, overdue tracking and completed-task cleanup. README was refreshed on 2026-11-25. | Add safe task export/import and recurring tasks before considering cloud sync. |
| 11 | **MiniIsh 2.0** — `MiniIsh-2.0` | Code update `410a597` (2026-11-24) adds search, status and summary to the local task board. README was refreshed on 2026-11-25. | Design buyer/worker roles and a secure backend; the current prototype is not yet a multi-user marketplace. |
| 12 | **OvozAI** — `OvozAI` | Code update `0e167af` (2026-11-24) improves voice selection, speech controls and browser compatibility. README was refreshed on 2026-11-25. | Verify Uzbek voice availability across browsers and add explicit speech-rate/pause controls. |
| 13 | **BiznesOS** — `BiznesOS` | Code update `bede077` (2026-11-24) improves stock controls, low-stock alerts and validation. README was refreshed on 2026-11-25. | Add CSV reports, expense tracking and a clear backup path before multi-user accounts. |
| 14 | **ClipForge** — `ClipForge` | Code update `44164fa` (2026-11-24) connects Workers AI with an offline fallback. README was refreshed on 2026-11-25. | Add multi-variant scripts and a content calendar; keep generated factual claims reviewable. |
| 15 | **CodeQuest-UZ** — `CodeQuest-UZ` | Code update `e1274dc` (2026-11-24) prevents repeated XP farming and persists quiz progress. README was refreshed on 2026-11-25. | Expand the small quiz bank into lessons and coding exercises with answer explanations. |
| 16 | **Zuxrash Android** — `zuxrash-android-assistant` | Latest commit `3325ba1` (2026-11-02) closes the in-app Vosk model before resuming the background assistant. The current wake phrase flow still depends on Android speech recognition. | Stabilize Uzbek/Russian voice handling and evaluate an offline wake-word engine; preserve clear microphone controls and permissions. |
| 17 | **Nari AI** — `naricham`, `nari_ai`, `naricham-backend` | The repositories have different activity levels: `naricham` last changed 2026-08-20, `nari_ai` 2026-10-26, backend 2026-08-29. | Identify the canonical frontend/backend pair and document which deployment is authoritative before adding features. |
| 18 | **BEKIUZ TRADE AI** — `BEKIUZ-TRADE-AI` | Latest commit `1273fd3` (2026-11-18) adds Academy, glossary, demo quiz, journal and AI tutor UI. | Verify which learning flows use live data/AI and which remain demo-only; then add progress persistence. |
| 19 | **BEKIUZ Dictator** — `BEKIUZ-DICTATOR` | Latest commit `a76fbe7` (2026-11-20) adds a desktop voice-assistant prototype. | Audit command permissions and define a small, safe first set of device actions. |
| 20 | **Heiyin TV Dublaj Studio** — `heiyin-tv-dublaj-studio` | Latest commit `fd809c4` (2026-11-20) polishes poster cards and removes empty hero artwork. | Verify the real media workflow separately from the visual catalog prototype. |
| 21 | **Aqlli Ustoz** — `aqlli-ustoz` | Latest commit `4121b48` (2026-11-18) makes the app speak complete AI replies. | Test speech output on Android and desktop browsers and improve interruption/retry handling. |
| 22 | **Bekiuz Driving** — `bekiuz.driving` | Latest commit `668fc6d` (2026-11-09) fixes pause, mobile input release and ad reward handling. | Re-test touch controls and game-state transitions before expanding maps and vehicles. |
| 23 | **Uzb Royale** — `uzb-royale` | Latest commit `4ad3339` (2026-10-18) documents improved shooting and aiming controls. | Re-check the current playable build and define the next gameplay milestone. |
| 24 | **AnimeLab** — `animelab` | Latest commit `0cb75fd` (2026-10-30) initializes the project structure. | Confirm the MVP scope and remove overlap with the separate anime/TV bot projects. |
| 25 | **Odina Chocolate Universe** — `odina-chocolate-universe` | Latest commit `e0106f0` (2026-11-14) initializes the repository. | Define the product catalog and ordering experience before adding backend work. |
| 26 | **Bekiuz Music Bot** — `bekiuz-music-bot` | Latest commit `611152d` (2026-10-29) adds YouTube runtime detection and host diagnostics. A previous download flow still needs source-specific reliability work. | Diagnose permitted source handling and error reporting; do not promise downloads until tested end-to-end. |
| 27 | **BEKIUZ Nexus** — `bekiuz-nexus` | Latest commit `62ffc9f` (2026-10-14) prevents prompt labels from leaking into generated copy. | Clarify whether Nexus is an agent workspace, prompt library or separate product and keep one clear scope. |
| 28 | **BEKIUZ AI Core Worker** — `bekiuz-ai` | Latest commit `316c49c` (2026-11-05) fixes ODIY prompt syntax; it is a shared AI backend dependency for related web apps. | Verify `/api/chat` and the Market AI/ClipForge action routes end-to-end, then add request limits and regression coverage. |

## Maintenance and legacy repositories

These repositories remain in the account but are not ahead of the current priority queue. Audit before investing in new features:

- **Selecon TV family:** `kino` (2026-11-14), `salecon-tv` (2026-11-11), `Selecon-tv2` (2026-08-03), `Selecon-tv` (2026-08-03), `selecon.tv_bot` (2026-07-29). Decide the canonical app and bot before duplicating fixes.
- **Media bots:** `film_bot` (2026-08-29), `anime_bot` (2026-10-04). Check compatibility and hosting before feature work.
- **Business/education bots:** `oazis-fastfood-bot` (2026-08-31), `telegram-course-bot` (2026-08-31), `modern-academy-bot` (2026-10-10).
- **Other prototypes:** `love-story-site` (2026-10-08), `miniish-platform` (2026-11-14), `JJK-Cursed-Game` (2026-11-14; the newer `jjk-cursed-arena` is the active game repository), `bekiuz_build-1098e` (imported BEKIUZ BUILD mirror), `zuxrash_ai` (2026-10-26), `zuxrash-ai` (2026-10-16).
- **Uninitialized repositories:** `zuxrash_bot` and `open.jarvis` currently have no commits.

## Daily work order

1. Check the AI Manager and AI Worker integration first.
2. Fix the highest-impact blocker in the active product queue.
3. Run the repository's existing checks before changing deployment state.
4. Update this file only when a repository state, blocker or verified milestone changes.


## Latest audit results — 2026-11-25

### Code improvement prepared for review

- **KunAI:** draft PR [#1](https://github.com/bekiuz/KunAI/pull/1) adds JSON backup download/import. Import validates the task list and asks before replacing local tasks. It is not merged or deployed; browser interaction testing remains before merge.

### Documentation refreshed

Feature/status documentation was updated in these repositories without changing their application code:

- `BEKIUZ-Usta`
- `BEKIUZ-Market-AI`
- `KunAI`
- `MiniIsh-2.0`
- `OvozAI`
- `BiznesOS`
- `ClipForge`
- `CodeQuest-UZ`

### GitHub Pages checks after the documentation commits

- **Succeeded:** Market AI, KunAI, OvozAI, BiznesOS, ClipForge and CodeQuest-UZ.
- **Blocked:** BEKIUZ Usta and MiniIsh 2.0. Their workflows stopped at `configure-pages`: GitHub returned `Resource not accessible by integration` while trying to create a Pages site. The upload/deploy steps were skipped, so this was not an application-code failure. Pages must be enabled in each repository's Settings, or the workflow's Pages permission must be corrected by an owner.
- **JJK Cursed Arena:** JavaScript validation and artifact upload succeeded, but `deploy-pages` could not find the uploaded artifact. No deployment retry was made.

### Verification boundary

The documentation commits are complete. A successful Pages workflow is evidence that the workflow completed, not a full browser QA of every feature. The two blocked Pages workflows and the JJK deployment issue remain open; no production secrets, data or deployment settings were changed during this audit.


## Verified GitHub inventory update — 2026-12-12

This section records a fresh owner-scoped GitHub read. It supplements, and does not silently rewrite, the older per-product implementation notes above. Repository existence is not evidence that a product is active or production-ready.

- Owner-scoped repository listing returned **53 repositories** (page size 100; one page), all with default branch `main` and `archived=false`.
- The list includes both canonical candidates and legacy/duplicate-looking repositories. Keep these distinctions until product ownership confirms canonical status:
  - Nari family: `nari_ai`, `naricham`, `naricham-backend`.
  - Zuxrash family: `zuxrash_ai`, `zuxrash-ai`, `zuxrash-android-assistant`, `zuxrash_bot`.
  - JJK: `jjk-cursed-arena` and `JJK-Cursed-Game`.
  - Build: `BEKIUZ_BUILD` and `bekiuz_build-1098e`.
  - MiniIsh: `MiniIsh-2.0` and `miniish-platform`.
  - Selecon family: `selecon.tv_bot`, `Selecon-tv`, `Selecon-tv2`, `salecon-tv`.
- Other repositories in the same owner listing include `BEKIUZ-AI-Media-Manager`, `BEKIUZ-LoveStory`, `BEKIUZ-UZBEKISTAN`, `bekiuz-penguin-love-museum`, `oqila-love-story`, `love-story-site`, `kino`, `film_bot`, `anime_bot`, `oazis-fastfood-bot`, `telegram-course-bot`, `modern-academy-bot`, and `open.jarvis`. Their activity and canonical status require individual review.

### Open pull requests verified on 2026-12-12

Repository-scoped GitHub `GET /repos/{owner}/{repo}/pulls?state=open` results were checked for these ten priority repositories:

| Repository | Open PRs verified | Notes |
|---|---|---|
| `bekiuz-ai_agnet` | #4, #5, #6, #7, #8, #9, #10 | Several audit PRs overlap; review before consolidating. |
| `bekiuz-ai-workers` | #1 | Draft; CORS and endpoint regression tests. |
| `bekiuz-ai` | none returned | No open PR in this response. |
| `bekiuz-nexus` | none returned | No open PR in this response. |
| `nari_ai` | #1, #3 | Firebase token verification PR #3 is Draft. |
| `zuxrash_ai` | #1 | Draft; Worker API contract tests. |
| `zuxrash-android-assistant` | #1 | Draft; read-only APK workflow permissions. |
| `bekiuz-company` | #2, #3 | Both Draft; accessibility and contact fallback. |
| `CodeQuest-UZ` | #1, #2 | Both Draft; PR #2 is based on PR #1's feature branch, not main. |
| `BiznesOS` | #1, #2 | Both Draft; inventory validation and CSV reports. |

This is a verified subset, **not** the total open-PR count across all 53 repositories. Do not reuse earlier global PR-count estimates as current facts.

### CI verification

- AI Manager PR #10 head `a01f1cc16ea164eeb2386a21dc48ffdcb7a43d42`: workflow run #144 completed successfully.
- Combined commit-status endpoint returned no separate status records; the successful Actions run above is the evidence for this head.
- No fresh CI conclusion is recorded here for the other listed PR heads.

### Audit limitations and next steps

- Full branch lists and latest commit SHAs have not yet been collected for all 53 repositories.
- Open PRs have only been checked for the ten repositories listed above.
- The active/legacy classification still needs to be confirmed product by product.
- Continue by checking each remaining priority repository's branches, latest commit, open PRs, and head-specific Actions runs. Update the product row only when the evidence has been read.
- Never infer a successful build from an empty status response, and never infer a live deployment from a successful CI run.


### Additional repository-scoped open-PR checks — 2026-12-12

A second batch of owner-repository PR endpoints was checked:

| Repository | Open PRs verified |
|---|---|
| `BEKIUZ_BUILD` | none |
| `BEKIUZ-Usta` | #1 — estimate validation and regression tests |
| `BEKIUZ-Market-AI` | #1 — Worker integration and facts-only fallback |
| `MiniIsh-2.0` | #1 — task validation and safe rendering |
| `odina-chocolate-universe` | none |
| `odiy-ai` | none |
| `aqlli-ustoz` | #1 — chat history tests |
| `BEKIUZ-TRADE-AI` | #1 — chart upload safety and read-only CI |
| `ClipForge` | #1 — AI status and offline fallback |
| `OvozAI` | #1 — long-text speech queue and pause controls |
| `jjk-cursed-arena` | #1 — Pages workflow |
| `bekiuz.driving` | #1 — saved-game data validation |
| `uzb-royale` | none |
| `animelab` | #1 — drawing studio and Android build |
| `bekiuz-dublab` | #1 — failed-upload cleanup |
| `bekiuz-music-bot` | none |
| `heiyin-tv-dublaj-studio` | none |
| `BEKIUZ-DICTATOR` | #1 — explicit safe voice-command routing |
| `KunAI` | #1 — local task backup |

Together with the first batch, repository-scoped open-PR state has now been checked for 29 named priority repositories. The owner account contains additional repositories not included in this priority set; their PR/branch/commit state remains unverified.

## Verified daily snapshot — 2026-12-12

- Authenticated GitHub owner: `bekiuz`.
- Owner-filtered repository listing: **53 repositories**; all 53 currently report default branch `main` and `archived: false`.
- Organization-scoped open pull-request search returned **33 open PRs** at this audit time. This is a search result for the account's BEKIUZ scope, not a count of active products.
- BEKIUZ AI Manager branch search returned 11 branches; the follow-up page was empty, so this branch list is complete for that repository.
- PR #10 remains open, Draft, and mergeable. Its current head is `ab14d4ab8b2d15d3fd0ae2dcb2b40801443846dd`.
- GitHub Actions for PR #10 head `ab14d4a`: run #146 completed successfully. This validates the audit branch workflow, not all portfolio projects.
- AI Workers PR #1 is open and Draft; its current head is `6377140128c6b87443d738f9dffa57ffc10b6bbb`. Its patch adds strict CORS allowlisting, bounded GitHub requests, input validation, and Node regression tests. Current-run status was not confirmed in this snapshot.
- AI Core Worker repository `bekiuz-ai` README identifies `/api/health`, `/api/chat`, and `/api/plan`; it explicitly documents that the planner is conceptual and that material prices are not backed by a regional catalog.
- No production changes, merges, deployments, secret changes, paid services, or end-user messages were performed.

### Remaining audit limits

The 53 repository inventory is complete for the authenticated owner listing. Full branch/last-commit/CI inspection for every repository and full diff review of all 33 open PRs remain incomplete. Do not infer a project's active status solely from repository existence or a non-archived flag.


## Verified daily snapshot — 2026-12-13

- Authenticated GitHub login: `bekiuz`.
- Owner-filtered repository listing returned **53 repositories** in one page. All 53 report default branch `main` and `archived=false`.
- Repository-scoped open-PR endpoints were checked for the 29 requested portfolio repositories. This is not a global open-PR count.
- Open PRs returned: AI Manager #4–#10; AI Workers #1; Nari AI #1 and #3; Zuxrash AI #1; Android Assistant #1; Company #2 and #3; Usta #1; Market AI #1; BiznesOS #1 and #2; MiniIsh #1; Aqlli Ustoz #1; CodeQuest #1 and #2; TRADE AI #1; ClipForge #1; OvozAI #1; JJK Arena #1; Driving #1; AnimeLab #1; DubLab #1; Dictator #1; KunAI #1.
- No open PR was returned for AI Core Worker, Nexus, BEKIUZ_BUILD, Odina, ODIY IELTS, Uzb Royale, Music Bot, and Heiyin TV.
- PR #10 remains open, Draft, and mergeable. Its head is `84ad1bcd192a200cc9351598e1fbab03e8949099`. The prior successful Actions run #146 was for earlier head `ab14d4a`, not this head; no current-head success is claimed.
- The main-branch `PROJECT_PORTFOLIO.md` remains dated 2026-11-25. This update is on the existing audit branch. Repository presence and `archived=false` do not prove an active product.
- Branch lists, latest commit SHAs and head-specific CI conclusions remain incomplete for most projects. Application source changes and regression tests were not performed in this run.
- No merge, production deployment, production data mutation, secret change, paid service activation, or end-user message was performed.


## Verified daily snapshot — 2026-12-14

- Authenticated owner listing for `bekiuz` returned **53 repositories** in one page; all report default branch `main` and `archived=false`. This describes repository metadata, not product activity.
- Global open-PR search returned **33 open PRs**. This count is the search result for this run; do not infer all 33 belong to the requested 29-product portfolio.
- KunAI PR #2 (`fix/kunai-smoke-schema-check-2026-12-13`) is open, Draft, and mergeable. Head: `c477caecae29abd7a49e09a170fa749b591a95ed`.
- KunAI Actions workflow **#7** for that exact PR head completed with conclusion **success** on 2026-12-14. The change updates a smoke-test assertion to accept the validator's actual arrow-function declaration as well as a function declaration. Browser-level import/export testing remains outstanding.
- AI Core Worker repository `bekiuz/bekiuz-ai` README documents the health, chat, and planner routes and states that planner output is conceptual, not a certified architectural plan or priced estimate. Its Workers AI deploy workflow requires repository secrets; no secrets were accessed or changed.
- This snapshot does not claim full branch, latest-commit, or head-specific CI coverage for all 53 repositories. Project-by-project source audits remain incomplete.
- No merge, production deployment, production data mutation, secret change, paid service activation, or end-user message was performed.


## Verified daily snapshot — 2026-12-15

- Authenticated GitHub login: `bekiuz`.
- Owner-filtered repository listing returned **53 repositories** in one page. All 53 report default branch `main` and `archived=false`. This is repository metadata, not proof that every repository is an active product.
- Organization-scoped open-PR search returned **33 open PRs**. Search results include older audit PRs and product PRs; do not treat 33 as the count of active products.
- KunAI PR #2 is open, Draft, and mergeable. Head `c477caecae29abd7a49e09a170fa749b591a95ed`; changed file `tests/smoke-check.mjs`. The exact head's GitHub Actions run #7 completed with conclusion `success`. The patch adjusts the smoke assertion to accept the validator's actual arrow-function form. Browser-level interactive import/export testing remains outstanding.
- AI Manager PR #10 remains open and Draft. Current head: `644dee88a6dd951d53645955ce95329f6207ef2c`. Its head-specific GitHub Actions run #49205453705 completed successfully. This validates the PR workflow at that exact head, not every project or production deployment.
- AI Core Worker `bekiuz/bekiuz-ai` README confirms `/api/health`, `/api/chat`, and `/api/plan`. Planner output is conceptual, not a certified architectural plan or priced estimate. Its deployment workflow requires Cloudflare repository secrets; no secrets were accessed or changed.
- KunAI branch search returned `main`, `feature/kunai-backup-2026-11-25`, and `fix/kunai-smoke-schema-check-2026-12-13`; the response included a pagination cursor, so the branch search is not marked exhaustive.
- The following remain incomplete: all-repository branch and latest-commit inspection; head-specific CI for every repository; full diff review of all 33 open PRs; source-level review and regression tests across every requested active product.
- No application source code was changed in this run. The central portfolio update is documentation-only.
- No merge, production deployment, production data mutation, secret change, paid-service activation, or end-user message was performed.


## Verified GitHub snapshot — 2026-12-15

This dated snapshot was collected from the authenticated GitHub account on 2026-12-15. It is an inventory snapshot, not proof that every repository is an active product.

- Owner-scoped repository listing returned 53 repositories; every listed repository reported default branch `main` and `archived=false`.
- Owner-scoped open-PR search returned 33 matching open pull requests. This is a search result count, not a count of unique active products.
- Current open KunAI pull requests are #1 and #2. PR #2 head is `c477caecae29abd7a49e09a170fa749b591a95ed`; KunAI smoke-test workflow run #7 completed successfully for that head.
- KunAI branch search returned `main`, `feature/kunai-backup-2026-11-25`, and `fix/kunai-smoke-schema-check-2026-12-13`, with a pagination cursor still present. Branch enumeration is not claimed complete.
- The `bekiuz-ai` README documents `/api/health`, `/api/chat`, and `/api/plan`. The planner is conceptual, not an approved architectural drawing or verified cost estimate. Its README says Cloudflare deployment secrets are required and deployment steps were skipped when credentials were unavailable.
- The `bekiuz-ai_agnet` portfolio file on `main` still carried audit date 2026-11-25 when read. This entry records the current observation; it does not imply a merge to `main`.
- A GitHub code-search attempt for test files returned HTTP 422 due to an invalid query. No test-coverage conclusion is drawn from that failed search.

### Next verified actions

1. Reconcile dated audit snapshots on the active portfolio branch before proposing any change to canonical `main`.
2. Finish paginated branch enumeration and per-repository PR/CI checks; do not extrapolate from the owner-wide PR search.
3. For `bekiuz-ai`, inspect `src/index.js` and existing package/test setup before adding tests for malformed JSON, missing prompts, and invalid planner dimensions.
4. Keep deployment, production data changes, secret changes, merges, paid services, and external user messages behind explicit owner approval.

## Verified snapshot — 2026-12-16

### GitHub inventory

- Authenticated owner listing returned **53 repositories** for `bekiuz` (page size 100, offset 0); all 53 reported `archived: false`.
- A separate organization-scoped open-PR search returned **36 results** on 2026-12-16. Treat this as the search result count, not a guarantee that every result belongs to a distinct active product.
- All repositories seen in the listing report `main` as their default branch. This does not mean all non-default branches have been enumerated.
- The branch search for the AI Manager audit prefix returned `audit/verified-owner-inventory-2026-12-11` and a non-empty pagination cursor; branch enumeration is therefore incomplete.

### Confirmed current PR and CI facts

- **KunAI PR #2** (`c477caecae29abd7a49e09a170fa749b591a95ed`) is open, draft, and unmerged. Its workflow run #7 completed successfully: [run #7](https://github.com/bekiuz/KunAI/actions/runs/49064070454).
- **Nari AI PR #3** (`f2bc00d1ac518a7228b2adac72c3cb66341093bd`) is open, draft, and reported mergeable. Workflow run #98 completed successfully: [run #98](https://github.com/bekiuz/nari_ai/actions/runs/46103012704). The PR adds Firebase ID-token signature and claim verification; no production Firebase data was changed.
- **BiznesOS PR #1** contains four Node regression tests for whole-number stock, sale accounting, overselling, and HTML escaping. Its PR description records a successful workflow run #1; a fresh head-SHA workflow check was not completed in this snapshot.
- **AI Workers PR #1** proposes an explicit CORS allowlist, request timeouts, input validation, and read-only scan tests. The Worker remains read-only; no repository-write capability is introduced by that PR.

### Scope and next work

- The 53-repository inventory is complete for the authenticated owner's first listing page because fewer than 100 repositories were returned.
- A full branch/last-commit/CI audit of all 53 repositories is **not** complete. Do not infer that from the inventory.
- Next priorities: inspect current PR diffs and head-SHA checks for AI Workers, BiznesOS, Aqlli Ustoz and Zuxrash Android Assistant; then continue the per-repository branch and latest-commit audit.
- No PR was merged, no production deployment or database change was performed, and no secret or paid service was changed.


## Verified snapshot — 2026-12-16 (fresh connector read)

### Owner inventory and PR search
- Authenticated owner-filtered listing returned 53 repositories in one page (page size 100, offset 0). All returned repositories report `archived=false`; all listed default branches in the inventory are `main`. This is repository metadata, not proof that every repository is an active product.
- Owner-scoped open-PR search returned 36 matching open pull requests. Treat this as a search-result count, not a count of distinct active products.
- The AI Manager repository's current `main` tip is `aee9de923b36842921122c9f229d823b707959ca`, authored 2026-11-25, message: “Automatically detect and group Telegram bot projects”. The 2026-12-16 push activity belongs to the existing audit PR branch, not to `main`.
- AI Manager PR #10 remains open and Draft, with head branch `audit/verified-owner-inventory-2026-12-11`, head SHA `7ef6d9526f678d43f80368f9350403db0c1245f1`, 10 commits, 3 changed files, and GitHub's current mergeability value `true`. It has not been merged.
- AI Manager branch enumeration returned 11 branch records. KunAI returned 3 branch records and a non-empty pagination cursor, so KunAI branch enumeration is not considered complete. AI Workers repository metadata was confirmed; a complete branch audit for it was not performed.

### Functional code and test work
- **BiznesOS PR #1** was extended on its existing feature branch `automation/inventory-tests-2026-11-29`. File: `tests/inventory.test.mjs`.
- Added a regression case covering zero, negative, and non-finite product prices. The test checks that invalid prices do not enter local inventory and that validation alerts are emitted.
- New commit: `7baf607355f6a49084a07c7816315260c3a29fe2`.
- PR #1 remains open and Draft. A head-specific GitHub Actions run was not yet returned for this new commit; do not claim the new test has passed until CI reports it.
- Existing PR #1 CI run #1 for its previous head completed successfully, but that result does not validate the new commit.

### Verified limits and next actions
- This run did not complete branch enumeration, latest-commit retrieval, and head-specific CI inspection for all 53 repositories. It did not review every diff across all 36 open PR search results.
- Continue with per-repository branch pagination, latest commit SHAs, open PRs, and Actions runs for exact PR heads. Prioritize AI Workers, Nari AI, Zuxrash Android, Aqlli Ustoz, BiznesOS and AI Core Worker.
- Do not infer CI success from an empty workflow-run response. Do not infer deployment health from a successful CI run.
- No PR was merged, no production deployment or production data mutation was performed, no secret was changed, no paid service was activated, and no end-user message was sent.


## Verified snapshot — 2026-12-17 (authenticated GitHub read)

- Authenticated GitHub login: `bekiuz`.
- Owner-filtered repository listing returned **53 repositories** (page size 100, offset 0). All listed repositories report default branch `main` and `archived=false`. This is repository metadata only; it does not prove all are active or canonical products.
- Organization-scoped open-PR search returned **37 matching open PR results**. Search result count is not a count of active products; results include product and audit PRs.
- Current search results (titles and URLs as returned):
- [Improve Company responsive UI and visual polish](https://github.com/bekiuz/bekiuz-company/pull/6)
- [Require whole-number stock quantities and add tests](https://github.com/bekiuz/BiznesOS/pull/1)
- [Record verified 53-repository BEKIUZ inventory — 2026-12-11](https://github.com/bekiuz/bekiuz-ai_agnet/pull/10)
- [Fix Telegram contact popup fallback](https://github.com/bekiuz/bekiuz-company/pull/5)
- [Fix KunAI smoke test for arrow-function validator](https://github.com/bekiuz/KunAI/pull/2)
- [Fix contact form popup-blocker fallback](https://github.com/bekiuz/bekiuz-company/pull/4)
- [Restore validated JSON progress backup controls](https://github.com/bekiuz/CodeQuest-UZ/pull/2)
- [Improve contact fallback and social metadata](https://github.com/bekiuz/bekiuz-company/pull/3)
- [Record verified December 8 GitHub inventory and remaining audit scope](https://github.com/bekiuz/bekiuz-ai_agnet/pull/9)
- [Record verified December 7 GitHub inventory and audit boundaries](https://github.com/bekiuz/bekiuz-ai_agnet/pull/8)
- [Document CodeQuest backup regression and daily audit follow-up](https://github.com/bekiuz/bekiuz-ai_agnet/pull/7)
- [Record verified December 4 GitHub inventory](https://github.com/bekiuz/bekiuz-ai_agnet/pull/6)
- [Validate quiz progress storage and add regression CI](https://github.com/bekiuz/CodeQuest-UZ/pull/1)
- [Add keyboard skip link for accessibility](https://github.com/bekiuz/bekiuz-company/pull/2)
- [Sync active portfolio and batch GitHub scans](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4)
- [Add safe CSV exports for stock and sales reports](https://github.com/bekiuz/BiznesOS/pull/2)
- [Add secure Telegram owner agent](https://github.com/bekiuz/bekiuz-ai_agnet/pull/5)
- [Validate and normalize saved driving-game data](https://github.com/bekiuz/bekiuz.driving/pull/1)
- [Test and preserve complete Aqlli Ustoz chat history](https://github.com/bekiuz/aqlli-ustoz/pull/1)
- [Add chart upload safety tests and read-only CI](https://github.com/bekiuz/BEKIUZ-TRADE-AI/pull/1)
- [Make OSM datapack exports idempotent on current main](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/2)
- [Restrict Dictator to explicit safe voice commands](https://github.com/bekiuz/BEKIUZ-DICTATOR/pull/1)
- [Validate MiniIsh tasks and harden safe rendering](https://github.com/bekiuz/MiniIsh-2.0/pull/1)
- [Add Worker API contract tests for Zuxrash AI](https://github.com/bekiuz/zuxrash_ai/pull/1)
- [Prevent duplicate OSM build calls on repeated exports](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/1)
- [Clarify Worker integration and test facts-only fallback](https://github.com/bekiuz/BEKIUZ-Market-AI/pull/1)
- [Clarify AI connection and test offline fallback](https://github.com/bekiuz/ClipForge/pull/1)
- [Validate construction estimates and add regression tests](https://github.com/bekiuz/BEKIUZ-Usta/pull/1)
- [Queue long speech text and add pause controls](https://github.com/bekiuz/OvozAI/pull/1)
- [Verify Firebase ID token signatures before authorizing API access](https://github.com/bekiuz/nari_ai/pull/3)
- [Clean up failed video uploads after analysis errors](https://github.com/bekiuz/bekiuz-dublab/pull/1)
- [Harden Android APK workflow with read-only permissions](https://github.com/bekiuz/zuxrash-android-assistant/pull/1)
- [Restrict Developer AI CORS and add endpoint regression tests](https://github.com/bekiuz/bekiuz-ai-workers/pull/1)
- [Add local task backup export and import](https://github.com/bekiuz/KunAI/pull/1)
- [Prepare Zuxrash AI for Android packaging](https://github.com/bekiuz/nari_ai/pull/1)
- [Upgrade JJK Arena Pages deployment workflow](https://github.com/bekiuz/jjk-cursed-arena/pull/1)
- [Improve AnimeLab drawing studio and prepare Android build](https://github.com/bekiuz/animelab/pull/1)
- AI Manager portfolio branch file was read from `audit/verified-owner-inventory-2026-12-11`; it already contained dated snapshots through 2026-12-16. This new entry records today's read without claiming a merge to `main`.
- KunAI PR #2 head `c477caecae29abd7a49e09a170fa749b591a95ed` has workflow run #7 completed with conclusion `success`: https://github.com/bekiuz/KunAI/actions/runs/49064070454.
- BiznesOS PR #1 proposed head commit `7baf607355f6a49084a07c7816315260c3a29fe2` returned no pull_request workflow runs in the queried endpoint. No CI success is claimed for that commit.
- Full branch enumeration, latest commit retrieval, PR diff review, and head-specific CI inspection are still incomplete across the 53 repositories. No source-level audit is claimed for projects not directly inspected today.
- A GitHub PR search using a repository-qualified query first returned HTTP 422; the successful organization-scoped query above was used instead.
- No merge, production deployment, production data mutation, secret change, paid-service activation, or end-user message was performed.

### Next verification steps
1. Enumerate branches with pagination and fetch latest commits for each requested canonical repository.
2. Review open PR diffs and exact head-SHA Actions runs, prioritizing Company, BiznesOS, AI Workers, Nari AI, CodeQuest-UZ, Android Assistant and AI Manager.
3. Select a source-backed, non-duplicated improvement per repository; run repository-local tests before opening or updating PRs.
4. Resolve duplicate/canonical repository families before feature work: Nari, Zuxrash, Build, MiniIsh and JJK.


## Verified snapshot — 2026-12-18 (authenticated GitHub read)

- Authenticated owner-filtered repository listing returned **53 repositories** (page size 100, offset 0). Every returned repository reports default branch `main` and `archived=false`. This is metadata, not proof that every repository is an active product.
- Organization-scoped open-PR search returned **37 matching open PR results**. Search results include audit and product PRs; this is not a project count.
- AI Manager branch search returned 11 branches and no next cursor:
  `audit/automation-followup-2026-12-05`,
  `audit/github-inventory-2026-12-04`,
  `audit/verified-github-2026-12-08`,
  `audit/verified-inventory-2026-12-07`,
  `audit/verified-owner-inventory-2026-12-11`,
  `feat/automatic-telegram-bot-detection`,
  `feat/manager-approval-center`,
  `feat/telegram-bot-autodetect-verification`,
  `feature/portfolio-sync-batched-scan-2026-11-26`,
  `feature/telegram-owner-agent`,
  `main`.
- The portfolio branch file was read at blob `e1068c7a3d2aa13b320f21387790900492134a2a`; this entry is appended on the existing audit branch, not merged to `main`.
- Exact head-SHA workflow checks:
  - KunAI PR #2 head `c477caecae29abd7a49e09a170fa749b591a95ed`: run #7 completed `success`: https://github.com/bekiuz/KunAI/actions/runs/49064070454.
  - Nari AI PR #3 head `f2bc00d1ac518a7228b2adac72c3cb66341093bd`: run #98 completed `success`: https://github.com/bekiuz/nari_ai/actions/runs/46103012704.
  - AI Manager audit commit `cd08011a6d856ad9387c942cc2b80cfb3b1dc819`: no workflow runs returned for the queried `push` event. No CI success is claimed.
- KunAI `main` smoke test file was read at blob `bd482188ada72d1f01986b3f3b0fad4c74a68ded`. Its current test suite checks Uzbek/mobile metadata, task controls, local persistence and backup UI, escaping, and backup size/schema validation. The previous PR #2 success is recorded against its own head SHA; this does not prove the current `main` branch has run the same workflow.
- BEKIUZ Company README confirms a static single-file site with no backend/CRM persistence for its contact form. It warns not to put secret API keys in `index.html`; contact message preparation/copying is client-side. README blob: `19d083f627d7d55632340fbb6bd5133daa5b8009`.
- Still incomplete: all 53 repositories' branch enumeration and latest commits, full diff review for all 37 PRs, head-specific CI for every PR, and local lint/build/regression execution across the portfolio. Do not claim all projects were code-modified today.
- No merge, production deployment, production data mutation, secret change, paid-service activation, or end-user message was performed.

### Next actions
1. Enumerate branch pages and fetch latest commits for each canonical project repository.
2. Review PR diffs and head-specific CI, prioritizing AI Manager, Company, BiznesOS, AI Workers, Nari AI, CodeQuest-UZ and Android Assistant.
3. Resolve duplicate/canonical repository families before adding features.
4. For each selected project, make one non-duplicated source-backed code improvement on an isolated branch, run its available tests, then open/update a Draft PR.


## Verified snapshot — 2026-12-19 (authenticated GitHub read)

- Owner-filtered repository listing returned **53 repositories** (page size 100, offset 0). All returned repositories report default branch `main` and `archived=false`. This metadata does not establish that every repository is an active product.
- Organization-scoped open-PR search returned **38 matching open PRs**. Results include portfolio/audit PRs and product PRs; do not interpret this as 38 active projects.
- AI Manager branch search returned 11 branches on the first page and an empty second page with a null cursor; the branch listing is complete for this repository at this check.
- Newly observed open PR: BEKIUZ Company PR #7, “Fix Telegram contact popup fallback”; Company also has PRs #6, #5, #4 and #3. Avoid duplicating the same contact-fallback task before reviewing their diffs.
- Latest commits observed through commit search:
  - BEKIUZ Company: `40f63976387764b7822d454b6e3a8279a47bbffe` — “Add focused year-end sales sprint and lead workflow” (2026-12-18).
  - BiznesOS: `1d6195582eafcb11d55434d02b20bde02cd14181` — “Harden expense backup date and duplicate ID validation” (2026-12-18).
  - AI Workers: `fa9756007c80a27c8b1d01753743b065ca4b7588` — “Fix Developer AI source scan syntax” (2026-11-22).
  - Nari AI: `c046a03045a250519a36761005512fd520fba30a` — “Remove misplaced test file from main” (2026-11-27).
- Head-specific workflow checks:
  - BiznesOS commit `1d6195582eafcb11d55434d02b20bde02cd14181`: GitHub Pages workflow run #17 completed **success**: https://github.com/bekiuz/BiznesOS/actions/runs/50223341426.
  - BEKIUZ Company commit `40f63976387764b7822d454b6e3a8279a47bbffe`: no push-event workflow run returned.
  - AI Manager commit `388f8c0ea6f6599a1e5873a526063c5bfcc0b6f4`: no push-event workflow run returned.
- Source files inspected today:
  - `bekiuz/bekiuz-ai-workers/README.md`: Developer AI is a read-only foundation; it does not edit files, create commits/PRs, or deploy.
  - `bekiuz/BiznesOS/README.md`: browser-local MVP with JSON backup/restore and CSV export; no multi-user/server sync.
  - `bekiuz/bekiuz-company/index.html`: static site; inspect contact fallback PRs before proposing another overlapping change.
- Remaining scope: complete latest-commit and branch inventory across all 53 repositories, inspect full diffs and exact head-SHA CI for all 38 PRs, and execute repository-local tests where runtime support is available. No claim is made that every listed project received code changes today.
- No PR was merged, no production deployment or production data mutation was performed, no secret/API key was changed, no paid service was enabled, and no end-user message was sent.

### Next actions
1. Review Company PRs #7/#6/#5/#4 together to prevent duplicate contact-fallback work; inspect exact head-SHA CI.
2. Review BiznesOS commit `1d619558` and its passing Pages workflow, then identify a distinct regression case not already covered by the expense backup validation.
3. Continue source-backed functional work in AI Core Worker, Aqlli Ustoz, MiniIsh and Android Assistant on isolated branches.
4. Resolve duplicate/canonical repository families (Nari, Zuxrash, Build and JJK) before assigning separate feature work.
