# BEKIUZ Project Portfolio

**Audit date:** 2026-12-02  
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
| 1 | **BEKIUZ AI Manager** — `bekiuz-ai_agnet` | Main commit `aee9de9` (2026-11-25). Draft PR [#4](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4) contains the 31-product registry sync and batched read-only scans (latest portfolio/migration CI #122 passed); draft PR [#5](https://github.com/bekiuz/bekiuz-ai_agnet/pull/5) adds an owner-only Telegram planning webhook (CI #106 passed). Production D1 still has 10 records; migration remains unapplied. | Review the 31-row migration and registry test, then build the branch/patch/test/PR executor with explicit approval gates. |
| 2 | **BEKIUZ UZBEKISTAN** — `BEKIUZ-UZBEKISTAN` | Main commit `8f27b2e` (2026-11-30). Fresh draft [PR #2](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/2) reapplies the OSM idempotency fix from current main; its Python map-pipeline CI run #62 passed. Older PR #1 is 2 commits ahead / 53 behind and non-mergeable. No complete region has been verified in-game. | Validate the current PR, then test the Toshkent datapack in a backed-up Minecraft Java world before expanding regions. |
| 3 | **JJK Cursed Arena** — `jjk-cursed-arena` | Latest commit `c5d035e` (2026-11-24). The prior Pages run passed JS checks and upload but `deploy-pages` returned `Found 0 artifact(s)`. Draft PR [#1](https://github.com/bekiuz/jjk-cursed-arena/pull/1) upgrades Pages actions and adds PR-only validation; run #27 passed and deploy was skipped. | Review PR #1; any production Pages deployment remains owner-approved, then work on rigged animations and additional encounters. |
| 4 | **Bekiuz DubLab** — `bekiuz-dublab` | Main remains at `aca8ed5` (2026-11-21). Draft PR [#1](https://github.com/bekiuz/bekiuz-dublab/pull/1) cleans failed uploads and preserves the previous active scene until its replacement is saved. Python syntax, import checks and Docker build all passed on the latest PR head. Original music/effects are still lost in the current render. | Add focused tests for cleanup and continue source-separation research; do not claim background audio is preserved yet. |
| 5 | **BEKIUZ AI Workers** — `bekiuz-ai-workers` | Draft PR [#1](https://github.com/bekiuz/bekiuz-ai-workers/pull/1) restricts CORS to an explicit origin allowlist, rejects malformed repository paths, adds a 10-second GitHub API timeout and endpoint tests; CI run #3 passed. | Review the CORS environment setting and run a Manager-to-Worker integration check before merge. |
| 6 | **BEKIUZ COMPANY** — `bekiuz-company` | Latest commit `e49cbbb` (2026-11-15), fixing the Workers AI function-tool schema. It remains a customer-facing platform, separate from the internal AI Manager. | Verify the customer lead/project-brief flow and define a protected handoff into AI Manager. |
| 7 | **ODIY IELTS** — `odiy-ai` | Latest commit `34293f8` (2026-11-10); GitHub Pages deployment succeeded on that commit. The repository still has an unchecked delivery checklist. | Run a complete learner-flow audit: Reading, Listening, Writing, Speaking, mock timer, feedback, progress and local fallback; update `TODO.md` only after verification. |
| 8 | **BEKIUZ BUILD** — `BEKIUZ_BUILD` | Latest commit `cf91e47` (2026-10-29); validation and Pages build succeeded. The project has a separate imported mirror repository. | Verify the AI Worker connection and decide which repository is canonical before syncing further changes. |
| 9 | **BEKIUZ Usta** — `BEKIUZ-Usta` | Draft PR [#1](https://github.com/bekiuz/BEKIUZ-Usta/pull/1) rejects non-finite house dimensions, invalid openings and invalid material inputs; four Node regression tests pass in CI run #5. | Add saved house estimates and configurable local material prices; keep engineering limitations visible. |
| 10 | **BEKIUZ Market AI** — `BEKIUZ-Market-AI` | Draft PR [#1](https://github.com/bekiuz/BEKIUZ-Market-AI/pull/1) corrects the UI's stale integration note and adds three syntax/Worker-action/fallback checks; CI run #2 passed. | Test each platform format and add photo-based product detail extraction without inventing product facts. |
| 11 | **KunAI** — `KunAI` | Code update `b07a258` (2026-11-24) improves sorting, overdue tracking and completed-task cleanup. Draft PR [#1](https://github.com/bekiuz/KunAI/pull/1) adds JSON backup export/import, a 5 MB import cap, version/ID validation and Node regression tests; CI run #2 passed. Real-browser interaction testing is still outstanding. | Finish browser tests for PR #1, then add recurring tasks before considering cloud sync. |
| 12 | **MiniIsh 2.0** — `MiniIsh-2.0` | Main commit `f6fb025` (2026-11-25). Pages workflow run #45543207121 failed at `configure-pages` because the linked integration cannot create the repository Pages site (`Resource not accessible by integration`); artifact upload was skipped. Draft PR [#1](https://github.com/bekiuz/MiniIsh-2.0/pull/1) adds local-task validation and safe rendering tests; its first two test runs exposed test-module format/path issues; these were corrected in PR head `a2dedc4`, and latest CI run #3 passed. PR #1 is mergeable but remains draft. | Confirm PR #1 regression tests pass; Pages still needs owner-side enablement/permission before deployment. |
| 13 | **OvozAI** — `OvozAI` | Draft PR [#1](https://github.com/bekiuz/OvozAI/pull/1) adds sentence-aware 220-character speech chunks, sequential playback, pause/resume, and protection against stale cancellation callbacks; four Node regression tests pass in CI run #3. | Verify Uzbek voice availability across browsers and test long-text playback on Android and desktop browsers. |
| 14 | **BiznesOS** — `BiznesOS` | Draft PR [#1](https://github.com/bekiuz/BiznesOS/pull/1) adds inventory validation tests but is currently non-mergeable. New draft PR [#2](https://github.com/bekiuz/BiznesOS/pull/2) adds sales-history and stock CSV exports, spreadsheet-formula protection, and four CSV plus inline-script tests; latest CSV/code test runs #15 and #16 passed on current head `bc053a4`. GitHub's pull-request API reports the branch clean and 0 commits behind `main`. | Review the two PRs separately, verify CSV files in a real spreadsheet app, then add date-filtered reports and expense tracking. |
| 15 | **ClipForge** — `ClipForge` | Draft PR [#1](https://github.com/bekiuz/ClipForge/pull/1) corrects the stale UI note about the Cloudflare Worker and verifies the Worker action plus offline fallback; three CI checks passed in run #2. | Add multi-variant scripts and a content calendar; keep generated factual claims reviewable. |
| 16 | **CodeQuest-UZ** — `CodeQuest-UZ` | Code update `e1274dc` (2026-11-24) prevents repeated XP farming and persists quiz progress. README was refreshed on 2026-11-25. | Expand the small quiz bank into lessons and coding exercises with answer explanations. |
| 17 | **Zuxrash Android** — `zuxrash-android-assistant` | Main remains at `3325ba1` (2026-11-02). Draft PR [#1](https://github.com/bekiuz/zuxrash-android-assistant/pull/1) removes unnecessary `contents: write`, prevents CI from pushing generated files to `main`, and adds PR validation. The push-triggered build passed on PR head `88148a3` and produced `zuxrash-ai-debug-apk` (~30.1 MB); the separate PR-triggered build is still running. | Finish PR validation, then return to Uzbek/Russian voice handling and offline wake-word evaluation. |
| 18 | **Nari AI** — canonical app `nari_ai`; related repositories `naricham` and `naricham-backend` | `nari_ai` is the active React/Vite + Firebase app; main commit `c046a03` (2026-11-27). Draft PR [#3](https://github.com/bekiuz/nari_ai/pull/3) verifies Firebase RSA signatures and claims; its latest observed CI workflow completed successfully on 2026-11-28. `naricham` is a private Bolt starter last updated 2026-08-20; `naricham-backend` is a separate Manus API middle layer last updated 2026-08-29, with no Actions runs found. The older PWA/Android PR [#1](https://github.com/bekiuz/nari_ai/pull/1) is stale and non-mergeable. | Keep the Manager registry pointed to `nari_ai`; review PR #3 carefully, and treat the old PWA/Android work as a separate porting task. |
| 19 | **BEKIUZ TRADE AI** — `BEKIUZ-TRADE-AI` | Latest main commit `1273fd3` (2026-11-18). Draft [PR #1](https://github.com/bekiuz/BEKIUZ-TRADE-AI/pull/1) adds chart-upload safety tests and read-only CI; PR run #2 passed. Main has no workflow run yet. | Verify which learning flows use live data/AI and which remain demo-only; then add progress persistence. |
| 20 | **BEKIUZ Dictator** — `BEKIUZ-DICTATOR` | Main commit `a76fbe7` (2026-11-20). Draft [PR #1](https://github.com/bekiuz/BEKIUZ-DICTATOR/pull/1) adds exact allowlisted Uzbek/English/Russian command matching, five unit tests and a read-only CI workflow; push run #1 and PR run #2 passed. | Test the command router on the user's Windows PC and microphone before adding more device actions. |
| 21 | **Heiyin TV Dublaj Studio** — `heiyin-tv-dublaj-studio` | Latest commit `fd809c4` (2026-11-20) polishes poster cards and removes empty hero artwork. | Verify the real media workflow separately from the visual catalog prototype. |
| 22 | **Aqlli Ustoz** — `aqlli-ustoz` | Latest main commit `4121b48` (2026-11-18). Draft [PR #1](https://github.com/bekiuz/aqlli-ustoz/pull/1) adds bounded conversation-history logic, five tests and read-only CI; PR run #2 passed. Main has no workflow run yet. | Test speech output on Android and desktop browsers and improve interruption/retry handling. |
| 23 | **Bekiuz Driving** — `bekiuz.driving` | Latest commit `668fc6d` (2026-11-09) fixes pause, mobile input release and ad reward handling. | Re-test touch controls and game-state transitions before expanding maps and vehicles. |
| 24 | **Uzb Royale** — `uzb-royale` | Latest commit `4ad3339` (2026-10-18) documents improved shooting and aiming controls. | Re-check the current playable build and define the next gameplay milestone. |
| 25 | **AnimeLab** — `animelab` | Draft PR [#1](https://github.com/bekiuz/animelab/pull/1) adds the drawing studio, Firestore rules and Android build setup; CI run #10 passed. | Complete a real-device Google sign-in test before merging or releasing the Android package. |
| 26 | **Odina Chocolate Universe** — `odina-chocolate-universe` | Latest commit `e0106f0` (2026-11-14) initializes the repository. | Define the product catalog and ordering experience before adding backend work. |
| 27 | **Bekiuz Music Bot** — `bekiuz-music-bot` | Latest commit `611152d` (2026-10-29) adds YouTube runtime detection and host diagnostics. A previous download flow still needs source-specific reliability work. | Diagnose permitted source handling and error reporting; do not promise downloads until tested end-to-end. |
| 28 | **BEKIUZ Nexus** — `bekiuz-nexus` | Latest commit `62ffc9f` (2026-10-14) prevents prompt labels from leaking into generated copy. | Clarify whether Nexus is an agent workspace, prompt library or separate product and keep one clear scope. |
| 29 | **BEKIUZ AI Core Worker** — `bekiuz-ai` | Latest main commit `316c49c` (2026-11-05); its main-branch Worker deployment workflow succeeded on that commit. It is the shared AI backend dependency for related web apps. | Verify `/api/chat` and the Market AI/ClipForge action routes end-to-end, then add request limits and regression coverage. |
| 30 | **Zuxrash AI** — canonical Worker repository `zuxrash_ai` | Latest main commit `3d41b70` (2026-10-26); its Worker deployment workflow succeeded on that commit. Draft PR [#1](https://github.com/bekiuz/zuxrash_ai/pull/1) adds Worker API contract tests; CI run #11 passed. The separate hyphenated `zuxrash-ai` repository is a static prototype, not this Worker backend. | Add contract tests for `/api/chat`, rate limits, CORS and Workers AI fallback; verify health without changing secrets or deploying. |

| 31 | **SKILLMATCH** — `kino` | Main commit `7743c1a` (2026-11-14); README identifies it as a Bekiuz Team HRTech MVP. Latest main Pages workflow run #43565006451 succeeded. It is a frontend prototype: authentication, real vacancies, AI assessment and employer search are not connected. | Define the skill taxonomy and candidate/employer data model before adding backend or AI scoring; keep demo profiles clearly labelled. |

## Maintenance and legacy repositories

These repositories remain in the account but are not ahead of the current priority queue. Audit before investing in new features:

- **Selecon TV family:** `salecon-tv` (2026-11-11), `Selecon-tv2` (2026-08-03), `Selecon-tv` (2026-08-03), `selecon.tv_bot` (2026-07-29). Decide the canonical app and bot before duplicating fixes.
- **Media bots:** `film_bot` (2026-08-29), `anime_bot` (2026-10-04). Check compatibility and hosting before feature work.
- **Business/education bots:** `oazis-fastfood-bot` (2026-08-31), `telegram-course-bot` (2026-08-31), `modern-academy-bot` (2026-10-10).
- **Other prototypes:** `love-story-site` (2026-10-08), `miniish-platform` (2026-11-14), `JJK-Cursed-Game` (2026-11-14; the newer `jjk-cursed-arena` is the active game repository), `bekiuz_build-1098e` (imported BEKIUZ BUILD mirror), and `zuxrash-ai` (2026-10-16; static prototype). The underscore-named `zuxrash_ai` is the canonical active Worker and is not a legacy copy.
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


## Latest audit results — 2026-11-26

### Verified inventory and Manager coverage

- The linked GitHub account exposes **49 repositories**.
- The active portfolio queue above contains **29 products**; the live AI Manager D1 registry currently contains **10**.
- Two existing registry links were stale: JJK pointed to the empty/private `JJK-Cursed-Game` repository instead of `jjk-cursed-arena`, and MiniIsh pointed to the legacy `miniish-platform` instead of `MiniIsh-2.0`.
- This branch adds migration `0004_sync_active_portfolio.sql` to register the 29 active products and correct those two repository links. It is a reviewable migration only; it has **not** been applied to production D1.
- GitHub scanning is changed to process at most three repositories per Worker request. The dashboard follows each batch using `nextOffset`; this avoids trying to inspect the entire expanded portfolio in one request.

### Workflow and review status

- **AI Manager:** main-branch CI run #78 passed; draft PR #4's syntax checks and unit tests passed in CI run #79.
- **JJK Cursed Arena:** run #26 passed JavaScript checks and uploaded the Pages artifact, but the deploy action could not retrieve artifact metadata. Draft PR #1 updates the Pages actions and its validation-only job passed; the deploy job was skipped. No production deployment was triggered.
- **KunAI:** PR #1 remains a draft and open. The backup code still needs browser interaction testing; no merge or deployment was performed.
- No production database, deployment, secrets, or external messages were changed in this audit.

## Latest audit results — 2026-11-27

### Portfolio and pull-request status

- The linked GitHub account currently exposes **48 repositories**, matching the previous audit. The active portfolio remains **28 products**.
- **AI Manager:** draft PR [#4](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4) remains reviewable and its latest CI run #80 passed. The D1 migration is not applied; production registry changes still require owner approval.
- **JJK Cursed Arena:** draft PR [#1](https://github.com/bekiuz/jjk-cursed-arena/pull/1) validation passed in run #27. The production deploy job was skipped, so the live Pages deployment remains unverified.
- **KunAI:** PR [#1](https://github.com/bekiuz/KunAI/pull/1) now caps imports at 5 MB, accepts the current backup version, validates positive safe-integer task IDs, and includes Node regression tests for export/import, oversized files, duplicate IDs and escaped task text. CI run #2 passed; real-browser interaction testing remains.
- **Zuxrash / Nari AI:** main's current Firebase token verifier decodes JWT claims without checking the RSA signature. Draft PR [#3](https://github.com/bekiuz/nari_ai/pull/3) adds signature verification using Google's rotating public certificates, project-bound claim checks and deterministic tests. CI run #91 passed; the PR is seven commits ahead of main and currently mergeable.
- The older Android/PWA PR [#1](https://github.com/bekiuz/nari_ai/pull/1) is 36 commits ahead and 58 behind main and is currently non-mergeable. It must be rebased or its Android/PWA work reapplied before review; do not merge it as-is.
- **AnimeLab:** draft PR [#1](https://github.com/bekiuz/animelab/pull/1) has CI run #10 passed. Real-device Google sign-in still needs testing.

### Safety and verification boundary

- No production D1 migration, deployment, Firebase data, secrets or user data was changed.
- New KunAI and Zuxrash changes are on review branches only.
- **BEKIUZ AI Workers:** PR [#1](https://github.com/bekiuz/bekiuz-ai-workers/pull/1) CI run #3 passed, including health, CORS, authorization, input-validation and read-only scan tests.
- **KunAI:** PR [#1](https://github.com/bekiuz/KunAI/pull/1) CI run #2 passed its Node-based backup regression tests; this is not a substitute for a real browser test.
- **Zuxrash / Nari AI:** PR [#3](https://github.com/bekiuz/nari_ai/pull/3) CI run #95 passed TypeScript, token-claim tests, a generated-RSA signature/tamper test and production build.
- **AI Manager:** PR [#4](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4) CI run #84 passed after the portfolio audit update.


## Latest audit results — 2026-11-28

### Repository inventory

- The linked GitHub account exposes **48 repositories**.
- The active portfolio queue remains **28 products**; the other repositories include legacy duplicates, imported mirrors and prototypes.
- There are now **14 open pull requests** across the active portfolio and related assistant repositories. None was merged or deployed during this audit.

### Changes prepared on review branches

- **Nari AI:** PR [#3](https://github.com/bekiuz/nari_ai/pull/3) verifies Firebase ID-token RSA signatures and project claims, uses a 10-second certificate-fetch timeout, correctly parses Google's numeric certificate cache `max-age`, and tests certificate-cache expiry. Latest CI run #98 passed TypeScript, token tests and production build. The PR remains draft/open, is mergeable, and is 13 commits ahead / 2 behind main.
- **Zuxrash Android:** PR [#1](https://github.com/bekiuz/zuxrash-android-assistant/pull/1) narrows the APK workflow to read-only repository permissions, removes automatic pushes to main, and adds pull-request validation. The push-triggered build passed and generated the debug APK artifact; the PR-triggered build is still running.
- **DubLab:** PR [#1](https://github.com/bekiuz/bekiuz-dublab/pull/1) cleans up temporary video files when an upload or AI analysis fails and saves the new session before deleting the previous one. Python syntax, Python import checks and Docker build all passed.

### Other active review branches

- **AI Manager:** PR [#4](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4) remains open with the 28-project registry migration and batched read-only scans. Its README's 11 accidental literal `\\n` sequences were converted to real line breaks on the review branch. Its D1 migration is not applied to production.
- **AI Workers:** PR [#1](https://github.com/bekiuz/bekiuz-ai-workers/pull/1) has passing endpoint tests and remains open.
- **KunAI:** PR [#1](https://github.com/bekiuz/KunAI/pull/1) has passing backup tests; browser interaction testing remains.
- **JJK Cursed Arena:** PR [#1](https://github.com/bekiuz/jjk-cursed-arena/pull/1) validation passed; production Pages deploy was skipped.
- **AnimeLab:** PR [#1](https://github.com/bekiuz/animelab/pull/1) web build and Android artifact checks passed earlier; real-device Google sign-in remains unverified.
- **Nari AI legacy PR [#1](https://github.com/bekiuz/nari_ai/pull/1):** it is 60 commits behind main and has a TypeScript failure. Keep it out of merge until its Android/PWA work is reapplied to a current branch and revalidated.

### Verification boundary

- No production deployment, D1 migration, secret rotation, Firebase data change, or user-data change was performed.
- CI success is not proof of end-to-end device/browser behavior.
- DubLab still replaces the original audio track; speech/music source separation remains future work.


## Latest audit results — 2026-11-29

### Inventory and review status

- The linked GitHub account still exposes **48 repositories**.
- The active portfolio queue remains **28 products**; the other repositories include legacy duplicates, imported mirrors and prototypes.
- The account currently has **12 open pull requests**. The three new PRs below are drafts and have not been merged or deployed.

### New code and regression coverage

- **BEKIUZ Usta:** draft PR [#1](https://github.com/bekiuz/BEKIUZ-Usta/pull/1) validates finite house dimensions, wall thickness, door/window area and brick-calculator inputs. Four Node regression tests pass in CI run #3.
- **BiznesOS:** draft PR [#1](https://github.com/bekiuz/BiznesOS/pull/1) rejects fractional stock quantities and adds regression coverage for product creation, sale accounting, overselling and HTML escaping. Four tests pass in CI run #1.
- **OvozAI:** draft PR [#1](https://github.com/bekiuz/OvozAI/pull/1) adds sentence-aware speech chunking, queued playback, pause/resume controls and protection against stale callbacks when playback is restarted. Four Node regression tests pass in CI run #5.

### Verification boundary

- These are CI-verified code changes on review branches only.
- No production Pages deployment, backend migration, account sync, API key or user data change was performed.
- Browser/device testing is still required for OvozAI speech synthesis, and visual/engineering review remains necessary for BEKIUZ Usta estimates.


### Additional integration-copy fixes — 2026-11-29

- **ClipForge:** draft PR [#1](https://github.com/bekiuz/ClipForge/pull/1) corrects the UI message to match the actual Cloudflare Worker request and local fallback. Three syntax/integration-copy checks passed in CI run #2.
- **BEKIUZ Market AI:** draft PR [#1](https://github.com/bekiuz/BEKIUZ-Market-AI/pull/1) clarifies that the Worker is used, while image analysis and direct marketplace posting are not yet available. Three syntax/integration-copy checks passed in CI run #2.
- Both PRs are review-only. No Worker secrets, production settings, marketplace accounts or deployments were changed.


## Latest audit results — 2026-11-30

### Repository inventory

- The linked GitHub account exposes **49 repositories**.
- The active portfolio contains **30 products**, including BEKIUZ UZBEKISTAN and the separate Zuxrash AI Worker.
- There are **17 open pull requests** across the active portfolio and related assistant repositories, including MiniIsh #1 and Zuxrash AI #1.

### Changes prepared

- **BEKIUZ UZBEKISTAN:** draft PR [#1](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/1) makes repeated OSM tile exports idempotent by preserving existing terrain calls and adding each OSM function only once. A regression test repeats the export and checks that the build entrypoint is unchanged. GitHub reports the PR as mergeable; no combined status checks were returned for its latest commit at audit time, so CI is not marked as passed.
- **AI Manager:** draft PR [#4](https://github.com/bekiuz/bekiuz-ai_agnet/pull/4) now lists 29 active projects and adds BEKIUZ UZBEKISTAN to migration `0004_sync_active_portfolio.sql`. A static migration test verifies 29 unique project IDs. The PR remains review-only.

### Verification boundary

- The new regression tests are committed to review branches but were not executed in this run; the container could not reach GitHub to clone the repository, and no CI status was returned for the new commits.
- No production D1 migration, merge, Pages/Workers deployment, secret change or user-data change was performed.


### Additional repository classification — 2026-11-30

The 49-repository account inventory includes repositories outside the 30-product active portfolio. They are tracked separately rather than silently counted as active products:

- **Canonical/related repositories:** `zuxrash_ai` is the Zuxrash AI Worker; `zuxrash-ai` is a separate static prototype. Nari AI uses `nari_ai` as its active app; `naricham` is a private Bolt starter and `naricham-backend` is a separate Manus API backend.
- **Imported/legacy copies:** `bekiuz_build-1098e` mirrors `BEKIUZ_BUILD`; `miniish-platform` is the older MiniIsh prototype; private `JJK-Cursed-Game` is the old game repository, while `jjk-cursed-arena` is canonical.
- **Empty repositories:** `zuxrash_bot` and `open.jarvis` have no commits/content and are not active implementations.
- **Other repo candidates outside the current product queue:** `kino` (SKILLMATCH; README describes an HRTech MVP, latest commit 2026-11-14 and Pages workflow passed), `salecon-tv` (latest commit 2026-11-11 and Pages workflow passed), `modern-academy-bot` (private; Python syntax workflow passed 2026-10-10), `oazis-fastfood-bot` and `telegram-course-bot` (both have production-oriented bot READMEs but last commits are 2026-08-31 and no Actions runs were found). These need separate activity/ownership review before being added to the product registry.
- Other older repositories include `Selecon-tv`, `Selecon-tv2`, `selecon.tv_bot`, `film_bot`, `anime_bot` and `love-story-site`; their current activity is not established by the active product portfolio.

### Current branch and workflow snapshot — 2026-11-30

| Product | Non-main branch(es) | Latest main commit | Latest observed workflow |
|---|---|---|---|
| AI Manager | `feat/automatic-telegram-bot-detection`, `feat/manager-approval-center`, `feat/telegram-bot-autodetect-verification`, `feature/portfolio-sync-batched-scan-2026-11-26` | `aee9de9` · 2026-11-25 | PR branch success · 2026-11-30 |
| AI Workers | `security/strict-cors-tests-2026-11-27` | `fa97560` · 2026-11-22 | PR branch success · 2026-11-27 |
| AI Core Worker | `huggingface-space`, `zuxrash-ai` | `316c49c` · 2026-11-05 | Main success · 2026-11-05 |
| Nexus / Forge | — | `62ffc9f` · 2026-10-14 | Main success · 2026-10-14 |
| Nari AI | `apk-ready`, `security/firebase-id-token-verification-2026-11-27`, `verify-nari-apk-build` | `c046a03` · 2026-11-27 | PR branch success · 2026-11-28 |
| Zuxrash AI | `test/worker-api-contract-2026-11-30` | `3d41b70` · 2026-10-26 | PR #1 API contract tests passed · 2026-11-30; main deploy workflow success · 2026-10-26 |
| Zuxrash Android Assistant | `security/read-only-apk-ci-2026-11-28` | `3325ba1` · 2026-11-02 | PR branch success · 2026-11-28 |
| BEKIUZ Company | `ai-agent-foundation` | `e49cbbb` · 2026-11-15 | Main success · 2026-11-15 |
| BEKIUZ Build | — | `cf91e47` · 2026-10-29 | Main success · 2026-10-29 |
| BEKIUZ Usta | `automation/validation-tests-2026-11-29` | `acc52f4` · 2026-11-25 | PR branch success · 2026-11-29 |
| Market AI | `automation/ai-status-copy-2026-11-29` | `9e0219e` · 2026-11-25 | PR branch success · 2026-11-29 |
| BiznesOS | `automation/inventory-tests-2026-11-29` | `830af8e` · 2026-11-25 | PR branch success · 2026-11-29 |
| MiniIsh 2.0 | `fix/task-validation-and-safe-render-2026-11-30` | `f6fb025` · 2026-11-25 | PR regression tests passed · 2026-11-30; Pages configure still blocked · 2026-11-25 |
| Odina Chocolate Universe | — | `e0106f0` · 2026-11-14 | No workflow runs found |
| ODIY IELTS | — | `34293f8` · 2026-11-10 | Main success · 2026-11-10 |
| Aqlli Ustoz | — | `4121b48` · 2026-11-18 | No workflow runs found |
| CodeQuest-UZ | — | `4799bfd` · 2026-11-25 | Main success · 2026-11-25 |
| BEKIUZ TRADE AI | — | `1273fd3` · 2026-11-18 | No workflow runs found |
| ClipForge | `automation/ai-status-copy-2026-11-29` | `2cdf6f6` · 2026-11-25 | PR branch success · 2026-11-29 |
| OvozAI | `automation/long-text-speech-2026-11-29` | `9d815ec` · 2026-11-25 | PR branch success · 2026-11-29 |
| JJK Cursed Arena | `fix/pages-actions-v5-2026-11-26` | `c5d035e` · 2026-11-24 | PR validation success · 2026-11-26; deploy not run |
| Bekiuz Driving | — | `668fc6d` · 2026-11-09 | Main success · 2026-11-09 |
| Uzb Royale | — | `4ad3339` · 2026-10-18 | Main success · 2026-10-18 |
| AnimeLab | `animelab-drawing-studio-v2` | `0cb75fd` · 2026-10-30 | PR branch success · 2026-10-31 |
| Bekiuz DubLab | `fix/cleanup-failed-video-uploads-2026-11-28` | `aca8ed5` · 2026-11-21 | PR branch success · 2026-11-28 |
| Bekiuz Music Bot | — | `611152d` · 2026-10-29 | Main success · 2026-10-29 |
| Heiyin TV Dublaj Studio | — | `fd809c4` · 2026-11-20 | Main success · 2026-11-20 |
| BEKIUZ Dictator | — | `a76fbe7` · 2026-11-20 | No workflow runs found |
| KunAI | `feature/kunai-backup-2026-11-25` | `21101fd` · 2026-11-25 | PR branch success · 2026-11-27 |
| BEKIUZ UZBEKISTAN | `fix/osm-exporter-idempotent-2026-11-30` | `279de4f` · 2026-11-29 | API returned a transient error; PR #1 has no confirmed combined status |

Notes: the Nari AI group also contains `naricham` (main only; 2026-08-20) and `naricham-backend` (main only; 2026-08-29), both without Actions runs. The BEKIUZ Build mirror `bekiuz_build-1098e` is also main-only (2026-10-29) and its validation workflow passed. The hyphenated `zuxrash-ai` static prototype is main-only (2026-10-16) and its Pages workflow passed.


## Latest audit results — 2026-12-01

### Verified account and PR inventory

- The linked GitHub account exposes **49 repositories**; all 49 were listed successfully.
- The active product registry remains **30 products**. This includes the 29 products named in the owner's active list plus BEKIUZ UZBEKISTAN, already present in the portfolio.
- A fresh global GitHub search returned **22 open pull requests**: **20 mergeable**, **2 non-mergeable**, **21 draft**, and **1 ready for review**. The non-mergeable PRs are Nari AI #1 (stale Android/PWA branch) and BEKIUZ UZBEKISTAN #1 (2 commits ahead / 53 behind main).
- 21 PR heads have completed successful PR-triggered checks. Nari AI #1 has no observed workflow run.

### Previous audit snapshot — 2026-12-01 (superseded by the fresh 2026-12-02 snapshot below)

| Active product | Current main commit | Non-main branch(es) | Latest main workflow / PR check |
|---|---|---|---|
| BEKIUZ AI Manager | `aee9de9` · 2026-11-25 | `feat/automatic-telegram-bot-detection`, `feat/manager-approval-center`, `feat/telegram-bot-autodetect-verification`, `feature/portfolio-sync-batched-scan-2026-11-26`, `feature/telegram-owner-agent` | Main #78 success; PR #4 #126 success on `e00bb56` (latest docs-only `bff2357` has no run); PR #5 #127 success, 19/19 tests on `aa182a4` |
| BEKIUZ AI Workers | `fa97560` · 2026-11-22 | `security/strict-cors-tests-2026-11-27` | No main-branch run; PR #1 #3 success |
| BEKIUZ AI Core Worker | `316c49c` · 2026-11-05 | `huggingface-space`, `zuxrash-ai` | Main #8 success |
| Nexus / Forge | `62ffc9f` · 2026-10-14 | — | Main #13 success |
| Nari AI | `c046a03` · 2026-11-27 | `apk-ready`, `security/firebase-id-token-verification-2026-11-27`, `verify-nari-apk-build` | Main #94 success; PR #3 #98 success; PR #1 no run and non-mergeable |
| Zuxrash AI Worker | `3d41b70` · 2026-10-26 | `test/worker-api-contract-2026-11-30` | Main #2 success; PR #1 #11 success |
| Zuxrash Android Assistant | `3325ba1` · 2026-11-02 | `security/read-only-apk-ci-2026-11-28` | Main #55 success; PR #1 #58 success |
| BEKIUZ Company | `e49cbbb` · 2026-11-15 | `ai-agent-foundation` | Main #14 success |
| BEKIUZ Build | `cf91e47` · 2026-10-29 | — | Main #81 success |
| BEKIUZ Usta | `acc52f4` · 2026-11-25 | `automation/validation-tests-2026-11-29` | Main Pages #4 failed at setup; PR #1 #3 success |
| BEKIUZ Market AI | `9e0219e` · 2026-11-25 | `automation/ai-status-copy-2026-11-29` | Main #6 success; PR #1 #2 success |
| BiznesOS | `830af8e` · 2026-11-25 | `automation/inventory-tests-2026-11-29` | Main #4 success; PR #1 #1 success |
| MiniIsh 2.0 | `f6fb025` · 2026-11-25 | `fix/task-validation-and-safe-render-2026-11-30` | Main Pages #4 failed at configure-pages; PR #1 #3 success |
| Odina Chocolate Universe | `e0106f0` · 2026-11-14 | — | No workflow runs; repository currently contains README only |
| ODIY IELTS | `34293f8` · 2026-11-10 | — | Main #45 success |
| Aqlli Ustoz | `4121b48` · 2026-11-18 | `ci/history-limits-2026-12-01` | No main run; PR #1 #2 success |
| CodeQuest-UZ | `4799bff` · 2026-11-25 | `feat/progress-storage-validation-2026-12-01` | Main #4 success; PR #1 #1 success · 2026-12-01 |
| BEKIUZ TRADE AI | `1273fd3` · 2026-11-18 | `ci/trade-ai-regression-2026-12-01` | No main run; PR #1 #2 success |
| ClipForge | `2cdf6f6` · 2026-11-25 | `automation/ai-status-copy-2026-11-29` | Main #5 success; PR #1 #2 success |
| OvozAI | `9d815ec` · 2026-11-25 | `automation/long-text-speech-2026-11-29` | Main #4 success; PR #1 #5 success |
| JJK Cursed Arena | `c5d035e` · 2026-11-24 | `fix/pages-actions-v5-2026-11-26` | Main Pages #26 failed; PR #1 validation #27 success |
| Bekiuz Driving | `668fc6d` · 2026-11-09 | — | Main #31 success |
| Uzb Royale | `4ad3339` · 2026-10-18 | — | Main #12 success |
| AnimeLab | `0cb75fd` · 2026-10-30 | `animelab-drawing-studio-v2` | No main-branch run; PR #1 #10 success |
| Bekiuz DubLab | `aca8ed5` · 2026-11-21 | `fix/cleanup-failed-video-uploads-2026-11-28` | Main #4 success; PR #1 Python #71, Docker #52 and syntax #6 success |
| Bekiuz Music Bot | `611152d` · 2026-10-29 | — | Main #31 success |
| Heiyin TV Dublaj Studio | `fd809c4` · 2026-11-20 | — | Main #72 success |
| BEKIUZ Dictator | `a76fbe7` · 2026-11-20 | `automation/strict-command-router-2026-12-01` | No main run; PR #1 push run #1 and PR run #2 success |
| KunAI | `21101fd` · 2026-11-25 | `feature/kunai-backup-2026-11-25` | Main #4 success; PR #1 #2 success |
| BEKIUZ UZBEKISTAN | `8f27b2e` · 2026-11-30 | `fix/osm-exporter-idempotent-2026-11-30`, `fix/osm-exporter-idempotent-2026-12-01` | Main #27 cancelled; old PR #1 #25 success but stale; new PR #2 #62 success |

### New changes prepared for review

- **Aqlli Ustoz:** [draft PR #1](https://github.com/bekiuz/aqlli-ustoz/pull/1) extracts the in-memory conversation-history limit into a pure helper, preserves complete user/assistant pairs, and adds five standard-library regression tests. Push run #1 and PR run #2 passed; Python compile and Cloudflare Worker syntax checks passed.
- **BEKIUZ TRADE AI:** [draft PR #1](https://github.com/bekiuz/BEKIUZ-TRADE-AI/pull/1) adds upload MIME/size checks, mocked AI score normalization and malformed-response tests, plus read-only CI. Push run #1 and PR run #2 passed without live Workers AI calls.
- **BEKIUZ Dictator:** [draft PR #1](https://github.com/bekiuz/BEKIUZ-DICTATOR/pull/1) adds `commands.py`, five unit tests, a read-only Python workflow, and refactors `main.py` to use exact allowlisted command phrases. The router rejects ambiguous requests instead of matching any substring. Push-triggered CI run #1 and PR run #2 both passed. No local Windows microphone test was possible.
- **BEKIUZ UZBEKISTAN:** [draft PR #2](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/2) reapplies the OSM build-entrypoint deduplication and repeated-export regression test on a fresh branch from current main. The older PR #1 branch is 53 commits behind and diverged; it remains open but should not be used as the review branch. PR #2's Python map-pipeline run #62 passed.
- **AI Manager:** this audit snapshot is being added to the existing draft PR #4; no production D1 migration is applied.

### Blockers and verification boundary

- **Odina Chocolate Universe:** repository contains only README; the source transfer from Lovable is not present, so no implementation changes can be safely made yet.
- **Aqlli Ustoz and BEKIUZ TRADE AI:** main still has no workflow run; new PR checks now pass, but main remains untested until an approved merge. **AI Workers:** main has no workflow run; PR #1 checks pass.
- **MiniIsh 2.0 and BEKIUZ Usta:** main Pages workflows fail at the GitHub Pages setup/configure step; their application/test PR workflows pass. Owner-side Pages permission/setup is still required.
- **JJK Cursed Arena:** main Pages run #26 failed, while PR validation run #27 passed. Production deployment remains unattempted.
- **BEKIUZ UZBEKISTAN:** main datapack workflow #27 was cancelled; PR #2's Python suite was still running. A real Minecraft Java test-world check remains outstanding.
- **Additional account repositories** remain classified separately from the 30 active products until their ownership/canonical status is confirmed; see the maintenance section above.

No PR was merged. No production deployment, D1 migration, secret change, paid service activation, external message or production data mutation was performed.


## Follow-up audit — 2026-12-01 08:45 Asia/Tashkent

### Current verified account and review state

- A fresh GitHub repository search returned **49 repositories** for the `bekiuz` account. The 30 active products in this registry remain the canonical portfolio; other repositories remain separately classified as legacy, mirrors, prototypes, bots or unconfirmed candidates.
- A fresh global open-PR search returned **23 open PRs**: **21 mergeable**, **2 non-mergeable**, **22 draft**, and **1 ready for review**. The non-mergeable PRs remain Nari AI #1 (stale Android/PWA work) and BEKIUZ UZBEKISTAN #1 (superseded branch); neither was closed or merged.
- The CodeQuest-UZ PR #1 adds one new open, mergeable draft. Its PR-triggered workflow run #1 completed successfully, bringing the observed successful PR-head count to **22**; Nari AI #1 still has no observed workflow run.
- The active project main-branch SHAs and branch lists were queried again. They match the current-main snapshot above; no main branch was changed by this follow-up.

### New CodeQuest-UZ work

- **CodeQuest-UZ:** draft [PR #1](https://github.com/bekiuz/CodeQuest-UZ/pull/1) adds `progress.js` to validate browser-local XP and earned-question indexes, deduplicate completed indexes, cap XP to the current question bank, and tolerate malformed JSON or blocked `localStorage`.
- The app now loads and saves progress through the helper. Six Node built-in regression tests cover malformed data, duplicate/out-of-range indexes, unsafe/fractional/negative XP, storage restrictions and normalized persistence.
- A read-only `.github/workflows/tests.yml` runs on pull requests and main pushes. GitHub Actions run #1 completed successfully: all six test steps/job checks, module syntax validation and static-entrypoint verification passed.
- Main remains at `4799bff`; the new branch is `feat/progress-storage-validation-2026-12-01`. PR #1 is open, draft and mergeable. It has not been merged and no Pages deployment was triggered.

### Verification boundary

- Repository/branch/commit inventory and the open-PR list were refreshed through the linked GitHub connection.
- Some main-commit combined-status queries returned no legacy status contexts; those empty responses are not interpreted as proof that no Actions workflow exists. Workflow conclusions above are based on explicit Actions run records.
- No PR was merged, no production deploy or database migration was performed, no secret/API key or paid service was changed, and no external user message was sent.


## Daily audit — 2026-12-02 08:37 Asia/Tashkent

### Account and portfolio inventory

- Linked GitHub account inventory: **49 repositories** (all 49 returned by the account repository listing; no archived repositories were found in this listing).
- Canonical active portfolio: **31 products**; the branch inventory below contains **59 branches** across those 31 repositories.
- Global open pull-request search: **24 open PRs**. The open list includes AI Manager #4 and #5, CodeQuest-UZ #1, Aqlli Ustoz #1, TRADE AI #1, Dictator #1, Uzbekistan #1/#2 and the existing project review PRs. PRs remain review-only; no merge was performed.
- The other **18 repositories** were also checked. They remain outside the 31-product registry because several are legacy copies, prototypes, empty repositories, or separate customer/bot projects. Recent candidates to classify in a future portfolio review include `salecon-tv` (2026-11-11) and `miniish-platform` (2026-11-14); repository activity alone is not enough to treat them as separate active products.

### Active repository snapshot

The SHA/date column is the latest commit on each repository's `main` branch. The Actions column records the latest observed workflow result, including its branch where the latest run was not on `main`.

| Product | Repository | Branches found | Latest main commit | Latest observed Actions |
|---|---|---|---|---|
| BEKIUZ AI Manager | `bekiuz-ai_agnet` | `feat/automatic-telegram-bot-detection`, `feat/manager-approval-center`, `feat/telegram-bot-autodetect-verification`, `feature/portfolio-sync-batched-scan-2026-11-26`, `feature/telegram-owner-agent`, `main` | `aee9de9` · 2026-11-25 | Success · PR #4 · 2026-12-01 |
| BEKIUZ AI Workers | `bekiuz-ai-workers` | `main`, `security/strict-cors-tests-2026-11-27` | `fa97560` · 2026-11-22 | Success · security branch · 2026-11-27 |
| BEKIUZ AI Core Worker | `bekiuz-ai` | `huggingface-space`, `main`, `zuxrash-ai` | `316c49c` · 2026-11-05 | Success · main · 2026-11-05 |
| Nexus / Forge | `bekiuz-nexus` | `main` | `62ffc9f` · 2026-10-14 | Success · main · 2026-10-14 |
| Nari AI | `nari_ai` | `apk-ready`, `main`, `security/firebase-id-token-verification-2026-11-27`, `verify-nari-apk-build` | `c046a03` · 2026-11-27 | Success · security branch · 2026-11-28 |
| Zuxrash AI Worker | `zuxrash_ai` | `main`, `test/worker-api-contract-2026-11-30` | `3d41b70` · 2026-10-26 | Success · API-test branch · 2026-11-30 |
| Zuxrash Android Assistant | `zuxrash-android-assistant` | `main`, `security/read-only-apk-ci-2026-11-28` | `7d1a789` · 2026-12-01 | Success · main · 2026-12-01 |
| BEKIUZ Company | `bekiuz-company` | `ai-agent-foundation`, `main` | `e49cbbb` · 2026-11-15 | Success · main · 2026-11-15 |
| BEKIUZ Build | `BEKIUZ_BUILD` | `main` | `cf91e47` · 2026-10-29 | Success · main · 2026-10-29 |
| BEKIUZ Usta | `BEKIUZ-Usta` | `automation/validation-tests-2026-11-29`, `main` | `e206ffe` · 2026-12-01 | **Failure** · main · 2026-12-01; `configure-pages` could not create the Pages site because the GitHub integration lacks permission |
| BEKIUZ Market AI | `BEKIUZ-Market-AI` | `automation/ai-status-copy-2026-11-29`, `main` | `bca0153` · 2026-12-01 | Success · main · 2026-12-01 |
| BiznesOS | `BiznesOS` | `automation/inventory-tests-2026-11-29`, `main` | `a59cad8` · 2026-12-01 | Success · main · 2026-12-01 |
| MiniIsh 2.0 | `MiniIsh-2.0` | `fix/task-validation-and-safe-render-2026-11-30`, `main` | `bb4cfa6` · 2026-12-01 | **Failure** · main · 2026-12-01; `configure-pages` could not create the Pages site because the GitHub integration lacks permission |
| Odina Chocolate Universe | `odina-chocolate-universe` | `main` | `e0106f0` · 2026-11-14 | No Actions runs found; repository currently contains only its initial README |
| ODIY IELTS | `odiy-ai` | `main` | `34293f8` · 2026-11-10 | Success · main · 2026-11-10 |
| Aqlli Ustoz | `aqlli-ustoz` | `ci/history-limits-2026-12-01`, `main` | `4121b48` · 2026-11-18 | Success · history-test branch · 2026-12-01 |
| CodeQuest-UZ | `CodeQuest-UZ` | `feat/progress-storage-validation-2026-12-01`, `main` | `b183c14` · 2026-12-01 | Success · main · 2026-12-01 |
| BEKIUZ TRADE AI | `BEKIUZ-TRADE-AI` | `ci/trade-ai-regression-2026-12-01`, `main` | `1273fd3` · 2026-11-18 | Success · regression-test branch · 2026-12-01 |
| ClipForge | `ClipForge` | `automation/ai-status-copy-2026-11-29`, `main` | `f0bcde9` · 2026-12-01 | Success · main · 2026-12-01 |
| OvozAI | `OvozAI` | `automation/long-text-speech-2026-11-29`, `main` | `21c2843` · 2026-12-01 | Success · main · 2026-12-01 |
| JJK Cursed Arena | `jjk-cursed-arena` | `fix/pages-actions-v5-2026-11-26`, `main` | `c5d035e` · 2026-11-24 | Main failure · 2026-11-24; PR validation passed · 2026-11-26 |
| Bekiuz Driving | `bekiuz.driving` | `fix/local-save-validation-2026-12-02`, `main` | `668fc6d` · 2026-11-09 | PR #1: six regression tests passed; initial TypeScript error fixed in head `ae532b4`; CI run #35 queued for re-check |
| Uzb Royale | `uzb-royale` | `main` | `4ad3339` · 2026-10-18 | Success · main · 2026-10-18 |
| AnimeLab | `animelab` | `animelab-drawing-studio-v2`, `main` | `0cb75fd` · 2026-10-30 | Success · drawing-studio branch · 2026-10-31 |
| Bekiuz DubLab | `bekiuz-dublab` | `fix/cleanup-failed-video-uploads-2026-11-28`, `main` | `aca8ed5` · 2026-11-21 | Success · upload-cleanup branch · 2026-11-28 |
| Bekiuz Music Bot | `bekiuz-music-bot` | `main` | `611152d` · 2026-10-29 | Success · main · 2026-10-29 |
| Heiyin TV Dublaj Studio | `heiyin-tv-dublaj-studio` | `main` | `fd809c4` · 2026-11-20 | Success · main · 2026-11-20 |
| BEKIUZ Dictator | `BEKIUZ-DICTATOR` | `automation/strict-command-router-2026-12-01`, `main` | `a76fbe7` · 2026-11-20 | Success · command-router branch · 2026-12-01 |
| KunAI | `KunAI` | `feature/kunai-backup-2026-11-25`, `main` | `7c0e50a` · 2026-12-01 | Success · main · 2026-12-01 |
| BEKIUZ UZBEKISTAN | `BEKIUZ-UZBEKISTAN` | `fix/osm-exporter-idempotent-2026-11-30`, `fix/osm-exporter-idempotent-2026-12-01`, `main` | `8f27b2e` · 2026-11-30 | Success · current idempotency PR branch · 2026-12-01 |
| SKILLMATCH | `kino` | `main` | `7743c1a` · 2026-11-14 | Success · main · 2026-11-14 |

### Additional repositories outside the active 31-product registry

These repositories were checked for branch presence and latest commit. They are not counted as active products until their product ownership/scope is clear.

| Repository | Branches | Latest commit |
|---|---|---|
| `selecon.tv_bot` | `main` | `1707fa6` · 2026-07-29 |
| `Selecon-tv` (private) | `main` | `41b5285` · 2026-08-03 |
| `Selecon-tv2` | `main` | `42f7522` · 2026-08-03 |
| `salecon-tv` | `main` | `f114950` · 2026-11-11 |
| `modern-academy-bot` (private) | `main` | `f89a4e0` · 2026-10-10 |
| `film_bot` (private) | `main` | `ff8d1af` · 2026-08-29 |
| `anime_bot` | `main` | `4cb2835` · 2026-10-04 |
| `naricham` (private) | `main` | `caf2658` · 2026-08-20 |
| `naricham-backend` | `main` | `30bbf31` · 2026-08-29 |
| `oazis-fastfood-bot` | `main` | `aff771a` · 2026-08-31 |
| `telegram-course-bot` | `main` | `5bf05f2` · 2026-08-31 |
| `love-story-site` | `main` | `9641003` · 2026-10-08 |
| `zuxrash-ai` | `main` | `8f15b24` · 2026-10-16 |
| `miniish-platform` | `main` | `fb9ef88` · 2026-11-14 |
| `bekiuz_build-1098e` | `main` | `53c9db0` · 2026-10-29 |
| `zuxrash_bot` | No branch; empty repository | No commits |
| `open.jarvis` | No branch; empty repository | No commits |
| `JJK-Cursed-Game` (private) | `main` | `c11b079` · 2026-11-14 |

### CI blockers and verification boundaries

- The latest BEKIUZ Usta and MiniIsh main-branch failures are not TypeScript/build failures. Their logs show `actions/configure-pages@v5` cannot create the GitHub Pages site because the linked GitHub integration returns `Resource not accessible by integration`. Owner-side Pages enablement or a suitable repository permission is required; no permission workaround was attempted.
- JJK Cursed Arena main's latest observed Pages run failed; the PR branch validation run passed. No deploy was triggered.
- Odina has no source application files or Actions workflow yet; only the initial README exists.
- A successful workflow on a PR branch is not a production verification. Android voice behavior, browser interaction, Telegram bot behavior, Minecraft in-game generation and real media rendering still require their respective test environments.
- No PR was merged, no production deployment or database migration was performed, no secrets/API keys were changed, no paid service was enabled, and no external user message was sent.

### Next practical queue

1. Bekiuz Driving — validate and normalize browser-local player profile/settings data; add regression tests before changing gameplay.
2. BEKIUZ AI Manager — finish reviewing the portfolio migration and continue the branch/patch/test/PR executor behind explicit approval gates.
3. Resolve Pages permissions for BEKIUZ Usta and MiniIsh with owner-side GitHub settings.
4. Validate the Uzbekistan datapack in a backed-up Minecraft Java test world.
5. Review the Nari AI security PR and stale Android/PWA PR separately; do not merge either automatically.
6. Classify the additional repositories `kino`, `salecon-tv`, and `miniish-platform` before adding them as separate active products.


### Follow-up after the 2026-12-02 audit

- The open-PR inventory increased from 23 to **24** after creating Bekiuz Driving draft PR [#1](https://github.com/bekiuz/bekiuz.driving/pull/1).
- **Bekiuz Driving:** branch `fix/local-save-validation-2026-12-02`; changes are limited to `src/services/storage.ts`, `package.json`, `.github/workflows/ci.yml`, and `tests/storage.test.ts`.
- The first PR CI run #34 passed all **6** storage regression tests but failed TypeScript checking because the inferred upgrade-map type needed an explicit cast. This was corrected in commit `ae532b4`.
- A new PR workflow run #35 was queued for the corrected head `ae532b4`; its final result must be checked before describing lint/build as passing.
- The PR remains Draft and mergeable. No gameplay data, backend, production deployment or external service was changed.


### Actions status for the 18 repositories outside the active 31-product portfolio

| Repository | Latest observed Actions |
|---|---|
| `selecon.tv_bot` | No workflow runs found |
| `Selecon-tv` (private) | No workflow runs found |
| `Selecon-tv2` | No workflow runs found |
| `salecon-tv` | Success · main · 2026-11-11 |
| `modern-academy-bot` (private) | Success · main · 2026-10-10 |
| `film_bot` (private) | No workflow runs found |
| `anime_bot` | No workflow runs found |
| `naricham` (private) | No workflow runs found |
| `naricham-backend` | No workflow runs found |
| `oazis-fastfood-bot` | No workflow runs found |
| `telegram-course-bot` | No workflow runs found |
| `love-story-site` | Success · main · 2026-10-08 |
| `zuxrash-ai` | Success · main · 2026-10-16 |
| `miniish-platform` | Success · main · 2026-11-14 |
| `bekiuz_build-1098e` | Success · main · 2026-10-29 |
| `zuxrash_bot` | Empty repository; no workflow runs |
| `open.jarvis` | Empty repository; no workflow runs |
| `JJK-Cursed-Game` (private) | No workflow runs found |

- `salecon-tv` has a metadata file describing an anime platform, but the current `src/App.tsx` is a personal birthday-note microsite for Xushnud. It is therefore not counted as a separate active Selecon TV product until the repository's intended purpose is clarified.
- `miniish-platform` is the older MiniIsh prototype; `bekiuz_build-1098e` is a BEKIUZ BUILD mirror; `zuxrash-ai` is a static prototype while `zuxrash_ai` is the canonical Worker; and `JJK-Cursed-Game` is the older prototype behind `jjk-cursed-arena`.


## Fresh GitHub audit — 2026-12-02 08:54 Asia/Tashkent

### Account and portfolio snapshot

- Authenticated GitHub account: `bekiuz`; repository inventory: **49** non-archived repositories.
- Active product registry: **31** products; the remaining **18** repositories are tracked separately as legacy, mirrors, prototypes, empty repositories, or unrelated projects.
- Branch inventory across the 31 active repositories: **62** branches.
- Current global open-PR search: **24** open pull requests. Mergeability is evaluated per PR; this snapshot does not infer that all open PRs are ready to merge.
- The branch and main-commit details below were fetched directly from GitHub API. Workflow status is the latest observed run on each repository's `main` branch, not a PR-head check.

### Active repository branches, latest main commits, and main Actions

| Faol mahsulot | Repository | Branchlar | Main commit / sana | Main Actions |
|---|---|---|---|---|
| BEKIUZ AI Manager | `bekiuz-ai_agnet` | `feat/automatic-telegram-bot-detection`, `feat/manager-approval-center`, `feat/telegram-bot-autodetect-verification`, `feature/portfolio-sync-batched-scan-2026-11-26`, `feature/telegram-owner-agent`, `main` | `aee9de9` · 2026-11-25 | success #78 · 2026-11-25 |
| AI Workers | `bekiuz-ai-workers` | `main`, `security/strict-cors-tests-2026-11-27` | `fa97560` · 2026-11-22 | main run topilmadi |
| AI Core Worker | `bekiuz-ai` | `huggingface-space`, `main`, `zuxrash-ai` | `316c49c` · 2026-11-05 | success #8 · 2026-11-05 |
| Nexus / Forge | `bekiuz-nexus` | `main` | `62ffc9f` · 2026-10-14 | success #13 · 2026-10-14 |
| Nari AI | `nari_ai` | `apk-ready`, `main`, `security/firebase-id-token-verification-2026-11-27`, `verify-nari-apk-build` | `c046a03` · 2026-11-27 | success #94 · 2026-11-27 |
| Zuxrash AI | `zuxrash_ai` | `main`, `test/worker-api-contract-2026-11-30` | `3d41b70` · 2026-10-26 | success #2 · 2026-10-26 |
| Android Assistant | `zuxrash-android-assistant` | `main`, `security/read-only-apk-ci-2026-11-28` | `7d1a789` · 2026-12-01 | success #59 · 2026-12-01 |
| BEKIUZ Company | `bekiuz-company` | `ai-agent-foundation`, `main` | `e49cbbb` · 2026-11-15 | success #14 · 2026-11-15 |
| BEKIUZ Build | `BEKIUZ_BUILD` | `main` | `cf91e47` · 2026-10-29 | success #81 · 2026-10-29 |
| BEKIUZ Usta | `BEKIUZ-Usta` | `automation/validation-tests-2026-11-29`, `main` | `e206ffe` · 2026-12-01 | failure #6 · 2026-12-01 |
| Market AI | `BEKIUZ-Market-AI` | `automation/ai-status-copy-2026-11-29`, `main` | `bca0153` · 2026-12-01 | success #9 · 2026-12-01 |
| BiznesOS | `BiznesOS` | `automation/inventory-tests-2026-11-29`, `main` | `a59cad8` · 2026-12-01 | success #6 · 2026-12-01 |
| MiniIsh 2.0 | `MiniIsh-2.0` | `fix/task-validation-and-safe-render-2026-11-30`, `main` | `bb4cfa6` · 2026-12-01 | failure #6 · 2026-12-01 |
| Odina Chocolate Universe | `odina-chocolate-universe` | `main` | `e0106f0` · 2026-11-14 | workflow topilmadi |
| ODIY IELTS | `odiy-ai` | `main` | `34293f8` · 2026-11-10 | success #45 · 2026-11-10 |
| Aqlli Ustoz | `aqlli-ustoz` | `ci/history-limits-2026-12-01`, `main` | `4121b48` · 2026-11-18 | main run topilmadi |
| CodeQuest-UZ | `CodeQuest-UZ` | `feat/progress-storage-validation-2026-12-01`, `main` | `b183c14` · 2026-12-01 | success #6 · 2026-12-01 |
| BEKIUZ TRADE AI | `BEKIUZ-TRADE-AI` | `ci/trade-ai-regression-2026-12-01`, `main` | `1273fd3` · 2026-11-18 | main run topilmadi |
| ClipForge | `ClipForge` | `automation/ai-status-copy-2026-11-29`, `main` | `f0bcde9` · 2026-12-01 | success #7 · 2026-12-01 |
| OvozAI | `OvozAI` | `automation/long-text-speech-2026-11-29`, `main` | `21c2843` · 2026-12-01 | success #6 · 2026-12-01 |
| JJK Cursed Arena | `jjk-cursed-arena` | `fix/pages-actions-v5-2026-11-26`, `main` | `c5d035e` · 2026-11-24 | failure #26 · 2026-11-24 |
| Bekiuz Driving | `bekiuz.driving` | `fix/local-save-validation-2026-12-02`, `main` | `668fc6d` · 2026-11-09 | success #31 · 2026-11-09 |
| Uzb Royale | `uzb-royale` | `main` | `4ad3339` · 2026-10-18 | success #12 · 2026-10-18 |
| AnimeLab | `animelab` | `animelab-drawing-studio-v2`, `main` | `0cb75fd` · 2026-10-30 | main run topilmadi |
| Bekiuz DubLab | `bekiuz-dublab` | `fix/cleanup-failed-video-uploads-2026-11-28`, `main` | `aca8ed5` · 2026-11-21 | success #4 · 2026-11-21 |
| Bekiuz Music Bot | `bekiuz-music-bot` | `main` | `611152d` · 2026-10-29 | success #31 · 2026-10-29 |
| Heiyin TV Dublaj Studio | `heiyin-tv-dublaj-studio` | `main` | `fd809c4` · 2026-11-20 | success #72 · 2026-11-20 |
| BEKIUZ Dictator | `BEKIUZ-DICTATOR` | `automation/strict-command-router-2026-12-01`, `main` | `a76fbe7` · 2026-11-20 | main run topilmadi |
| KunAI | `KunAI` | `feature/kunai-backup-2026-11-25`, `main` | `7c0e50a` · 2026-12-01 | success #6 · 2026-12-01 |
| BEKIUZ UZBEKISTAN | `BEKIUZ-UZBEKISTAN` | `fix/osm-exporter-idempotent-2026-11-30`, `fix/osm-exporter-idempotent-2026-12-01`, `main` | `8f27b2e` · 2026-11-30 | cancelled #27 · 2026-11-30 |
| SKILLMATCH | `kino` | `main` | `7743c1a` · 2026-11-14 | success #2 · 2026-11-14 |

### Main-branch workflow summary

- **21** repositories have a latest observed main workflow conclusion of `success`.
- **3** latest main workflows failed: BEKIUZ Usta (#6), MiniIsh 2.0 (#6), and JJK Cursed Arena (#26).
- **1** latest main workflow was cancelled: BEKIUZ UZBEKISTAN (#27).
- **6** repositories had no main-branch workflow run returned: AI Workers, Odina Chocolate Universe, Aqlli Ustoz, BEKIUZ TRADE AI, AnimeLab, and BEKIUZ Dictator.
- A successful workflow is not a substitute for browser, Android, Windows, Minecraft, or real-service end-to-end testing.

### New review work — AI Manager Telegram webhook

- Updated existing draft PR [#5](https://github.com/bekiuz/bekiuz-ai_agnet/pull/5), adding eight focused webhook tests and fixing the top-level Worker route so `/telegram/webhook` reaches the handler.
- Help/status/projects commands remain available without the Workers AI binding; free-text planning returns `AI_NOT_CONFIGURED` before the Telegram update ID is stored when AI is unavailable.
- The first CI run #125 exposed the missing route and failed 7 of 18 tests. After the fix, GitHub Actions **run #127 passed** on head `aa182a4`: syntax check passed and **19/19 tests passed**.
- Telegram's HTTP endpoint is mocked in tests. No live bot or external message was used.
- PR #5 remains Draft and open for review.

### Current review cautions

- AI Manager PR #4 remains Draft and mergeable; its portfolio/migration tests have been passing in the earlier PR CI runs. Production D1 was not queried or changed in this run.
- AI Manager PR #5 remains Draft and mergeable; latest test file awaits a CI run on its current head.
- Bekiuz Driving PR #1 remains Draft and mergeable at `ae532b4`; its prior PR CI run #35 was reported successful in the PR history, while main's latest workflow is older (#31).
- CodeQuest-UZ PR #1 is currently reported by GitHub as non-mergeable; do not merge until the reason and latest checks are reviewed.
- BEKIUZ Usta and MiniIsh Pages failures are still distinct from their application regression-test PRs. The latest main workflow failures need owner-side Pages permission/configuration review.
- No PR was merged, no production deploy or database migration was run, no secrets or paid services were changed, and no external user message was sent.


## Latest audit results — 2026-12-02 (morning)

### Fresh account and review snapshot

- GitHub inventory returned **49 repositories** for the linked `bekiuz` account.
- Global open-PR search returned **25 open pull requests**. The active product portfolio remains **31 products**; the other 18 repositories remain separately classified as legacy, mirrors, prototypes, empty repositories or other projects.
- The new BiznesOS draft PR [#2](https://github.com/bekiuz/BiznesOS/pull/2) adds local CSV exports for the full sales history and stock inventory. CSV cells escape quotes, commas and newlines, prefix spreadsheet-formula-like text safely, and preserve Uzbek text with a UTF-8 BOM.
- BiznesOS Actions runs **#15 and #16 passed** on current head `bc053a4`, including CSV utility tests and parsing of the app's inline browser scripts. The first inline-script test attempt exposed an over-escaped regular expression; it was corrected before the passing runs.
- BiznesOS PR #2 remains Draft and open. Existing PR #1 remains Draft and is reported non-mergeable; neither PR was merged.

### Safety and verification boundary

- CSV export is generated in the browser. No product or sales data is uploaded; existing localStorage and JSON backup formats remain unchanged.
- The CSV files are convenience reports, not official fiscal or accounting documents.
- No PR was merged, no production deployment or database migration was run, no secrets or paid services were changed, and no external user message was sent.

### Deployment blockers reconfirmed from workflow logs

- **BEKIUZ Usta** and **MiniIsh 2.0** main workflow run #6 both stop at `Configure Pages`. Their logs explicitly report `Create Pages site failed: Resource not accessible by integration`; the site artifact upload and deploy jobs are skipped. This is an owner-side Pages enablement/integration-permission blocker, not an application build failure.
- **JJK Cursed Arena** main workflow run #26 passes the game JavaScript check, Pages configuration and artifact upload, but `deploy-pages@v4` reports `Found 0 artifact(s)` and cannot find the `github-pages` artifact. The action-upgrade PR #1 remains the review path; no deployment retry was triggered.
- **BEKIUZ UZBEKISTAN** main workflow run #27 remains cancelled. Draft PR #2's idempotent OSM export change is documented as passing its Python pipeline CI, but an actual Minecraft Java test still requires a backed-up test world.


## Follow-up audit — 2026-12-03 08:13 Asia/Tashkent

- Fresh linked-account inventory returned **49 repositories** for owner `bekiuz` (all listed repositories use `main` as their default branch).
- Global open-PR search returned **25 open pull requests**. This is one more than the previous 24-PR snapshot; counts are based on the current GitHub search response, not inferred from earlier reports.
- The 31-product active portfolio remains the current working registry. This run did not independently re-verify every product's latest workflow run or branch count, so those fields are not represented as newly refreshed facts.
- Newly visible open PRs in this snapshot include BiznesOS #2 (CSV reports), Nari AI #3 (Firebase ID-token verification), MiniIsh 2.0 #1 (safe task rendering), Zuxrash AI #1 (Worker API contract tests), and OvozAI #1 (long-text speech queue). Existing open PRs were retained; no PR was merged.
- AI Manager PR #4 and owner-agent PR #5 were fetched directly. Both remain open and Draft; PR #4 is reported mergeable. The Telegram owner-agent implementation remains planning-only and explicitly states that it does not edit repositories or deploy.
- The AI Manager repository currently exposes six branches: `main`, `feature/portfolio-sync-batched-scan-2026-11-26`, `feature/telegram-owner-agent`, `feat/automatic-telegram-bot-detection`, `feat/manager-approval-center`, and `feat/telegram-bot-autodetect-verification`.
- SKILLMATCH's `bekiuz/kino` README was re-read. It confirms a frontend-only MVP; real authentication, server database, AI assessment, verified skills, and live vacancies are not connected. Its package.json was not found at repository root, consistent with the documented no-build static prototype.
- No repository code was changed in this audit. This entry records the inventory facts above only; no CI result is claimed for this documentation update.
- No PR merge, production deployment, production database migration/data change, secret/API-key change, paid-service activation, or external user message was performed.
