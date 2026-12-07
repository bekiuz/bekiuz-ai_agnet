# BEKIUZ GitHub audit — 2026-12-07

## Verified account inventory

- Installed repositories returned by GitHub search: 49.
- All 49 returned repositories report default branch `main`.
- All 49 returned repositories report `archived: false`. This does not prove every repository is an active product.
- Open pull requests returned by organization-scoped GitHub search: 29.
- The search response returned 29 PR records. This is the result count from the current organization-scoped query, not a guarantee that every possible PR outside the installation/search scope is included.
- This audit did not enumerate every branch, latest commit, or CI run for all 49 repositories.

## Selected project evidence

### CodeQuest-UZ

- Branches returned: `main`, `feat/progress-storage-validation-2026-12-01`, `fix/progress-json-backup-2026-12-06`.
- Recent commit search returned latest indexed commit `b183c149d89f792bcae3f2fbcf633c84e2885f9e` dated 2026-12-01, message: "Document local backup and restore".
- Open PR #2: Restore validated JSON progress backup controls.
- Open PR #1: Validate quiz progress storage and add regression CI.
- Do not assume earlier chat-reported SHAs or workflow results are current without fetching the exact PR head and workflow run.

### BEKIUZ AI Manager — bekiuz-ai_agnet

- Branches returned: `main`, `audit/automation-followup-2026-12-05`, `audit/github-inventory-2026-12-04`, plus feature branches for Telegram bot detection and approval center.
- Recent commit search returned latest indexed commit `aee9de923b36842921122c9f229d823b707959ca`, dated 2026-11-25.
- `PROJECT_PORTFOLIO.md` on default branch reports audit date 2026-11-25 and is stale relative to this inventory.
- Open PRs #4, #5, #6, #7 are returned by the current PR search.

## Current open PR sample

The organization-scoped search returned 29 records. Important open PRs include:
- CodeQuest-UZ #2 and #1
- AI Manager #7, #6, #5, #4
- AI Workers #1
- Nari AI #3 and #1
- Zuxrash AI #1
- Company #2
- BiznesOS #2 and #1
- MiniIsh 2.0 #1
- BEKIUZ Usta #1
- BEKIUZ Market AI #1
- OvozAI #1
- ClipForge #1
- DubLab #1
- JJK Cursed Arena #1
- AnimeLab #1
- Dictator #1
- KunAI #1
- Bekiuz Driving #1
- TRADE AI #1
- Aqlli Ustoz #1
- BEKIUZ Uzbekistan #1 and #2

## Required follow-up

1. Fetch exact PR metadata, head SHAs, checks, and review status for every open PR before changing any PR.
2. Enumerate branches and latest commits for all 49 repositories in batches.
3. Reconcile the 49-account repository inventory with the 28 named products and additional legacy/mirror repositories.
4. Run project-specific tests only in a safe non-production environment.
5. Keep all code changes on isolated branches and use Draft PRs.
6. Never merge, deploy, migrate production data, rotate secrets, enable paid services, or message real users without explicit owner approval.

## Evidence boundary

This file records only results returned by the connected GitHub search calls on 2026-12-07. It does not claim that all 49 repositories, all branch histories, or all CI workflows were fully audited.
