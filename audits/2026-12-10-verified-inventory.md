# BEKIUZ GitHub Inventory — 2026-12-10

## Verified account inventory
- Authenticated owner-filtered repository listing returned **50 repositories** for `bekiuz` (page size 100, offset 0).
- All 50 returned repositories report default branch `main` and `archived: false`.
- Open PR search scoped to `org:bekiuz is:open` returned **31 PRs**.
- This corrects the previous 49-repository inventory. The earlier count was incomplete.

## Portfolio and extra repositories
The named portfolio repositories are present, including AI Manager, AI Workers, AI Core Worker, Nexus, Nari AI, Zuxrash AI, Android Assistant, Company, Build, Usta, Market AI, BiznesOS, MiniIsh, Odina, ODIY, Aqlli Ustoz, CodeQuest, TRADE AI, ClipForge, OvozAI, JJK Arena, Driving, Uzb Royale, AnimeLab, DubLab, Music Bot, Heiyin TV, Dictator and KunAI.

Additional repositories also exist, including `selecon.tv_bot`, `Selecon-tv`, `Selecon-tv2`, `salecon-tv`, `modern-academy-bot`, `kino`, `film_bot`, `anime_bot`, `naricham`, `naricham-backend`, `oazis-fastfood-bot`, `telegram-course-bot`, `love-story-site`, `bekiuz-ai`, `zuxrash_ai`, `zuxrash-ai`, `miniish-platform`, `zuxrash_bot`, `open.jarvis`, `JJK-Cursed-Game`, `BEKIUZ-UZBEKISTAN` and `BEKIUZ-LoveStory`. Repository presence alone does not establish that each is an active product.

## Selected branch and commit evidence
- CodeQuest-UZ branch search returned exactly `main`, `feat/progress-storage-validation-2026-12-01`, and `fix/progress-json-backup-2026-12-06`; the continuation cursor returned no further branches.
- AI Manager branch search returned 10 branches on the first page and a continuation cursor; pagination is not complete.
- AI Workers branches returned `main` and `security/strict-cors-tests-2026-11-27` (cursor remains). Nari AI returned `apk-ready`, `main`, `security/firebase-id-token-verification-2026-11-27`, and `verify-nari-apk-build` (cursor remains). BiznesOS returned `automation/inventory-tests-2026-11-29`, `feature/csv-reports-2026-12-02`, and `main` (cursor remains).
- Recent CodeQuest-UZ commits include `b183c149` (2026-12-01, “Document local backup and restore”), `25040aa` (2026-12-01, “Add safe local data backup and restore”), and `4799bffd` (2026-11-25).
- Recent AI Workers commits include `fa97560` (2026-11-22, “Fix Developer AI source scan syntax”).
- Recent Nari AI commit returned is `c046a03` (2026-11-27, “Remove misplaced test file from main”).

## CI verification boundary
- Combined commit-status requests for CodeQuest-UZ PR #2 head `69c2861` and AI Manager PR #9 head `4be7b8d` returned no status entries; the separate workflow-run lookup is more specific.
- CodeQuest-UZ PR #2 is open and draft; current head `69c2861` has workflow run #3 completed with conclusion `success` (run ID `47605681847`). This verifies that workflow run for that exact head.
- AI Manager PR #9 is open and draft; current head `4be7b8d` has workflow run #140 completed with conclusion `success` (run ID `47979889131`).
- AI Workers PR #1's previously reported run #? is not freshly revalidated in this pass. The current portfolio-wide CI audit remains incomplete.
- The 31 open PRs have not all had their diffs, head commits and workflow runs inspected.

## Outstanding work
1. Exhaust remaining branch-search cursors for AI Manager, AI Workers, Nari AI and BiznesOS; enumerate branches for every other portfolio repository.
2. Fetch the latest commit for each repository and check workflow runs for relevant heads.
3. Review all 31 open PRs and distinguish stale, stacked and current work.
4. Reconcile the central portfolio's 2026-11-25 snapshot with verified current facts.
5. For each active project, inspect its source before choosing a non-duplicative code change and test.

## Safety
This audit is documentation only. No PR was merged, no production deployment or database mutation was made, no secret was changed, no paid service was activated, and no end-user message was sent.
