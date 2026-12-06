# CSS Adventures (CSS CodeQuest) — Project Handoff & Review

**Date:** 2026-12-06  
**Workspace:** `c:\Users\aball\OneDrive\Desktop\css-bookworm-adventure`  
**Stack:** Vanilla HTML5 / CSS3 / ES6+ JavaScript (zero-build static site), optional Firebase Compat Auth (`auth.js`), `localStorage` persistence, Node unit test runner (`tests/run.js`).

---

## 1. Project Overview & Current Condition

**CSS Adventures (CSS CodeQuest)** is a fantasy-themed educational web application with three modes:
1. **Adventure Mode** (`adventure.html` → `game.html` + `game.js` + `game-data.js` + `css-grader.js`): *Bookworm Adventures*-inspired CSS battle arena where players defeat monsters by writing CSS declarations that match a target visual goal.
2. **Practice Sandbox** (`practice.html`): Free-form HTML + CSS editor with a sandboxed live preview `<iframe>`, cheat sheet, and `localStorage` snippet manager.
3. **Learn CSS** (`learn.html` + `w3_lessons.js`): 97-lesson W3Schools-mapped CSS curriculum with search, code examples, interactive exercises, and gated XP rewards.

### Current Condition: **Partially Broken / Mid-Refactor**
The codebase appears to be in the middle of a refactor that extracted `game-data.js`, `css-grader.js`, `tokens.css`, and a rewritten `progress.js` + `game.js` (with unit tests in `tests/`), **but left the HTML pages and older modules disconnected from the new architecture**.

> **⚠️ Important Warning for Next Developer/Agent:**  
> [`PROJECT_ANALYSIS_AND_IMPROVEMENT.md`](PROJECT_ANALYSIS_AND_IMPROVEMENT.md) is **out of date and inaccurate** relative to the current files on disk. It describes features (such as `completeAdventureLevel()`, an 8-enemy roster, `syncPreviewItems()`, wired pedestals/Codex, and Blitz/Endless/Impossible modes) that are **not present** in the current `game.js`, `game-data.js`, or `progress.js`. Do not rely on it as current truth.

---

## 2. Testing Results

### A. Automated Unit Tests (`node tests/run.js`)
- **Result:** **20 passed, 0 failed**
- Covered pure functions in `css-grader.js` (color/length normalization, shorthand parsing, `grade()`) and `progress.js` (`addXP`, `recordResult`, `getDifficulty`, `touchStreak`, `safeParse`, `escapeHtml`).
- **Gap:** Zero integration/DOM tests exist for `game.js`, `learn.html`, `adventure.html`, `practice.html`, or `index.html`.

### B. Live Browser QA (`http://localhost:8000` via `python -m http.server 8000`)
Tested end-to-end across all 5 HTML pages:

| Page | Load Status | Console / Network Errors | Summary |
| :--- | :--- | :--- | :--- |
| `index.html` | HTTP 200 | `0` console errors | Mode cards & Auth modal work; **Profile modal is invisible/off-screen behind `.bg-overlay`**. |
| `adventure.html` | HTTP 200 | `0` console errors | Map renders 8 levels, but **content mismatches `game.js`** and **levels never unlock after winning**. |
| `game.html` | HTTP 200 | `0` JS errors; **1 aborted asset** (`assets/enimies/3d3fea87-...png` on Stage 2) | Core combat (typing CSS, chips, hint toast, attack, win/lose) works for 3 stages, but **6+ UI buttons/pedestals are dead**, **Target preview is broken on Stages 1 & 2**, **Victory text is dark-on-dark**, and **layout overlaps/clips**. |
| `practice.html` | HTTP 200 | `0` console errors | HTML/CSS live preview, Run, Save, Saved modal (Load/Delete), and Reset all work; **cheat-sheet sidebar disappears at `<=1024px`** with no toggle. |
| `learn.html` | HTTP 200 (slow `load` event, >10s) | **1 critical uncaught `TypeError`** in `progress.js:47` | Search, drawer, lesson rendering, Check Answer, and Reveal Answer work; **claiming XP crashes and fails to save lesson completion**. |

---

## 3. Confirmed Bugs (Verified in Code & Browser)

### Critical Bugs

1. **Learn Mode XP Claim Crashes & Corrupts `localStorage`**
   - **Location:** [`learn.html`](learn.html#L636-L648) & [`progress.js`](progress.js#L44-L52)
   - **Cause:** `learn.html:636` calls `PlayerProgress.addXP(l.xp, l.title)` passing a **string** (`l.title`, e.g. `"CSS Colors"`) as the second parameter `p` (which `addXP(amount, p = load())` expects to be the progress object). Inside `addXP`, `p.xp += gained` throws `Uncaught TypeError: Cannot create property 'xp' on string 'CSS Colors'` (`progress.js:47`).
   - **Secondary bug in same block:** `learn.html:644-647` reads `res.didLevelUp`, `res.p.level`, and `res.total`, whereas `addXP()` returns `{ gained, streakBonus, leveledUp, level }`.
   - **Impact:** Lesson completion never awards XP, never saves `p.completedLessons`, and `Lessons Done` on `index.html` stays `0`.

2. **Profile Modal Is Invisible / Off-Screen & Unclickable**
   - **Location:** [`progress.js`](progress.js#L141-L173) & [`mode-select.css`](mode-select.css) / [`tokens.css`](tokens.css)
   - **Cause:** `openProfileModal()` injects `<div id="user-profile-modal" class="profile-modal-overlay">` into `document.body`, **but `.profile-modal-overlay` and `.profile-modal-card` CSS classes do not exist anywhere in `mode-select.css`, `style.css`, or `tokens.css`**.
   - **Impact:** The modal renders in normal document flow at the bottom of the page (`y ≈ 1788`), occluded behind `div.bg-overlay`, with unclickable close buttons.

3. **Adventure Map & Battle Arena Are Completely Disconnected**
   - **Location:** [`adventure.html`](adventure.html#L183-L304), [`game.js`](game.js#L8-L12), [`game-data.js`](game-data.js#L6-L88), [`progress.js`](progress.js#L106-L113)
   - **Causes:**
     1. `adventure.html:303` navigates to `game.html?level=${id}&enemy=${enemy}&mode=story`, but `game.js:9` only reads `?stage=` (defaulting to `0`). Clicking any level on `adventure.html` always loads Stage 0 (`Box Model Beast`).
     2. `adventure.html` defines **8 levels** (CSS Intro → Selectors → Colors → Backgrounds → Borders → Margins → Padding → Text), while `game-data.js` only defines **3 stages** (Flexbox Centering, Flexbox Distribution, Borders/Radius).
     3. `progress.js:106-113` `completeStage()` writes to `css_player_progress_v2.completedStages`, reads `css_adv_progress` into a local variable `legacy`, and **never writes `css_adv_progress`**. Meanwhile `adventure.html:195-198` and `index.html:225` read `css_adv_progress`.
   - **Impact:** Winning battles in `game.html` never unlocks Level 2+ on `adventure.html` or updates the progress pips on `index.html`.

### High-Severity Bugs

4. **Stage 2 Boss (`The Cascade Titan`) Target Goal Preview Renders Blank**
   - **Location:** [`game.js`](game.js#L136-L140) & [`game-data.js`](game-data.js#L72-L75)
   - **Cause:** `renderTarget(goal)` filters `goal.filter(g => g.equals)`. Stage 2 Boss's goal uses `satisfies: 'fullRound'` and `satisfies: { border: ... }`, so `goal.filter(g => g.equals)` returns `[]`, leaving `.target-box` with `style=""`.
   - **Impact:** Players cannot visually see the golden circular shield they are supposed to build.

5. **Stage 1 (`Flexbox Fiend`) Shows 1 Gem Instead of 3 Orbs**
   - **Location:** [`game.html`](game.html#L176-L191) & [`game.js`](game.js#L40-L58)
   - **Cause:** Task says *"Spread the three orbs with maximum space between them"*, but `game.html` hardcodes a single `<div class="preview-gem ruby-gem">💎</div>` in both `#target-viewport` and `#player-viewport`, and `game.js` never dynamically populates multiple orbs.
   - **Impact:** `justify-content: space-between` has no visible difference from `flex-start` with a single child element, confusing learners.

6. **Victory / Defeat Modal Text Is Illegible (Dark Text on Dark Background)**
   - **Location:** [`tokens.css`](tokens.css#L27-L32) & [`game.js`](game.js#L141-L153)
   - **Cause:** `.outcome-card` sets `background: var(--bg-panel)` (`#161120`) without setting `color: var(--ink)` (`#f1ece4`), inheriting dark body text.
   - **Impact:** Victory/Defeat title, XP reward, and CSS explanation are nearly unreadable.

7. **Unescaped HTML in `learn.html` Exercise Prompts**
   - **Location:** [`learn.html`](learn.html#L539)
   - **Cause:** `<div class="ex-task-text">${l.exercise.task}</div>` injects raw HTML without `escHtml()`.
   - **Impact:** On Lesson 8 (`CSS Colors`), `<h1>` in `"Set the text color of <h1> to the HEX value..."` renders as an actual `<h1>` element, breaking the prompt typography. (Same risk for any lesson containing HTML tag names in `task`, `heading`, or `desc`.)

8. **`learn.html` Collapsed Sidebar Overlaps Main Content**
   - **Location:** [`learn.html`](learn.html#L335-L346)
   - **Cause:** At tablet/desktop widths around `<=820px` (or when `.learn-sidebar` is off-screen), the sidebar remains partially visible (~65px strip on the left with a bright scrollbar and clipped search box), overlapping `.learn-main` and clipping titles like `"CSS TUTORIAL"` → `"SS TUTORIAL"`.

### Medium-Severity Bugs

9. **Battle Arena Layout Overlap, Clipping & Stale Indicators (`game.html` / `game.js`)**
   - Sticky `.action-plinth` (`⚔️ ATTACK`) overlaps the closing `}` of `.editor-body` and the `#quick-chips` row at default scroll.
   - `#quick-chips` overflows horizontally with a scrollbar, clipping the 4th chip.
   - Enemy's 4th heart in `#enemy-hearts` is clipped off the right edge of the enemy HUD.
   - `#stage-tracker` in `game.html:57-72` always highlights `1-1` (`active` class hardcoded in HTML), never updating for Stage 1 or Stage 2.
   - `#rule-diff` (`"Not quite:"`) stays visible even after a subsequent successful `ATTACK` (`onCorrect` never clears `#rule-diff`).
   - `#player-score` is reset to `'0'` in `game.js:52` and never incremented on hits/victories.
   - Stage 1/2 `TASK:` text truncates mid-word on narrower containers.
   - `GET /assets/enimies/3d3fea87-af77-45b0-9488-32adaa22e8f7.png` logged `net::ERR_ABORTED` when transitioning to Stage 2 Boss (rapid `src` swap / folder typo `enimies`).

10. **Practice Mode Cheat Sheet Hidden on `<=1024px` With No Toggle**
    - **Location:** [`practice.html`](practice.html#L134-L137)
    - **Cause:** `@media (max-width: 1024px) { .cheat-pane { display: none; } }` hides the entire cheat-sheet sidebar with no drawer/toggle button.
    - **Also:** `resetCode()` in `practice.html:340-344` resets CSS to a shorter 233-char version rather than matching the initial 416-char template.

11. **Adventure Map Zigzag Connector Alignment Gaps**
    - **Location:** [`adventure.html`](adventure.html#L46-L64)
    - **Cause:** `.level-connector` and `.level-vert` use `flex: 1` / `max-width: 120px` and fixed `40px` heights that don't align with the 80px `.node-circle` centers across rows.

---

## 4. Possible / Unverified Issues (Code-Inspection Only)

- **Firebase Google Sign-In (`auth.js`):** Uses placeholder `FIREBASE_CONFIG` (`"YOUR_API_KEY_HERE"`), so cloud auth and cross-device sync are inactive (local-only mode).
- **`learn.html` Slow `load` Event:** Initial navigation timed out at 10s waiting for full `load` (likely external Google Fonts or `w3_lessons.js` parsing), though `domcontentloaded` succeeded. Needs network waterfall check.
- **`index.html` Mode Cards Stacking:** On `1280×900`, the 3 mode cards stacked vertically instead of a 3-column row; verify `.cards-container` grid/flex rules in `mode-select.css`.
- **`css-grader.js` Edge Cases:**
  - `parseDeclarations()` splits on `;` naively — values containing `data:` URIs or `url(...)` with semicolons would break.
  - `parseBorderShorthand()` won't handle `rgb(255, 215, 0)` if it contains spaces (`rgb(255, 215, 0)`) because `normalizeValue(v).split(' ')` splits inside `rgb(...)`!
  - Only 17 named colors are in `NAMED_COLORS`.

---

## 5. Unfinished / Dead Features in `game.html`

The following UI elements exist in [`game.html`](game.html) with **zero event listeners or logic** in [`game.js`](game.js):
- **RESET Pedestal (`🧪`)** (`game.html:143-148`) — does nothing.
- **SHIELD Pedestal (`🛡️`)** (`game.html:150-155`) — does nothing.
- **MENU Button (`📜 MENU`, `#btn-menu`) & Codex Modal (`#codex-modal`)** (`game.html:239, 346-360`) — completely unwired.
- **Mode Toggle (`#btn-mode-toggle`) & Mode Modal (`#mode-modal`)** (`game.html:30, 278-326`) — Story, Impossible Mode, Time Attack (60s Blitz), and Endless Arena cards are dead markup.
- **Adapt Button (`#btn-ai-gen`, `⚡ Adapt`)** (`game.html:165-167`) — does nothing.
- **Loading Book Bar & Enter Button (`#loading-bar-fill`, `#btn-enter-game`)** (`game.html:262-269`) — `boot()` immediately adds `.fade-out` to `#loading-screen`.

---

## 6. Code Improvements & Optimization Recommendations

1. **Unify Adventure & Game Data (`adventure.html` ↔ `game-data.js`):**
   - Delete the hardcoded `LEVELS` array in `adventure.html` and import `getStages()` from `game-data.js` (or expose `GAME_DATA` globally/via module) so the map, enemy names, descriptions, XP, and stage count always match 1:1.
   - Standardize URL parameters (`?stage=0` everywhere) and storage keys (`css_player_progress_v2` as the single source of truth; remove dual-writing `css_adv_progress` / `css_adv_xp` once `index.html` and `adventure.html` read `PlayerProgress.load()`).
2. **Fix `PlayerProgress.addXP()` Defensive Typing (`progress.js:44`):**
   - Guard against invalid second arguments (`if (!p || typeof p !== 'object') p = load();`) so callers passing metadata strings cannot corrupt `localStorage`.
3. **Move Inline Scripts Out of HTML:**
   - `index.html`, `adventure.html`, `practice.html`, and `learn.html` all contain large inline `<script>` blocks. Extract them into `js/` modules (`learn.js`, `practice.js`, `adventure.js`) for maintainability and testability.
4. **Fix `parseBorderShorthand()` in `css-grader.js:73`:**
   - Split tokens respecting parentheses (e.g., `rgb(255, 215, 0)` should stay one token) before matching width/style/color.
5. **Optimize Image Assets:**
   - PNGs in `assets/background/` and `assets/enimies/` (also misspelled folder name `enimies`) are multi-megabyte uncompressed files. Convert to WebP/AVIF and rename `enimies/` → `enemies/` (updating references in `game-data.js` and `game.html`).

---

## 7. Game Design & Gameplay Evaluation

### What Works Well
- **Core Concept:** Combining *Bookworm Adventures* turn-based monster combat with live CSS styling + a W3Schools-backed 97-lesson library and a free-form sandbox is genuinely engaging and well-structured conceptually.
- **Rule-Level Diff Feedback:** `showRuleDiff()` in `game.js` explains *why* a CSS submission failed (`"You haven't set display yet"`), which is much better than generic "Wrong!" feedback.
- **Partial Credit / Power Meter:** `Power: 33%` gives immediate feedback as players add declarations.

### What Is Confusing, Boring, or Frustrating
- **Broken Promise Between Map & Arena:** The map promises 8 classic beginner topics (*CSS Intro, Selectors, Colors, Backgrounds...*), but drops the player into **Flexbox Centering** against **Box Model Beast** — a jarring topic jump for a beginner.
- **One-Shot Combat Reduces Strategy:** In `game.js:90-91`, if `hintsUsed === 0 && wrongTries === 0`, the player deals `state.enemy.maxHp` (one-hit KO), making enemy HP (4 or 6 hearts) and the combat loop feel pointless when you get it right, while wrong answers just subtract 1 heart with no enemy animation/counterattack feedback.
- **Target Preview Failures:** Withholding the visual goal on Stage 1 (only 1 orb) and Stage 2 (blank box) forces players to guess or spam Hints instead of learning visually.
- **No Onboarding / Tutorial:** New players in `game.html` aren't told they can type directly, click chips, use `Ctrl+Enter`, or what `.container { ... }` means.
- **Dead Pedestals & Modes:** Seeing `RESET`, `SHIELD`, `MENU`, `MODE: STORY`, and `⚡ Adapt` on screen and clicking them to zero response makes the game feel unfinished.

---

## 8. UI/UX & Visual Improvements

1. **Add Missing Profile Modal Styles** in `tokens.css` or `mode-select.css` (`.profile-modal-overlay`, `.profile-modal-card`, `.profile-header`, `.profile-stats-grid`, `.profile-xp-bar`, `.profile-ai-box`, `.profile-close-btn`, `.profile-action-btn`) with `position: fixed; inset: 0; z-index: 900;`.
2. **Fix `.outcome-card` Text Color** in `tokens.css:27` (`color: var(--ink);`) and add spacing/hierarchy to the Victory/Defeat card.
3. **Fix `game.html` Viewport Budget:** Ensure the battle arena + editor + chips + `ATTACK` button fit comfortably at `1280×800` without the sticky `ATTACK` plinth covering the editor's `}` or suggestion chips, and bring `SCORE` / `MENU` above the fold or into the top HUD.
4. **Fix `#enemy-hearts` Clipping & `#quick-chips` Wrapping** in `style.css` (`flex-wrap: wrap` for chips; allow heart container to wrap or scale down).
5. **Fix `learn.html` Mobile/Tablet Sidebar:** Ensure `.learn-sidebar` uses `visibility: hidden` / `transform: translateX(-100%)` cleanly without leaving a 65px strip overlapping `.learn-main`.
6. **Add Cheat-Sheet Drawer Toggle on `practice.html`** for viewports `<=1024px`.

---

## 9. Recommended Features & Enhancements

1. **Expand `game-data.js` to Match the 8-Stage Chapter I Roadmap** (Intro/Color, Selectors, Colors, Backgrounds, Borders, Margins, Padding, Typography) — or add Flexbox/Grid as Chapter II — with multi-element preview templates per stage.
2. **Multi-Round Battles:** Instead of 1 CSS task per monster, give each monster 2–3 escalating CSS mini-challenges (or bonus damage for clean/no-hint solves) so enemy HP hearts matter.
3. **Interactive Codex (`#codex-modal`)**: Wire `MENU` → Codex with quick-reference CSS properties and one-click `+ Insert` into `#css-input`.
4. **Wire `RESET` & `SHIELD` Pedestals**: `RESET` clears `#css-input` + `#rule-diff`; `SHIELD` grants a 1-hit block buff with a visual aura on Lex.
5. **Link `learn.html` ↔ `game.html`**: Add a "⚔️ Battle on this Topic" CTA at the end of key lessons.

---

## 10. Prioritized Action Plan

### Critical (Fix Immediately)
- [ ] **Fix `learn.html:636` & `progress.js:44`:** Remove `l.title` from `PlayerProgress.addXP(l.xp)`, fix `res.leveledUp` / `res.level` / `res.gained` property names, and add an object type-guard in `addXP()`.
- [ ] **Add Profile Modal CSS** (`.profile-modal-overlay`, `.profile-modal-card`, etc.) so Profile works on all pages.
- [ ] **Reconnect `adventure.html` ↔ `game.html` ↔ `progress.js`:** Parse `?stage=` / `?level=` consistently, sync `completeStage()` with the map's progress state, and align stage count/topics between `adventure.html` and `game-data.js`.

### High (Core Gameplay & Readability)
- [ ] **Fix `renderTarget()` in `game.js:136-140`** to render `satisfies` goals (`fullRound`, `border`) on Stage 2 Boss.
- [ ] **Support multi-orb previews** (`3` orbs) in `game.html` / `game.js` for Stage 1 (`space-between`).
- [ ] **Fix `.outcome-card` text color** in `tokens.css:27` (`color: var(--ink)`).
- [ ] **Escape HTML in `learn.html:539`** (`escHtml(l.exercise.task)`).
- [ ] **Clear `#rule-diff` on `onCorrect()`**, update `#stage-tracker` active node dynamically, and increment `#player-score`.

### Medium (Polish, Responsive & Dead UI)
- [ ] Wire or remove dead UI in `game.html`: `RESET` pedestal, `SHIELD` pedestal, `MENU`/Codex modal, `MODE: STORY` modal, and `⚡ Adapt` button.
- [ ] Fix `game.html` layout overlap (sticky `ATTACK` bar covering `}` & chips, clipped 4th enemy heart, horizontal chip overflow).
- [ ] Fix `learn.html` collapsed sidebar overlap on main content.
- [ ] Add cheat-sheet toggle button on `practice.html` at `<=1024px` and align `resetCode()` with initial template.
- [ ] Fix `parseBorderShorthand()` in `css-grader.js` for `rgb(...)` values with spaces.

### Low (Assets, Content & Extras)
- [ ] Compress `assets/background/*` & `assets/enimies/*` to WebP and rename `enimies/` → `enemies/`.
- [ ] Update or archive stale `PROJECT_ANALYSIS_AND_IMPROVEMENT.md`.
- [ ] Configure Firebase in `auth.js` if cloud sync is desired.
- [ ] Add automated Playwright E2E tests covering `learn.html` XP claim, `adventure.html` unlock flow, and `game.html` all 3 stages.

---

## 11. Specific Files Needing Attention

| File | What Needs Attention |
| :--- | :--- |
| [`learn.html`](learn.html) | Fix `addXP(l.xp)` call & result fields (L636-648); escape `l.exercise.task` (L539); fix collapsed sidebar CSS overlap (L335-346). |
| [`progress.js`](progress.js) | Add type guard in `addXP()` (L44); unify `completeStage()` with `adventure.html` progress (L106-113). |
| [`game.js`](game.js) | Parse `?level=`/`?stage=` (L9); fix `renderTarget()` for `satisfies` goals (L136-140); render multi-orb previews; clear `#rule-diff` on hit; update `#stage-tracker` & `#player-score`; wire or remove dead buttons/pedestals. |
| [`game-data.js`](game-data.js) | Expand from 3 stages to 8 stages (or align with `adventure.html`); add `previewItems` metadata per stage. |
| [`adventure.html`](adventure.html) | Drive `LEVELS` from `game-data.js` & `PlayerProgress`; fix zigzag connector CSS (L46-64). |
| [`tokens.css`](tokens.css) / [`mode-select.css`](mode-select.css) | Add missing `.profile-modal-*` styles; add `color: var(--ink)` to `.outcome-card` (`tokens.css:27`). |
| [`style.css`](style.css) | Fix sticky `.action-plinth` overlap, `#enemy-hearts` clipping, and `#quick-chips` overflow. |
| [`practice.html`](practice.html) | Add mobile/tablet cheat-sheet toggle (`<=1024px`); sync `resetCode()` with initial template. |
| [`css-grader.js`](css-grader.js) | Handle `rgb(...)` with spaces in `parseBorderShorthand()`. |
| [`PROJECT_ANALYSIS_AND_IMPROVEMENT.md`](PROJECT_ANALYSIS_AND_IMPROVEMENT.md) | Archive or rewrite — currently contradicts the actual codebase. |
