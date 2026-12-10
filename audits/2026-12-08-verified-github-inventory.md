# BEKIUZ GitHub Inventory — 2026-12-08

## Verified facts
- Authenticated GitHub repository listing for owner `bekiuz` returned 49 repositories (page size 100, offset 0).
- Every returned repository reported default branch `main`.
- Every returned repository reported `archived: false`.
- Open pull-request search for `org:bekiuz is:open is:pr` returned 30 results in the connector response. The displayed result sample contained 28 entries; use a fresh paginated/API-level enumeration before treating 30 as an exhaustive count.
- Repositories explicitly confirmed in the open-PR result sample include `bekiuz-ai_agnet`, `CodeQuest-UZ`, `bekiuz-company`, `BiznesOS`, `nari_ai`, `zuxrash_ai`, `MiniIsh-2.0`, `OvozAI`, `bekiuz-dublab`, `jjk-cursed-arena`, `animelab`, `KunAI`, `BEKIUZ-TRADE-AI`, `BEKIUZ-UZBEKISTAN`, `BEKIUZ-DICTATOR`, `BEKIUZ-Usta`, `BEKIUZ-Market-AI`, `ClipForge`, `zuxrash-android-assistant`, and `bekiuz-ai-workers`.

## Important caveats
- The repository listing verifies repository existence, default branch and archive flag only. It does not prove that every repository is an active product.
- A complete per-repository branch, latest-commit and CI audit has not yet been completed.
- The current `PROJECT_PORTFOLIO.md` on main still labels its audit date as 2026-11-25; this document records the newer inventory without rewriting that file.
- No PR was merged, no production deployment or database change was made, no secrets were changed, and no paid service or user notification was triggered.

## Next actions
1. Enumerate branches and latest commits for all 49 repositories.
2. Check CI/workflow state for each relevant default-branch head and open-PR head.
3. Reconcile the full open-PR result count with paginated results.
4. Update the central portfolio only after per-repository facts are verified.
5. Choose one safe, high-value code change per project where repository evidence and test environment support it; keep each change on a separate branch and Draft PR.
