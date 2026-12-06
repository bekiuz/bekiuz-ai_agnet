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


## Verified GitHub inventory — 2026-12-04

### Repository and PR snapshot
- The linked account's owner-filtered repository listing returned **48 repositories** (page size 100, offset 0). This is the current accessible inventory, not the previously reported 49.
- Global open-PR search scoped to `org:bekiuz` returned **26 open pull requests**. This includes the existing AI Manager PRs #4 and #5; no PR was created during this audit.
- All 48 returned repositories use `main` as their default branch.
- The list contains several separately named legacy/prototype repositories (including the Selecon family, `JJK-Cursed-Game`, `miniish-platform`, `zuxrash-ai`, and `bekiuz_build-1098e`). Do not count these as distinct active products without confirming their canonical role.

### Sampled branch and commit verification
Branch search and latest-commit search were completed for these 16 active repositories:
| Repository | Branches found | Latest commit |
|---|---|---|
| `nari_ai` | `main`, `apk-ready`, `security/firebase-id-token-verification-2026-11-27`, `verify-nari-apk-build` | `c046a03` — remove misplaced test file from main |
| `zuxrash_ai` | `main`, `test/worker-api-contract-2026-11-30` | `3d41b70` — fix deploy workflow secret expressions |
| `zuxrash-android-assistant` | `main`, `security/read-only-apk-ci-2026-11-28` | `7d1a789` — clarify offline Vosk wake-word documentation |
| `bekiuz-company` | `main`, `ai-agent-foundation`, `audit/accessibility-skip-link-2026-12-03` | `e49cbbb` — Workers AI tool schema |
| `BEKIUZ_BUILD` | `main` | `cf91e47` — site cache/assets |
| `BEKIUZ-Usta` | `main`, `automation/validation-tests-2026-11-29` | `e206ffe` — app documentation |
| `BEKIUZ-Market-AI` | `main`, `automation/ai-status-copy-2026-11-29` | `bca0153` — app documentation |
| `BiznesOS` | `main`, `automation/inventory-tests-2026-11-29`, `feature/csv-reports-2026-12-02` | `a59cad8` — app documentation |
| `MiniIsh-2.0` | `main`, `fix/task-validation-and-safe-render-2026-11-30` | `bb4cfa6` |
| `odina-chocolate-universe` | `main` | `e0106f0` |
| `odiy-ai` | `main` | `34293f8` |
| `aqlli-ustoz` | `main`, `ci/history-limits-2026-12-01` | `4121b48` |
| `CodeQuest-UZ` | `main`, `feat/progress-storage-validation-2026-12-01` | `b183c14` |
| `BEKIUZ-TRADE-AI` | `main`, `ci/trade-ai-regression-2026-12-01` | `1273fd3` |
| `ClipForge` | `main`, `automation/ai-status-copy-2026-11-29` | `f0bcde9` |
| `OvozAI` | `main`, `automation/long-text-speech-2026-11-29` | `21c2843` |

Branch and latest-commit sampling for the other 32 repositories remains outstanding; the table above is not a complete branch audit.

### Pull requests found
The 26 open PR search results include work in Company, AI Manager, BiznesOS, Driving, CodeQuest, Aqlli Ustoz, TRADE AI, Uzbekistan, Dictator, MiniIsh, Zuxrash AI, Market AI, ClipForge, Usta, OvozAI, Nari AI, DubLab, Android Assistant, AI Workers, KunAI, JJK Arena, and AnimeLab. Search results were used as an inventory; individual PR diffs and check suites were not all reviewed.

### CI verification boundary
- AI Manager PR #4 workflow run **#135** completed successfully on 2026-12-03 for head commit `ec411a51365760e79ff195910d5b1b74c0416c38`.
- Run #134 also completed successfully.
- The latest sampled Actions run is a PR-triggered workflow; it is not evidence of a production deployment.
- CI runs and detailed job results for every active repository were not all fetched in this run.

### Next work
1. Complete branch, latest commit, and Actions run sampling for the remaining active repositories.
2. Review each open PR's diff and check suite before deciding whether to update it.
3. Prioritize the AI Manager's repository executor only after reviewing its existing implementation and approval boundaries.
4. Keep all changes in isolated branches and Draft PRs. Do not merge, deploy, migrate production data, or alter secrets without explicit owner approval.

### Daily audit safety
This audit was read-only across the product repositories. The only planned write from this run is this portfolio documentation update on a separate branch; no application code, production data, secrets, or deployment settings are changed.


## Audit correction — 2026-12-05

The earlier 2026-12-04 inventory figures were corrected after a fresh owner-filtered GitHub listing and global open-PR search:

- Repository listing returned **49 repositories** (owner `bekiuz`, page size 100, offset 0). The earlier 48 count was a reporting error.
- Open-PR search returned **27 open pull requests** (query `org:bekiuz is:open is:pr`, top 100).
- All 49 repository entries report `main` as the default branch.
- This does not mean all 49 are active products; the existing canonical/legacy classification still requires review.

### CodeQuest-UZ PR #1 review correction

The current PR head is `e8129eb2fcdaafd9571f747f3c4fdc6372392f92` on `feat/progress-storage-validation-2026-12-01`. Its `index.html` does load `progress.js`, initialize through `CodeQuestProgress.loadProgress()`, and save through `CodeQuestProgress.saveProgress()`. A previous review comment claiming the helper was not wired is stale and has been corrected.

A separate regression remains: the PR version of `index.html` removes the JSON progress backup/import-export panel present on `main`. The PR remains open and non-mergeable; backup compatibility and browser-level integration checks are still needed. No merge or deployment was performed.

### Verification boundary for 2026-12-05

- Repository inventory and open-PR search were refreshed.
- CodeQuest-UZ PR #1 metadata and full patch were inspected.
- No application code was changed and no new CI run was initiated in this audit.
- Branch/commit/CI verification for all 49 repositories is still incomplete; the prior 16-repository sample must not be presented as a complete audit.


## Automation follow-up — 2026-12-05 08:52 Asia/Tashkent

### Fresh checks
- Owner-filtered repository listing succeeded for `bekiuz`; the latest verified inventory remains 49 repositories.
- The PR search query `user:bekiuz is:pr is:open` succeeded and returned existing review work including AI Manager #4/#5/#6, CodeQuest-UZ #1, BiznesOS #2, Company #2, Driving #1, JJK Arena #1, KunAI #1 and Nari AI #1.
- The global query `org:bekiuz` is invalid for this personal account; use `user:bekiuz` for future PR searches.
- Read CodeQuest-UZ `README.md`, `main/index.html`, and `feat/progress-storage-validation-2026-12-01/index.html`.

### CodeQuest-UZ PR #1 — confirmed integration regression
- The PR branch loads `progress.js` and calls `CodeQuestProgress.loadProgress()` / `saveProgress()`; the earlier claim that the helper was not wired is incorrect.
- The PR branch's quiz markup does not include the JSON backup panel or its import/export handlers.
- The current `main/index.html` contains the backup panel, but its inline quiz still uses the older direct `localStorage` implementation. Simply copying the old panel onto the PR branch would not complete a safe integration; backup must be adapted to the validated helper and storage fallback.
- The README describes JSON backup/restore as an existing feature, so this is a user-visible regression to resolve before merge.
- `progress.js` was not found at the repository root through the contents API; do not assume its path until the actual tree/path is confirmed.

### Work completed
- Created isolated branch `audit/automation-followup-2026-12-05` from the verified inventory branch.
- This follow-up is documentation-only; no application source, tests, secrets, production data, or deployment settings were changed.
- No CI result is claimed until a workflow run for this new commit is returned.
- No PR was merged and no production deployment or migration was performed.

### Next practical steps
1. Fetch CodeQuest-UZ PR #1's complete changed-file list and identify the actual progress helper path.
2. Add backup export/import using the validated progress schema and gracefully handle unavailable browser storage.
3. Add regression tests for invalid backup data, oversized files, wrong app/version, duplicate question IDs, and cancelled restore.
4. Fetch Actions runs and branch/commit details for the remaining active repositories; the prior 16-repository sample is not a complete audit.

## 2026-12-06 verified follow-up

- GitHub account inventory returned 49 accessible repositories; all 49 report `main` as the default branch.
- Open-PR search returned 28 results. A separately fetched CodeQuest-UZ PR #2 was not yet present in search results, so the verified minimum is 29 open PRs; search indexing may lag.
- CodeQuest-UZ PR #2 (`fix/progress-json-backup-2026-12-06`) adds versioned JSON backup validation, UI export/import controls, and five regression tests. PR is open, draft, and reported mergeable; CI has not started/returned at audit time.
- Repository-wide branch, latest-commit and Actions-log verification for all 49 repositories is not complete. Do not infer CI health from the repository inventory.
- No PR was merged and no production deployment, database mutation, secret change, paid service activation, or external user notification was performed.


## Automation follow-up — 2026-12-06 08:55 Asia/Tashkent

### Fresh GitHub snapshot
- `search_repositories` query `user:bekiuz` returned **49 repositories** (page 1, per_page 100). All 49 returned entries report `main` as their default branch.
- `search_prs` query `user:bekiuz is:open is:pr` returned **29 open PRs**. This is a fresh search snapshot; individual checks are not implied.
- CodeQuest-UZ branch search returned `main`, `feat/progress-storage-validation-2026-12-01`, and `fix/progress-json-backup-2026-12-06`.

### CodeQuest-UZ PR #2 follow-up
- Reviewed the PR branch `index.html`, `backup.js`, and `tests/backup.test.cjs`.
- Added one regression test for a failed second storage write, verifying that the old XP and earned-question values remain intact after rollback.
- Commit: `69c2861385882e5f332651c1b542bec28b2e11b0` on `fix/progress-json-backup-2026-12-06`.
- Added a PR conversation note describing the new test and validation boundary: https://github.com/bekiuz/CodeQuest-UZ/pull/2
- Actions lookup for the new commit returned no workflow runs. The connector session did not provide a local Node runtime, so no test is claimed as executed or passing.
- Review boundary: the backup module is present and wired in the PR branch. Browser interaction and full regression suite still require CI/browser verification.

### Remaining gaps
- The 49-repository inventory and 29-PR search are verified, but branch heads, latest commits, and Actions results have not been sampled for all 49 repositories.
- The installed-repository listing endpoint returned only 15 entries for the broad `bekiuz` query; do not treat that endpoint's result as the complete inventory. The dedicated `user:bekiuz` repository search returned 49.
- Do not claim the entire active product portfolio was code-reviewed in this run. The work above is limited to repository/PR inventory and the CodeQuest-UZ follow-up.

### Safety
- No PR merged; no production deploy, production data mutation, secret/API-key change, paid service activation, or external user message.
