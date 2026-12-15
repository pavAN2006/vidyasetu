# VidyaSetu UI/UX Design Specification

## 1. Visual System & Constraints
- **Target:** Rural primary government schools (Classes 1–5), 360px+ mobile-first, 2GB RAM Android, 2G/3G networks.
- **Style:** Flat, high-contrast, crisp 1.5px–2px borders, rounded-xl/2xl cards, zero glassmorphism, zero heavy shadows, inline SVGs (<2 KB).
- **Light Mode (Default):** Canvas `#F8FAFC`, Cards `#FFFFFF`, Primary Accent Forest Green `#064E3B` (active pills, primary CTAs, Continue Learning banner), Soft Mint `#E6F4EE` (selected tabs/buttons), Offline Pill `#FEF3C7` with `#92400E` text, Synced Pill `#E6F4EE` with `#065F46` text.
- **Dark Mode:** Canvas `#0B1120`, Cards `#1E293B`, Active Class chip Cyan `#67E8F9` with dark text, Continue Learning banner deep forest green `#0B3B2E`.
- **Subject Card Tints (Light Mode):**
  - Mathematics: Soft Blue bg + `#2563EB` border
  - EVS: Soft Green bg + `#059669` border
  - English: Soft Peach/Coral bg + `#EA580C` border
  - ಕನ್ನಡ (Kannada): Soft Amber bg + `#D97706` border
  - हिन्दी (Hindi): Soft Lavender bg + `#7C3AED` border
- **Typography:** `Noto Sans`, `Noto Sans Kannada`, `Noto Sans Devanagari` with generous line-height (`1.6`) and auto-width pills so Kannada/Hindi never clip. Minimum 48px tap targets.

## 2. Persistent Shell
- **Top Bar:** VidyaSetu book-icon logo + `/ DIGITAL CLASSROOM` (desktop), status pill (`• Offline Mode` or `• Synced`), Dark Mode moon toggle, and 1-tap Language Switcher (`EN | ಕ | हि`).
- **Demo Role Strip:** `DEMO VIEW` segmented bar with `Student`, `Teacher`, `School Admin`, `Education Officer`.
- **Bottom Nav (Student):** 4 tabs — `Learn`, `Activities`, `Offline Vault`, `Q&A` (translated when `ಕ` or `हि` is active).

## 3. Screens & Exact Interactive States
1. **Student Home (`Learn`):**
   - Header: `YOUR LEARNING SPACE` / `Ready to learn?`, pills for `12 stars` and `3-day streak`.
   - Dark-green Hero Card: `CONTINUE LEARNING` — `Count with mangoes` (`Class 2 · Mathematics · 2/4`), progress bar, `Keep learning` button, and 4 numbered step tiles (`1 2 3 4`).
   - `Choose your class`: 5 horizontal chips (`Class 1`–`Class 5`).
   - `Lesson language & size`: Filter chips (`All`, `English`, `ಕನ್ನಡ`, `हिन्दी`, `Smallest (<100 KB)` — localize `All` and `Smallest (<100 KB)` in Kannada/Hindi).
   - `Explore subjects`: 5 color-coded subject cards with lesson counts.
2. **Lesson List (Classes 1–5):**
   - Cards showing language badge + file size (`68 KB`, `74 KB`, `82 KB`), title, 1-line summary, and a consistent `Open lesson` button across all classes.
3. **Lesson Reader & Self-Check Quiz:**
   - Top sticky progress bar + `< Close reader`, metadata (`LESSON 02 / CLASS 2 · MATHEMATICS · ENGLISH · SAVED COPY`).
   - Toolbar (fully localized in EN/KN/HI): `Listen` (Web Speech API), `A / A+ / A++` font scaler, `Save offline`, `HTML <30 KB` download, and `Print QR card`.
   - Content: `Let's count together` with numbered mango illustrations (`1 2 3`).
   - Bottom `Self-check quiz`: 2-item MCQ (`2 / 3 / 4` tap buttons) with instant explanation and `One star earned!` completion card.
4. **Activities (`Learn by doing`):**
   - **Tap-to-Match:** 2 columns (`PICTURES` with fruit SVG + `Listen` button; `WORDS · ಕನ್ನಡ` with `ಸೇಬು`, `ಬಾಳೆಹಣ್ಣು`, `ಮಾವಿನ ಹಣ್ಣು`). States: `Mango selected`, `Not quite` retry hint, and `You earned a star! ಮಾವಿನ ಹಣ್ಣು means mango.`
   - **Visual Math Lab:** 5 mango tiles, `CHOOSE YOUR ANSWER` (`3 / 4 / 5 / 6` large buttons), `Show visual hint` (`Point to each mango as you count: 1, 2, 3, 4, 5.`), and `You earned a star!` state.
5. **Offline Vault:** Storage banner (`3 saved lessons · 224 KB on this device`) + saved lesson rows with `Open saved lesson` buttons.
6. **Classroom Q&A:** Offline notice (`New questions wait for school Wi-Fi`), list of questions with status badges (`Teacher answered`, `Waiting for reply`, `Queued offline`), and `+ Save question` form.
7. **Teacher Workspace (3-Step Upload):**
   - Stepper: `01 Curriculum & Language` → `02 File & Activity Content` (`<5 MB`, `2G/3G Safe` badge) → `03 Auto-SVG Preview & Submit`.
   - Offline submit state: `Upload queued — Waiting for school Wi-Fi`.
8. **School Admin (`Pending uploads`):** Queue banner (`3 pending`), lesson cards with `Teacher Pick` checkbox and `Approve` / `Reject` buttons (queues offline as `Approval queued` / `Rejection queued`).
9. **Education Officer (`Cluster View`):** 3 KPI cards (`482 Active learners`, `74% Completion`, `12 Schools synced`), flat horizontal bar charts for `Activity completion` (Classes 1–5: 62%, 81%, 76%, 71%, 80%) and `Lesson language usage` (English 24%, ಕನ್ನಡ 54%, हिन्दी 22%).
10. **Printable QR Noticeboard Card:** High-contrast card with `VIDYASETU / CLASSROOM NOTICEBOARD`, lesson title, `Scan on School Wi-Fi — No Mobile Data Needed`, QR code, and `vidyasetu.local/l/c2-mangoes`.