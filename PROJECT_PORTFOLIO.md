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


## Verified daily audit — 2026-12-21

### GitHub inventory
- Authenticated owner: `bekiuz`.
- Repositories visible under the owner filter: **53**; all 53 returned `archived=false` and default branch `main`.
- Open pull requests returned by the owner-scoped GitHub search: **41**. This is a search result count, not a complete code review of every PR.
- Additional repositories visible beyond the named active-product list include the Selecon TV family, `modern-academy-bot`, `naricham`, `naricham-backend`, `zuxrash_bot`, `open.jarvis`, `BEKIUZ-UZBEKISTAN`, `BEKIUZ-LoveStory`, `bekiuz-penguin-love-museum`, `oqila-love-story`, and `BEKIUZ-AI-Media-Manager`. Their product/maintenance status must be confirmed before treating them as active.

### Verified changes and current review items
- **BEKIUZ Company**: PR [#9](https://github.com/bekiuz/bekiuz-company/pull/9), branch `daily/company-mobile-contact-polish-20261221`, head `c1bcd32904fab02b7ef7b624188d6ca22dba48d1`. It changes `index.html` with mobile layout refinements, focus/touch improvements, reduced-motion handling, and a truthful Telegram popup-blocked fallback. PR is open, draft, and GitHub reports mergeable. No workflow run was returned for the short SHA query; use the full head SHA for a definitive CI lookup. Browser/device testing remains outstanding.
- **BEKIUZ Company**: PR [#8](https://github.com/bekiuz/bekiuz-company/pull/8) adds contact-form accessibility/autofill improvements. PR [#9] is a newer mobile/contact polish change; compare overlap before further edits.
- **BEKIUZ AI Manager**: PR [#11](https://github.com/bekiuz/bekiuz-ai_agnet/pull/11) remains an open portfolio-audit PR. The portfolio file on `main` had audit date 2026-11-25 when fetched on 2026-12-21; this section records the newer verified inventory without changing `main`.
- **Other open PRs**: 41 results were returned in the owner-scoped search. They include existing work in BiznesOS, KunAI, CodeQuest-UZ, Nari AI, AI Workers, Android Assistant, JJK Cursed Arena, AnimeLab, Usta, Market AI, ClipForge, OvozAI, DubLab, Dictator, and other repositories. Do not assume these PRs are passing or ready to merge without checking each head commit and workflow.

### Audit boundaries
- The repository inventory and open-PR search were refreshed. Branch lists were fully retrieved for `bekiuz-company` (17 branches including `main`) and `bekiuz-ai_agnet` (12 branches including `main`); the other 51 repositories still require branch-by-branch verification.
- The latest Company main commit returned by commit search is `a41a9f1419829fd8c3ea79194bc58ce44f184331` (2026-12-20).
- No production deploy, PR merge, database change, secret change, paid service activation, or user-facing message was performed.


## Verified daily audit — 2026-12-22

### Owner-scoped inventory
- Authenticated GitHub owner: `bekiuz`.
- Repository list returned **53** repositories; all 53 were non-archived and used default branch `main`.
- Owner-scoped open-PR search returned **42** results. This is a search result count, not evidence that all 42 PRs were individually reviewed.
- The current product map has 28 priority rows above; additional repositories listed under maintenance/legacy still need owner confirmation before being treated as active products.

### Verified PR-head CI
- **BEKIUZ AI Manager PR #12** — head `573e291e770a3f0b5a8d2f1c771802ae1cf6df08`; workflow `BEKIUZ AI Manager checks`, run **50722363584**, completed **success**.
- **BEKIUZ AI Workers PR #1** — head `6377140128c6b87443d738f9dffa57ffc10b6bbb`; workflow `Developer AI Worker checks`, run **45935945501**, completed **success**.
- **Nari AI PR #3** — head `f2bc00d1ac518a7228b2adac72c3cb66341093bd`; workflow `Nari AI CI`, run **46103012704**, completed **success**.
- **Zuxrash Android Assistant PR #1** — head `88148a3d5c47ba2163b91360cbd7e7133ec914de`; workflow `Build Zuxrash AI APK`, run **46102345653**, completed **success**. This confirms the CI APK build, not physical-device QA.
- **BEKIUZ Company PR #9** — head `c1bcd32904fab02b7ef7b624188d6ca22dba48d1`; no pull-request workflow run was returned for this exact head. Browser/mobile QA remains unverified.
- **BiznesOS PR #1** — head `7baf607355f6a49084a07c7816315260c3a29fe2`; no pull-request workflow run was returned, and GitHub currently reports the PR as not mergeable. Inspect its base/head conflict before further changes.

### Review coverage and limitations
- PR metadata and diffs were inspected for AI Manager #12, Company #9, AI Workers #1, Nari AI #3, BiznesOS #1, and Android Assistant #1.
- Branch inventory is not complete across all 53 repositories. The earlier verified branch snapshots for Company and AI Manager remain the only complete branch enumerations recorded here.
- No application-code changes were made in this audit run. No local test runner or device/browser test environment was used.
- Do not treat open PRs as passed or merge-ready based only on their descriptions. Check exact head SHA workflow runs and current mergeability before review.

### Safety
- No PR was merged; no production deploy, database/data mutation, secret change, paid-service activation, or real-user message was performed.


## Verified daily audit — 2026-12-23

### Owner-scoped GitHub inventory
- Authenticated owner filter: `bekiuz`.
- Repository list returned **53** repositories; all returned repositories are non-archived and use default branch `main`.
- Owner-scoped open pull-request search returned **43** results. This is a search result count, not a full review of every PR.
- Newly visible active work: **Aqlli Ustoz PR #2**, [Bound in-memory chat history to prevent unbounded growth](https://github.com/bekiuz/aqlli-ustoz/pull/2), created 2026-12-23. It introduces a 2,000-history LRU cap and removes empty user histories on `/start` and `/clear`. The PR description says runtime tests and live Telegram verification remain pending; no live bot check was performed.
- Aqlli Ustoz branches returned: `main`, `ci/history-limits-2026-12-01`, and `daily/aqlli-ustoz-bounded-chat-memory-20261223`.

### Newly verified repository coverage
- The owner-filtered repository list includes all named priority repositories and additional repositories such as the Selecon TV family, `naricham`, `naricham-backend`, `zuxrash_bot`, `open.jarvis`, `BEKIUZ-UZBEKISTAN`, `BEKIUZ-LoveStory`, `bekiuz-penguin-love-museum`, `oqila-love-story`, and `BEKIUZ-AI-Media-Manager`.
- The current inventory does not by itself prove that every repository is an active product. Keep maintenance/legacy classification until product status is verified.

### Audit boundaries
- Complete branch enumeration was performed for `aqlli-ustoz` in this run; the full branch lists for all 53 repositories have not been collected.
- No new application-code commit, regression test, lint, build, or local test run was performed in this audit.
- No PR was merged; no production deploy, database/data mutation, secret change, paid-service activation, or real-user message was performed.


## Verified daily audit — 2026-12-24

### Owner-scoped inventory
- Authenticated owner filter: `bekiuz`.
- Repository listing returned **53** repositories; each returned `archived=false` and default branch `main`.
- Owner-scoped open-PR search returned **43** results. This is a search result count, not a full review of every PR.
- All 29 named priority repositories were queried for branch names and most recent commit search results. The commit hashes below are abbreviated; the branch count includes `main`.

| Repository | Branch count | Latest commit (short SHA) |
|---|---:|---|
| `bekiuz-ai_agnet` | 12 | `aee9de9` |
| `bekiuz-ai-workers` | 2 | `fa97560` |
| `bekiuz-ai` | 3 | `316c49c` |
| `bekiuz-nexus` | 1 | `62ffc9f` |
| `nari_ai` | 4 | `c046a03` |
| `zuxrash_ai` | 2 | `3d41b70` |
| `zuxrash-android-assistant` | 2 | `7d1a789` |
| `bekiuz-company` | 18 | `09af46f` |
| `BEKIUZ_BUILD` | 1 | `cf91e47` |
| `BEKIUZ-Usta` | 3 | `b62f0d8` |
| `BEKIUZ-Market-AI` | 2 | `66da827` |
| `BiznesOS` | 3 | `1d61955` |
| `MiniIsh-2.0` | 2 | `bb4cfa6` |
| `odina-chocolate-universe` | 1 | `e0106f0` |
| `odiy-ai` | 1 | `34293f8` |
| `aqlli-ustoz` | 3 | `4121b48` |
| `CodeQuest-UZ` | 3 | `dd6370e` |
| `BEKIUZ-TRADE-AI` | 2 | `1273fd3` |
| `ClipForge` | 2 | `0b0f69a` |
| `OvozAI` | 2 | `5f62163` |
| `jjk-cursed-arena` | 2 | `c5d035e` |
| `bekiuz.driving` | 2 | `668fc6d` |
| `uzb-royale` | 1 | `4ad3339` |
| `animelab` | 2 | `0cb75fd` |
| `bekiuz-dublab` | 2 | `aca8ed5` |
| `bekiuz-music-bot` | 1 | `611152d` |
| `heiyin-tv-dublaj-studio` | 1 | `fd809c4` |
| `BEKIUZ-DICTATOR` | 2 | `a76fbe7` |
| `KunAI` | 3 | `521ef64` |

### Branch inventory snapshot
- `bekiuz-ai_agnet`: audit/daily-verified-2026-12-19; audit/github-inventory-2026-12-04; audit/verified-inventory-2026-12-21; feat/automatic-telegram-bot-detection; feat/manager-approval-center; feature/telegram-owner-agent; main (+ others)
- `bekiuz-ai-workers`: main; security/strict-cors-tests-2026-11-27
- `bekiuz-ai`: huggingface-space; main; zuxrash-ai
- `bekiuz-nexus`: main
- `nari_ai`: apk-ready; main; security/firebase-id-token-verification-2026-11-27; verify-nari-apk-build
- `zuxrash_ai`: main; test/worker-api-contract-2026-11-30
- `zuxrash-android-assistant`: main; security/read-only-apk-ci-2026-11-28
- `bekiuz-company`: main; ai-agent-foundation; audit/accessibility-skip-link-2026-12-03; daily/* (15 branches total); sales/new-year-offer-2026-12-23
- `BEKIUZ_BUILD`: main
- `BEKIUZ-Usta`: automation/validation-tests-2026-11-29; feature/include-project-name-in-share; main
- `BEKIUZ-Market-AI`: automation/ai-status-copy-2026-11-29; main
- `BiznesOS`: automation/inventory-tests-2026-11-29; feature/csv-reports-2026-12-02; main
- `MiniIsh-2.0`: fix/task-validation-and-safe-render-2026-11-30; main
- `odina-chocolate-universe`: main
- `odiy-ai`: main
- `aqlli-ustoz`: ci/history-limits-2026-12-01; daily/aqlli-ustoz-bounded-chat-memory-20261223; main
- `CodeQuest-UZ`: feat/progress-storage-validation-2026-12-01; fix/progress-json-backup-2026-12-06; main
- `BEKIUZ-TRADE-AI`: ci/trade-ai-regression-2026-12-01; main
- `ClipForge`: automation/ai-status-copy-2026-11-29; main
- `OvozAI`: automation/long-text-speech-2026-11-29; main
- `jjk-cursed-arena`: fix/pages-actions-v5-2026-11-26; main
- `bekiuz.driving`: fix/local-save-validation-2026-12-02; main
- `uzb-royale`: main
- `animelab`: animelab-drawing-studio-v2; main
- `bekiuz-dublab`: fix/cleanup-failed-video-uploads-2026-11-28; main
- `bekiuz-music-bot`: main
- `heiyin-tv-dublaj-studio`: main
- `BEKIUZ-DICTATOR`: automation/strict-command-router-2026-12-01; main
- `KunAI`: feature/kunai-backup-2026-11-25; fix/kunai-smoke-schema-check-2026-12-13; main

### Current PR and CI checks
- **AI Manager PR #12** remains open, draft, and mergeable. Its current head is `6ccd64117cea97b3a334cf9937b4267f13e23899`. The exact-head workflow `BEKIUZ AI Manager checks`, run **51236402447**, completed **success**.
- **Company PR #9** remains open, draft, and mergeable. Current head: `6a2aef9a2d399e73221433907aa7ea4af750851f`. No pull-request workflow run or commit status was returned for this exact head; browser/mobile QA remains outstanding.
- **Aqlli Ustoz PR #2** remains open, draft, and mergeable. Current head: `5a1efe8c58a2c8e1c01d77703bdee9adc242e85d`. No pull-request workflow run or commit status was returned for this exact head; runtime tests and live Telegram verification remain outstanding.
- Current owner-scoped open-PR results include Company #9, Aqlli Ustoz #2, AI Manager #12, Company #8, AI Manager #11 and #10, Company #7/#6/#5/#4/#3/#2, BiznesOS #1/#2, KunAI #1/#2, CodeQuest #1/#2, Nari AI #1/#3, AI Workers #1, Android Assistant #1, JJK Arena #1, plus the other results in the owner search.

### Verification boundaries
- Repository listing and owner-scoped PR search completed. Branch searches completed for all 29 named priority repositories; only branch names were requested, not full branch commit metadata.
- Latest-commit search completed for each of the 29 named priority repositories; it is a repository-scoped GitHub commit search, not a full commit-history audit.
- Exact-head workflow/status checks in this run were performed for AI Manager PR #12, Company PR #9 and Aqlli Ustoz PR #2 only.
- No application-code changes, local regression tests, lint, or build were performed in this run. No local runner or device/browser test environment was available through the GitHub connector.
- Additional account repositories include the Selecon TV family, `naricham`, `naricham-backend`, `zuxrash_bot`, `open.jarvis`, `BEKIUZ-UZBEKISTAN`, `BEKIUZ-LoveStory`, `bekiuz-penguin-love-museum`, `oqila-love-story`, and `BEKIUZ-AI-Media-Manager`; active-product status for these extras is not established by repository presence alone.

### Safety
- No PR was merged; no production deployment, database/data mutation, secret change, paid-service activation, or real-user message was performed.


## Verified daily audit — 2026-12-25

### Fresh GitHub inventory
- Authenticated owner filter: `bekiuz`.
- Repository listing returned **53** repositories, each with `archived=false` and default branch `main`.
- Owner-scoped open-PR search returned **46** results. This is a search result count; it is not a full review of all PR diffs.
- Newly surfaced open work since the previous inventory includes:
  - **BEKIUZ Usta PR #1** — Validate construction estimates and add regression tests.
  - **BEKIUZ Usta PR #2** — Protect saved-estimate CSV exports from spreadsheet formulas.
  - **BEKIUZ Company PR #10** — Add scoped starter website offer and sales checklist.
  - **BEKIUZ Company PR #11** — Improve Company contact reliability and form accessibility.
- Other current open items include Aqlli Ustoz #2, AI Manager #12, Company #8/#9, BiznesOS #1/#2, AI Workers #1, Nari AI #3, Android Assistant #1, KunAI #1/#2, CodeQuest #1/#2, and the other owner-search results.

### Fresh branch and commit checks
- **BEKIUZ Usta** branch search returned four branches: `automation/validation-tests-2026-11-29`, `feature/csv-export-safety`, `feature/include-project-name-in-share`, and `main`.
- **BEKIUZ Usta** latest repository commit returned by commit search: `b62f0d8f3b55344520e702093b4fce1330494c77`, dated 2026-12-23, message: “Add CSV export for saved house estimates”.
- **BEKIUZ Usta** push workflow for that exact commit: run **51250383391**, “Deploy static site to GitHub Pages”, completed **success**. This is a Pages workflow result, not full browser QA. Combined commit status endpoint returned no status entries.
- **BEKIUZ Company** branch search returned 21 branches, including `main`, the contact/accessibility branches, `daily/company-contact-ux-reliability-20261225`, and `feature/dec24-starter-offer`.
- Full branch and latest-commit refresh for the other 27 priority repositories was not completed in this run; do not reuse the 2026-12-24 snapshots as if they were checked today.

### Work completed and boundaries
- No application-code file was changed in this run.
- No regression test, lint, or local build was executed. The GitHub connector did not provide a local runtime or browser/device test environment.
- The current AI Manager PR #12 branch has an audit record through 2026-12-24; this 2026-12-25 entry was prepared for that existing review branch, but no new commit is claimed until GitHub confirms the write.
- No PR was merged; no production deploy, database/data mutation, secret change, paid-service activation, or real-user message was performed.


## Verified daily audit — 2026-12-26

### Owner-scoped GitHub inventory
- GitHub owner search returned **53 repositories** for `bekiuz`; all returned repositories are non-archived and use default branch `main`.
- Owner-scoped open-PR search returned **49 results**. This is a search result count, not a complete review of every PR.
- Additional newly active work surfaced today:
  - `bekiuz-company` PR [#12](https://github.com/bekiuz/bekiuz-company/pull/12), **Add branded responsive 404 page**, opened 2026-12-26. Draft, open, GitHub reports mergeable. Head `27c0a1a5bbcb70e5da9ec8297a77fdeb0928fd60`. The PR description reports standalone HTML/CSS and relative-link review; no exact-head workflow run was verified.
  - `BEKIUZ-UZBEKISTAN` PR [#3](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/3), **Fix Minecraft city-life villager NBT generation**, opened 2026-12-26. Draft, open, mergeable. Head `433accac3edf45faa0216b531394da2d64c2d410`. GitHub Actions runs **51873037418** and **51873027851** both completed successfully on this head.
  - `BEKIUZ-Usta` PR [#3](https://github.com/bekiuz/BEKIUZ-Usta/pull/3), **protect CSV project names from spreadsheet formulas**, opened 2026-12-25. Draft, open, mergeable. Head `0d495ae78a47d92ad7323b99457e2c7b261d7c62`. The commit-status endpoint returned no statuses; no CI pass is claimed.
- The owner-scoped open-PR result set also includes prior work across Company, Usta, AI Manager, Aqlli Ustoz, BiznesOS, KunAI, CodeQuest, Nari AI, AI Workers, Android Assistant, JJK Arena, OvozAI, DubLab and other repositories.

### Exact-head workflow verification
- **BEKIUZ AI Manager PR #12** — head `eb6077cee79988050b27a8aad347d62b270a6061`; workflow run **51720500743** completed **success** on 2026-12-25.
- **BEKIUZ Company main** — workflow run **51724005880** completed **success** on main commit `bafe71572e875f4c550f32e59fc5062efee0a6cd`. This is not PR #12's head; do not treat it as PR #12 CI.
- **BEKIUZ-Usta main** — workflow run **51250383391** completed **success** on main commit `b62f0d8f3b55344520e702093b4fce1330494c77`. This does not verify PR #3.
- **BEKIUZ-UZBEKISTAN PR #3** — workflow runs **51873037418** and **51873027851** completed **success** on its exact head.

### Verification boundaries
- The repository inventory and open-PR search were refreshed. A complete branch enumeration and latest-commit audit for all 28 named active product repositories was not completed in this run.
- No application-code changes, local regression tests, lint, or local builds were performed in this run.
- PR #12 on AI Manager remains open and draft; this audit updates its existing branch only. No PR was merged, no production deploy or database/data mutation occurred, no secrets changed, no paid service was activated, and no real-user message was sent.


## Verified daily audit — 2026-12-27

### Fresh owner-scoped inventory
- Authenticated GitHub owner: `bekiuz`.
- Repository listing returned **53 repositories**. All 53 are `archived=false` and use default branch `main`.
- Owner-scoped open-PR search returned **50 results**. This is a search result count, not a complete review of every PR diff.
- Newly surfaced work:
  - **BEKIUZ-Usta PR [#4](https://github.com/bekiuz/BEKIUZ-Usta/pull/4)** — “Fix CSV UTF-8 BOM and line endings”, opened 2026-12-26. Open, draft, mergeable. Head `ab7c78ccbca947d0b706e2cbfa70f8b92b9c2ad1`. Diff changes the CSV Blob prefix from literal escaped text to the actual JavaScript BOM escape and changes row separators to actual CRLF. Exact-head PR workflow lookup returned no runs; combined commit status returned an empty list. Browser download/import verification remains required.
  - **BEKIUZ Company PR [#12](https://github.com/bekiuz/bekiuz-company/pull/12)** — “Add branded responsive 404 page”, open, draft, mergeable. Current head `47e64ca175c9565b4ca0b4ea006b39e63aac4308`. Exact-head PR workflow lookup returned no runs.
  - **BEKIUZ-UZBEKISTAN PR [#3](https://github.com/bekiuz/BEKIUZ-UZBEKISTAN/pull/3)** — “Fix Minecraft city-life villager NBT generation”, open, draft, mergeable. Head `433accac3edf45faa0216b531394da2d64c2d410`. Exact-head workflow run **51873037418** (“Python map pipeline tests”, run #81) completed successfully; prior audit also recorded a second successful run on the same head.
- The open-PR search also returned existing work in AI Manager, Company, Usta, Aqlli Ustoz, BiznesOS, KunAI, CodeQuest, Nari AI, AI Workers, Android Assistant, JJK Arena, OvozAI, DubLab, and other repositories.

### Branch and commit verification
- **BEKIUZ AI Manager** branch search returned 13 branch names on the first page and a non-null pagination cursor; branch enumeration is therefore not yet complete.
- **BEKIUZ-Usta** branch search returned six branches: `automation/validation-tests-2026-11-29`, `feature/csv-export-safety`, `feature/include-project-name-in-share`, `fix/csv-formula-safety-2026-12-25`, `fix/csv-utf8-line-endings`, and `main`.
- Full branch and latest-commit refresh for all 29 named priority repositories was not completed in this run.

### Exact-head CI evidence
- **AI Manager PR #12** head `2a3ce1473e755fafb9c680d1e08ffcbbb57f7e34`: workflow run **51889929874**, “BEKIUZ AI Manager checks”, completed **success** on 2026-12-27.
- **BEKIUZ-Usta PR #4** head `ab7c78ccbca947d0b706e2cbfa70f8b92b9c2ad1`: no PR workflow run returned; combined status array empty. No CI pass is claimed.
- **Company PR #12** head `47e64ca175c9565b4ca0b4ea006b39e63aac4308`: no PR workflow run returned. No CI pass is claimed.
- **BEKIUZ-UZBEKISTAN PR #3** head `433accac3edf45faa0216b531394da2d64c2d410`: workflow run **51873037418** completed **success**.

### Work completed and verification boundaries
- Reviewed the complete diff for Usta PR #4 and verified the precise CSV BOM/CRLF correction in the branch patch.
- No application-code files were changed in this audit run. No local regression tests, lint, local build, browser download test, or device QA was executed.
- Repository inventory and owner-scoped open-PR search completed; branch enumeration and latest-commit refresh across all 29 priority repositories remain incomplete.
- AI Manager PR #12 remains open, draft, and mergeable. This update is documentation-only on its existing review branch.

### Safety
- No PR was merged; no production deployment, database/data mutation, secret change, paid-service activation, or real-user message was performed.


## Verified daily audit — 2026-12-28

### Fresh authenticated GitHub inventory
- Owner-filtered repository listing returned **53 repositories**; all returned repositories are non-archived and use default branch `main`.
- Owner-scoped open-PR search returned **53 results**. This is a search-result count, not a complete review of every PR.
- Newly surfaced open work on 2026-12-28:
  - **BEKIUZ-Usta PR [#5](https://github.com/bekiuz/BEKIUZ-Usta/pull/5)** — `fix: combine safe CSV export encoding and formula protection`, head `b0c96df6da6db21f879b92c72493050b1ff21790`. It consolidates the overlapping CSV fixes from PRs #3 and #4. Diff inspected: trims leading whitespace for formula detection, prefixes potentially active values with an apostrophe, preserves CSV quoting, uses a UTF-8 BOM and CRLF row separators. PR description reports 8 focused serializer assertions passed; browser download and Excel/LibreOffice import remain unverified.
  - **Aqlli Ustoz PR [#3](https://github.com/bekiuz/aqlli-ustoz/pull/3)** — `docs: clarify Python bot and Cloudflare Worker runtimes`, head `a40ebbfa5803ac31e69310e14aafd9af7ca74881`. Diff inspected. It documents the distinct Python bot and Cloudflare Worker runtimes, KV key families, Mini App validation boundary, and limitations of the in-memory Python cache. Documentation only; no live Telegram or production test.
  - **BEKIUZ Company PR [#13](https://github.com/bekiuz/bekiuz-company/pull/13)** — `Improve social sharing previews for Company website`, head `8d0255971569f68566212154e8117a24384b368a`. Diff inspected: adds canonical Open Graph URL and Twitter summary metadata. Browser/social-preview validation remains outstanding.
- Existing AI Manager PR [#12](https://github.com/bekiuz/bekiuz-ai_agnet/pull/12) remains open, draft and mergeable; current head recorded by PR metadata is `c1cddafb59014737646e8626540c394aae44511f`.

### Branch and commit coverage
- Branch searches were refreshed for five priority repositories: `BEKIUZ-Usta` (7 names returned), `aqlli-ustoz` (4), `bekiuz-company` (23), `bekiuz-ai_agnet` (13), and `zuxrash-android-assistant` (2).
- The branch search responses for these repositories included non-null pagination cursors; these are first-page snapshots, not exhaustive branch enumerations.
- The other 24 named priority repositories were not branch-refreshed in this run. Their previous branch counts/commit SHAs must not be presented as today's verified data.

### Exact-head workflow evidence
- **AI Manager PR #12** head `c1cddafb59014737646e8626540c394aae44511f`: workflow run **52052651085**, `BEKIUZ AI Manager checks`, completed **success**. This is the exact head currently recorded for PR #12.
- **BEKIUZ-Usta PR #5** head `b0c96df6da6db21f879b92c72493050b1ff21790`: no pull-request workflow runs returned.
- **Aqlli Ustoz PR #3** head `a40ebbfa5803ac31e69310e14aafd9af7ca74881`: no pull-request workflow runs returned.
- **BEKIUZ Company PR #13** head `8d0255971569f68566212154e8117a24384b368a`: no pull-request workflow runs returned.
- Empty workflow-run results are not CI passes. No local lint, build, browser, device, or live-service tests were run in this session.

### Work completed and boundaries
- Inspected diffs for Usta #5, Aqlli Ustoz #3, Company #13 and AI Manager #12.
- Updated this portfolio audit on the existing AI Manager PR branch; no application-code changes are claimed.
- The 53 repository and 53 open-PR counts are current search/list results only. A full per-PR review and exhaustive branch/latest-commit audit across all 29 priority products remain incomplete.
- Additional account repositories remain classified as maintenance/legacy until their active-product status is confirmed.

### Safety
- No PR was merged; no production deploy, database/data mutation, secret/API-key change, paid-service activation, or real-user message was performed.


### Expanded 29-project branch and latest-commit snapshot — 2026-12-28
Branch search returned the following first-page branch names for all 29 named priority repositories. Search responses included non-null cursors, so pagination is not claimed complete. Latest-commit search returned the listed default-branch commit SHA/message; dates were not surfaced in the compact result and are intentionally omitted.

| Repository | Branch names returned (first page) | Latest commit SHA | Latest commit message |
|---|---|---|---|
| `bekiuz-ai_agnet` | 13: audit branches, feat branches, feature branch, main | `aee9de9` | Automatically detect and group Telegram bot projects |
| `bekiuz-ai-workers` | 2: main, security/strict-cors-tests-2026-11-27 | `fa97560` | Fix Developer AI source scan syntax |
| `bekiuz-ai` | 3: huggingface-space, main, zuxrash-ai | `316c49c` | Fix ODIY prompt syntax |
| `bekiuz-nexus` | 1: main | `62ffc9f` | Keep prompt labels from bleeding into generated copy |
| `nari_ai` | 4: apk-ready, main, security/firebase-id-token-verification-2026-11-27, verify-nari-apk-build | `c046a03` | Remove misplaced test file from main |
| `zuxrash_ai` | 2: main, test/worker-api-contract-2026-11-30 | `3d41b70` | Fix Cloudflare secret expressions in deploy workflow |
| `zuxrash-android-assistant` | 2: main, security/read-only-apk-ci-2026-11-28 | `7d1a789` | Correct documentation for offline Vosk wake-word recognition |
| `bekiuz-company` | 23 returned | `bafe715` | docs: refine year-end sprint and scoped offer |
| `BEKIUZ_BUILD` | 1: main | `cf91e47` | Sync multi-page site cache and refresh animation assets |
| `BEKIUZ-Usta` | 7 returned | `b62f0d8` | Add CSV export for saved house estimates |
| `BEKIUZ-Market-AI` | 2: automation/ai-status-copy-2026-11-29, main | `66da827` | Use millisecond timestamps for live tree sync |
| `BiznesOS` | 5 returned, including expense-category feature branches | `1d61955` | Harden expense backup date and duplicate ID validation |
| `MiniIsh-2.0` | 3: fix/task-validation-and-safe-render-2026-11-30, main, security/backup-import-validation-2026-12-27 | `bb4cfa6` | Document local backup and restore |
| `odina-chocolate-universe` | 1: main | `e0106f0` | Initialize Odina Chocolate Universe repository |
| `odiy-ai` | 1: main | `34293f8` | Document browser-local ODIY AI tutor |
| `aqlli-ustoz` | 4: ci/history-limits, daily bounded-chat branch, docs runtime architecture branch, main | `4121b48` | Speak complete AI replies instead of truncating at 250 characters |
| `CodeQuest-UZ` | 3: feat/progress-storage-validation, fix/progress-json-backup, main | `dd6370e` | Add five practical web development quiz questions |
| `BEKIUZ-TRADE-AI` | 2: ci/trade-ai-regression, main | `1273fd3` | Add web Academy, glossary, demo quiz, journal, and AI tutor UI |
| `ClipForge` | 2: automation/ai-status-copy, main | `48c0485` | Validate real calendar dates and add CSV export |
| `OvozAI` | 2: automation/long-text-speech, main | `5f62163` | Add adjustable speech pitch control |
| `jjk-cursed-arena` | 2: fix/pages-actions-v5, main | `c5d035e` | Document mobile dash control |
| `bekiuz.driving` | 2: fix/local-save-validation, main | `668fc6d` | Fix pause, mobile input release and ad reward handling |
| `uzb-royale` | 1: main | `4ad3339` | Document improved shooting and aiming controls |
| `animelab` | 2: animelab-drawing-studio-v2, main | `0cb75fd` | Initialize AnimeLab project structure |
| `bekiuz-dublab` | 2: fix/cleanup-failed-video-uploads, main | `aca8ed5` | Clarify Uzbek-only translation in Dubbing Studio |
| `bekiuz-music-bot` | 1: main | `611152d` | Add YouTube runtime detection and host diagnostics |
| `heiyin-tv-dublaj-studio` | 1: main | `fd809c4` | Polish poster cards and remove empty hero artwork |
| `BEKIUZ-DICTATOR` | 2: automation/strict-command-router, main | `a76fbe7` | Add desktop voice assistant prototype |
| `KunAI` | 3: feature/kunai-backup, fix/kunai-smoke-schema-check, main | `521ef64` | Display recurring schedule on task cards |

### Current run boundary
- All 29 named priority repositories received a first-page branch search and a latest-commit search in this run. Because branch cursors were non-null, exhaustive branch pagination remains outstanding.
- Only five repositories have full PR-specific review in this run: AI Manager, Company, Usta, Aqlli Ustoz, and Android Assistant branch inventory. Full per-repo PR diffs and exact-head CI checks across the entire portfolio remain outstanding.
- AI Manager PR #12 was updated with the 2026-12-28 audit and branch/commit snapshot. Its updated head workflow run **52219145274** was queued at the time of check; do not call it passed until a later exact-head check reports completion.
