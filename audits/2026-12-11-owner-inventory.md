# BEKIUZ GitHub inventory — 2026-12-11

## Verified owner inventory

The authenticated GitHub repository listing filtered to owner `bekiuz` returned **53 repositories** on 2026-12-11. Every returned repository reported default branch `main` and `archived: false`. This describes repository metadata, not whether every repository is an active product.

Latest commit on `bekiuz/bekiuz-ai_agnet` main at audit time: `aee9de923b36842921122c9f229d823b707959ca` — "Automatically detect and group Telegram bot projects" (2026-11-25).

## Repository names returned by GitHub

- `selecon.tv_bot`
- `Selecon-tv`
- `Selecon-tv2`
- `salecon-tv`
- `modern-academy-bot`
- `kino`
- `film_bot`
- `anime_bot`
- `naricham`
- `naricham-backend`
- `oazis-fastfood-bot`
- `telegram-course-bot`
- `nari_ai`
- `love-story-site`
- `bekiuz-company`
- `bekiuz-ai`
- `zuxrash_ai`
- `bekiuz-nexus`
- `zuxrash-ai`
- `uzb-royale`
- `miniish-platform`
- `zuxrash-android-assistant`
- `bekiuz-music-bot`
- `BEKIUZ_BUILD`
- `bekiuz_build-1098e`
- `animelab`
- `zuxrash_bot`
- `odiy-ai`
- `bekiuz.driving`
- `open.jarvis`
- `bekiuz-dublab`
- `odina-chocolate-universe`
- `jjk-cursed-arena`
- `JJK-Cursed-Game`
- `bekiuz-ai_agnet`
- `aqlli-ustoz`
- `BEKIUZ-TRADE-AI`
- `bekiuz-ai-workers`
- `BEKIUZ-DICTATOR`
- `heiyin-tv-dublaj-studio`
- `BEKIUZ-Usta`
- `BEKIUZ-Market-AI`
- `KunAI`
- `OvozAI`
- `BiznesOS`
- `CodeQuest-UZ`
- `ClipForge`
- `MiniIsh-2.0`
- `BEKIUZ-UZBEKISTAN`
- `BEKIUZ-LoveStory`
- `bekiuz-penguin-love-museum`
- `oqila-love-story`
- `BEKIUZ-AI-Media-Manager`

## Portfolio mapping and scope

The requested active portfolio maps to these repositories where the name is clear:

- AI Manager: `bekiuz-ai_agnet`
- AI Workers: `bekiuz-ai-workers`
- AI Core Worker: `bekiuz-ai`
- Nexus: `bekiuz-nexus`
- Nari AI: `nari_ai` (also `naricham` and `naricham-backend`; canonical pairing needs confirmation)
- Zuxrash AI: `zuxrash-ai` and `zuxrash_ai` (possible duplicate generations)
- Android Assistant: `zuxrash-android-assistant`
- Company: `bekiuz-company`
- Build: `BEKIUZ_BUILD` (also imported mirror `bekiuz_build-1098e`)
- Usta: `BEKIUZ-Usta`
- Market AI: `BEKIUZ-Market-AI`
- BiznesOS: `BiznesOS`
- MiniIsh: `MiniIsh-2.0` and `miniish-platform` (canonical repository needs confirmation)
- Odina: `odina-chocolate-universe`
- ODIY IELTS: `odiy-ai`
- Aqlli Ustoz: `aqlli-ustoz`
- CodeQuest: `CodeQuest-UZ`
- TRADE AI: `BEKIUZ-TRADE-AI`
- ClipForge: `ClipForge`
- OvozAI: `OvozAI`
- JJK Cursed Arena: `jjk-cursed-arena` (older `JJK-Cursed-Game` also exists)
- Driving: `bekiuz.driving`
- Uzb Royale: `uzb-royale`
- AnimeLab: `animelab`
- DubLab: `bekiuz-dublab`
- Music Bot: `bekiuz-music-bot`
- Heiyin TV: `heiyin-tv-dublaj-studio`
- Dictator: `BEKIUZ-DICTATOR`
- KunAI: `KunAI`

## Verification limits

- This run verified the owner-filtered repository listing and the AI Manager main-branch latest commit.
- The full open-PR count was not established: a broad PR search returned a validation error when the owner/repository qualifier was rejected. Do not reuse earlier global search counts as an owner-specific count.
- Branch lists, latest commits, and workflow runs have not yet been exhaustively fetched for all 53 repositories.
- Current README checks confirm CodeQuest backup functionality is documented, AI Workers Developer AI remains read-only, and BiznesOS documents JSON backup plus CSV exports.
- CodeQuest PR #2 remains open and Draft; its description records CI as pending. Earlier successful run evidence belongs to a prior recorded commit and must not be treated as current-head validation.

## Next audit priorities

1. Enumerate open PRs per repository using the repository pull-request endpoint.
2. Fetch branches, latest commits, and workflow runs for all 29 requested portfolio projects.
3. Resolve duplicate/canonical pairs: Nari AI, Zuxrash AI, Build, MiniIsh, and JJK game repositories.
4. Inspect each project's source and choose one non-duplicated, testable improvement.
5. Keep changes isolated in branches and Draft PRs. No merge, production deployment, production data mutation, secret rotation, paid activation, or end-user messaging without explicit owner approval.
