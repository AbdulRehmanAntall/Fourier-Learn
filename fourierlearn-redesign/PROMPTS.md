# FourierLearn frontend redesign: Claude Code prompts

Design direction: **Ink & Graph Paper**. Deep navy and electric blue on white, faint graph-paper grids, faded LaTeX-style formulas, Fourier epicycle animations, and one warm colour (amber) reserved for help.

## How to use this pack

1. Copy the whole `fourierlearn-redesign` folder into the root of the frontend repo (next to `package.json`).
2. Create a branch first: `git checkout -b redesign/ink-graph-paper`.
3. Run the prompts **in order**, one at a time. Review and commit after each before moving on.
4. Paste a prompt as written, or simply tell Claude Code: `Read fourierlearn-redesign/PROMPTS.md and do Prompt 3.`

The files in `design-reference/` are the approved screens. They are HTML with inline styles, wrapped in a small design-tool format (`<x-dc>`, `<helmet>`, `<sc-for>`, `{{ }}` holes, and a `DCLogic` class at the bottom). Claude Code should read them for exact spacing, colours, copy and SVGs, and **must not** copy that wrapper format into the app.

---

## Prompt 0: Shared context (paste once at the start of each new Claude Code session)

```
You are redesigning the student-facing frontend of FourierLearn, my final year project. It is a Next.js + TypeScript app that talks to a FastAPI backend. Students type a maths question, the backend generates a narrated Manim animation split into modules, and the player shows concept chips, an "I'm Lost" button that requests a simpler version, quick checks between modules, branch choices, and a progress screen.

The approved designs are in fourierlearn-redesign/design-reference/*.html. Treat them as the source of truth for layout, spacing, colours, typography, copy and SVG artwork. They use a design-tool wrapper (<x-dc>, <helmet>, <sc-for>, {{ }} holes, a DCLogic script). Read through that wrapper for the visual intent, and do NOT reproduce the wrapper in the app.

Ground rules:
- Before changing anything, explore the repo: routing (app/ or pages/), styling approach (Tailwind, CSS modules, etc.), existing components, auth, and the API client. Summarise what you found in a few lines before editing.
- Keep every existing API call, route and data flow working. This is a visual and layout redesign, not a backend change. Do not invent new endpoints. If a design element needs data the frontend does not have, tell me and leave a clearly marked TODO instead of faking it.
- Use the project's existing styling approach. Put all colours behind the design tokens from Prompt 1, never hard-coded hex values in components.
- Use real <button>, <a>, <input> and <label> elements, visible focus rings, aria-labels on icon-only buttons, and 4.5:1 text contrast in both themes.
- Every animation must respect prefers-reduced-motion (switch it off or make it static).
- After each prompt, run the type checker and linter, fix errors, and tell me which files changed and how to check the result in the browser.
```

---

## Prompt 1: Foundation (tokens, fonts, theme, shared components)

```
Set up the design foundation for the redesign. Do not restyle any pages yet.

1. Fonts via next/font/google:
   - Inter (400, 500, 600, 700) for all UI text.
   - Instrument Serif (regular + italic) for accent words in headings, e.g. the italic "see." in "Maths you can see."
   - STIX Two Text (regular + italic) for anything that is maths: formulas, coordinates, answer options.
   Expose them as CSS variables: --font-sans, --font-display, --font-math.

2. Design tokens as CSS variables, with a light theme on :root and a dark theme on [data-theme="dark"]:

   Token            Light      Dark
   --bg             #F7F9FC    #070B18
   --surface        #FFFFFF    #0C1226
   --surface-sunken #EEF2FA    #0A1022
   --surface-raised #FFFFFF    #141D3D
   --border         #E3E8F2    #1A2444
   --border-strong  #DCE3F0    #26335A
   --text           #0B1533    #E8EDF8
   --text-2         #3D4863    #C3CCE2
   --muted          #55607A    #93A0BE
   --primary        #2547F4    #5B7CFF
   --primary-hover  #1A35C2    #7FA0FF
   --primary-soft   #EAF0FF    #141D3D
   --on-primary     #FFFFFF    #FFFFFF
   --help           #F5A524    #F5A524   (amber: ONLY for "I'm Lost", weak topics, streak, warm-up)
   --on-help        #1B1200    #1B1200
   --help-soft      #FFF4DE    #2A1E08
   --help-text      #9A5B00    #F5C46A
   --ink-panel      #0A1024    #0A1024   (the dark navy feature panels, same in both themes)
   --grid-line      #E6EBF5    #141D3A
   --video-bg       #000000    #000000

   Radii: 8, 12, 14, 18, 20, 24 px. Pill radius 999px.
   Shadows: primary glow for the main input card: 0 1px 2px rgba(11,21,51,.04), 0 24px 56px -28px rgba(37,71,244,.35).

3. Theme switching:
   - A ThemeProvider that sets data-theme on <html>, defaults to the OS preference, saves the choice in localStorage, and applies it before first paint (inline script in the root layout) so there is no flash.
   - A ThemeToggle icon button (moon icon in light mode, sun icon in dark mode, aria-label "Switch to dark mode" / "Switch to light mode").

4. Shared components (put them in the project's components folder):
   - Logo: the wave SVG plus the word "FourierLearn". Copy the path from any design-reference file: <path d="M2 10 C6 1 9 1 12 10 S18 19 22 10 S26 3 28 6"> stroked in --primary.
   - FormulaField: an absolutely positioned, aria-hidden background layer of faded formulas in --font-math italic. Props: density ("hero" | "subtle"), and a clear-centre mask so the middle stays empty (see the mask-image radial gradients in 01-landing.html). Each formula drifts up and down slowly (14s ease-in-out alternate, staggered delays). Opacity 0.07 to 0.16; a few in --primary. Static under reduced motion.
   - GraphPaper: the faint grid background (40px squares of --grid-line), with an optional mask.
   - Epicycles: the animated Fourier circles drawing a wave, copied from the hero preview in 01-landing.html (three nested rotating circles + a stroke-dashoffset wave). Pure SVG + CSS, no libraries.
   - Button variants: primary (blue), dark (navy), secondary (bordered), help (amber), ghost. 44px minimum height.
   - Chip: pill button for suggestions and concept chips, with a selected state.
   - AppHeader: the signed-in top bar from 03-home-ask.html (logo, Learn / My lessons / Progress tabs with active state, streak pill, theme toggle, avatar initials). Tabs should link to the existing routes.

5. Make a temporary /dev/design route that renders every shared component in both themes so I can check them, and tell me its URL. We will delete it at the end.
```

---

## Prompt 2: Landing page

```
Rebuild the public landing page to match fourierlearn-redesign/design-reference/01-landing.html exactly. Use the shared components from Prompt 1.

Sections, top to bottom:
1. Public header: Logo, centre links (How it works, Adapts to you, Topics) that smooth-scroll to sections, ThemeToggle, "Log in" text link, "Start free" dark button.
2. Hero:
   - GraphPaper + FormulaField (density "hero") behind everything, masked so the centre is clean.
   - "Built for Cambridge O-Level & Additional Maths" pill with a small "New" badge.
   - H1 "Maths you can see." at 96px, weight 700, tight letter-spacing (-0.035em). The word "see." is Instrument Serif italic in --primary with the hand-drawn wave SVG underneath. It must stay on ONE line on desktop; scale it down with clamp() on smaller screens.
   - Subheading (max 600px wide).
   - The question box: a single-line input with placeholder "Why does the gradient of y = x² keep changing?" and a "Show me" primary button with an arrow. If the visitor is logged out, submitting saves the question in sessionStorage and sends them to sign up; after sign up / log in, if a saved question exists, take them straight into generating that lesson. If logged in, submit directly using the existing generate-lesson call.
   - Three suggestion chips that fill the input when clicked.
   - The dark lesson preview card underneath (Module 2 of 4 label, Level 2 pill, amber "I'm lost" pill, black video area with the Epicycles animation and the formula f(x) = sin x + ⅓ sin 3x + ⅕ sin 5x).
3. "How it works": three cards with Instrument Serif italic numerals i., ii., iii.
4. "Adapts to you": text on the left, and on the right the three stacked cards (Level 3, Level 2, Level 1 highlighted with a blue border and an amber "after I'm lost" tag).
5. "Pick a topic, or ask anything": 8 topic tiles, each showing a formula in --font-math in --primary and the topic name. Link each tile to the existing topics flow if there is one; otherwise prefill the question box.
6. Dark CTA band "Your first lesson is one question away." with a white "Create free account" button, then a simple footer.

Responsive: everything stacks cleanly at 390px wide. Dark mode: page backgrounds use --bg/--surface, and the dark preview and CTA panels stay navy in both themes.
```

---

## Prompt 3: Sign up and log in

```
Rebuild the sign up and log in screens to match fourierlearn-redesign/design-reference/02-signup.html.

Layout: a split screen, full viewport height.
- Left half: --ink-panel background with GraphPaper (dark grid), a few faded formulas, the Logo in light blue, the Epicycles animation, the heading "Every question deserves a picture." ("a picture." in Instrument Serif italic, light blue), three check-mark benefit lines, and a small footer line "Cambridge O-Level Mathematics · Additional Mathematics". Hide this panel below 900px wide.
- Right half: a centred form, max 420px wide.

Sign up form:
- Step indicator "Step 1 of 2 · then a 2-minute warm-up" (two small bars). Step 2 is the existing onboarding diagnostic.
- "Create your account" heading plus a "Log in" link.
- "Continue with Google" button ONLY if the existing auth supports Google. If not, leave it out and tell me.
- "or with email" divider, then Full name, Email, Password with a 4-segment strength meter (simple length + character-variety score), and the "What are you studying?" toggle with O-Level Maths / Additional Maths. Only send the studying value to the backend if a field for it exists; otherwise keep it in the UI, store nothing, and add a TODO.
- Primary "Create account" button, then the small privacy line.
- Inline validation messages under fields, a loading state on the button, and server errors shown above the button.

Log in form: same layout and left panel, heading "Welcome back", email + password, "Forgot password?" link only if a reset flow exists, and a "Create an account" link.

Keep all existing auth logic, redirects and the diagnostic step exactly as they work today.
```

---

## Prompt 4: Home (ask a question)

```
Rebuild the signed-in home screen to match fourierlearn-redesign/design-reference/03-home-ask.html.

- AppHeader from Prompt 1 with the "Learn" tab active.
- Subtle GraphPaper fading out from the top, and FormulaField with density "subtle".
- Greeting "Good evening, {first name}" (morning / afternoon / evening by local time), then the H1 "What should we picture today?" with "picture" in Instrument Serif italic in --primary.
- The ask card: a large textarea (19px text), a row of maths symbol buttons (x², √, π, θ, ∫, ≤) that insert the symbol at the cursor, the character counter (keep the existing 300 limit), a "Ctrl ↵" hint, and the primary "Build my lesson" button. Ctrl/Cmd + Enter submits. Keep the existing generate-lesson call.
- "Try" suggestion chips under the card.
- Bottom row (3 columns, the first card spans two):
  - "Continue learning": thumbnail, lesson title, "Module X of Y · module title · Level N", and a segmented progress bar with one segment per module. Use the existing recent-lessons / resume data. If there is no unfinished lesson, show the most recent lesson; if there are none, show an empty state that says "Your lessons will appear here".
  - "Needs attention": the three lowest-confidence concepts with bars (amber below 45%, blue otherwise) and a link to Progress. Use the existing progress data; if the student has no data yet, show "Finish a lesson to see your map".
- No scrolling needed on a 1440x900 screen.
```

---

## Prompt 5: "Building your lesson" state

```
Replace the plain "Loading the video..." spinner shown after a question is submitted with the screen in fourierlearn-redesign/design-reference/04-building-lesson.html.

- Minimal header: Logo and a "Cancel" link back to home (only cancel the request if the API supports it; otherwise just navigate back).
- Left: the dark "blueprint" panel (navy with a two-level grid) showing an SVG sketch that draws itself in a loop: axes, a curve, dashed construction lines and amber points. It is decorative and generic. Do not try to make it match the real question. Label it "Preview of the plan, not the final video".
- Right: "BUILDING YOUR LESSON" eyebrow, the student's question as the heading (render maths in --font-math), and a vertical step list:
  1. Understood your question
  2. Planned N modules at Level L
  3. Animating and narrating module 1
  4. Ready to play
  Done steps get a blue check, the active step sits in a white raised row with a spinner, upcoming steps get an empty circle.
- Progress bar plus a line like "Modules 2 to 4 keep building while you watch."

IMPORTANT, honesty: drive the steps from real backend status if the API exposes it (check the existing polling / status code first). If it only says "loading", do NOT show a fake percentage or fake timings. Use an indeterminate bar, move through the step labels on a gentle timer, and never show "Ready" until the video is actually ready. Tell me which approach you used.

- Optional warm-up card ("WARM-UP WHILE YOU WAIT"): only build it if there is an existing question source (e.g. the diagnostic question bank). If not, leave it out and tell me.
- When the first module is ready, go straight to the player.
```

---

## Prompt 6: Lesson player (the most important screen)

```
Rebuild the lesson player to match fourierlearn-redesign/design-reference/05-lesson-player-dark.html (dark) and 06-quick-check-light.html (light, same layout). This fixes the current problems: the video sits in the middle of a scrolling page, the lesson history is underneath it, and the controls, caption and progress bar are below the fold.

LAYOUT (desktop, 1024px and wider):
- The page is exactly one viewport tall (height: 100dvh) and does NOT scroll.
- Header, 60px: Logo, a breadcrumb "{lesson title} › Module N · {module title}", then on the right a "Level N of 3" pill, a transcript toggle (if transcript data exists, otherwise omit), ThemeToggle, avatar.
- Below it, two columns: a 308px left sidebar and the main area.

LEFT SIDEBAR:
- "THIS LESSON": the current lesson's modules in order, each with a state icon and right-hand label:
  done = blue check + duration; playing = small animated equaliser bars + "m:ss / m:ss", highlighted row; ready = numbered circle + "Ready"; still rendering = spinner + "Building".
  Clicking a done or ready module jumps to it.
- "YOUR LESSONS": the student's previous lessons (reuse the recent-lessons data), each with a small black thumbnail showing a short formula or the topic initials, title, and "N modules · relative date". The current lesson is highlighted and labelled "Watching now". Clicking another lesson loads it in the player WITHOUT a full page reload (client-side navigation to its existing route), and the video area shows a skeleton while it loads.
- A search icon button that filters the lessons list.
- Pinned to the bottom: a primary "Ask a new question" button.
- The lessons list scrolls on its own if it is long. The page itself never scrolls.

MAIN AREA (flex column, padding 20px 28px 18px, gap 14px):
1. Video frame: fills all the remaining height while keeping 16:9. Implementation: the wrapper is flex: 1; min-height: 0; container-type: size; display: flex; justify-content: center. The frame inside has aspect-ratio: 16/9 and width: min(100cqw, 100cqh * 16 / 9). Black background, 16px radius, subtle blue glow.
2. Custom controls INSIDE the video frame, over a bottom scrim (gradient to rgba(0,0,0,.85)). Hide the native controls.
   - Segmented scrubber: one segment per module, widths proportional to module duration. Played part in --primary, the rest translucent white, modules still rendering shown hatched. Draggable white thumb with a blue halo. Hovering shows the module title + time.
   - Buttons: play/pause, back 10s, forward 10s, mute, time "1:12 / 2:30", current module title, speed menu (0.75×, 1×, 1.25×, 1.5×), captions toggle, fullscreen (fullscreen the frame element so the overlays still work).
   - Keyboard: Space = play/pause, ← / → = 10s, M = mute, F = fullscreen, C = captions. Only when focus is not in a text input.
   - Controls fade out after 2.5s of no mouse movement while playing, and come back on mouse move or focus.
   - Keep sending any viewing signals the current player already sends to the backend (rewinds, speed changes, etc.), because the adaptive model depends on them.
3. Caption line under the frame: the current narration sentence, centred, 19px, --text-2. If word or phrase timings exist, softly highlight the phrase being spoken. Otherwise just show the sentence.
4. Bottom row:
   - Left: "Concepts" label and the concept chips. Clicking a chip opens a small popover above it with the term and its definition (from the existing chip data). Esc or clicking outside closes it.
   - Right: the amber "I'm lost" button (question-mark-in-circle icon, bold) and a secondary "Next module →" button (disabled until the next module is ready, with a tooltip saying it is still building).

"I'M LOST" FLOW:
- Keep the existing request. Restyle the current "Making a simpler version..." state as an overlay inside the video frame: dim and blur the frame, show a small card with a spinner, "Making a simpler version" and a line like "Same idea, smaller steps." When the simpler variant arrives, play it and update the Level pill.
- The "I'm lost" button must stay visible during playback (SRS requirement).

STATES: loading skeleton for the frame and the sidebar, an error state inside the frame with a Retry button, and a buffering spinner.

BELOW 1024px: the sidebar becomes a slide-in drawer opened from a menu button in the header, the page can scroll, the video is full width, and the bottom row wraps.

Check it at 1440x900, 1280x720 and 1024x768. At all three, the video, controls, caption, chips and I'm lost button must be visible with no scrolling.
```

---

## Prompt 7: Quick check and branch choice

```
Build the between-module interaction shown in fourierlearn-redesign/design-reference/06-quick-check-light.html. It works in both themes.

- When a module ends and the backend provides a quick check, it opens as a dialog OVER the video frame (not a new page): the frame behind is dimmed and blurred, and a 640px card sits in the centre.
- Card contents:
  - "QUICK CHECK · 1 OF 2" eyebrow with small step bars.
  - The question (maths in --font-math).
  - Answer options as large buttons in a row (or a 2x2 grid if the options are long). Math answers use --font-math.
  - After answering: the chosen option shows correct (blue border, blue tint, check mark) or incorrect (amber border, with the correct one then highlighted in blue). Never use red/green alone to signal right or wrong.
  - A feedback line in a soft panel explaining the answer, if the backend sends an explanation.
- Then, on the same card, "Where should the lesson go next?" with the branch options from the backend (e.g. Explain the theory / Worked example / Continue → next module title). Each option is a card button with a title and a one-line description. The recommended one gets a blue border if the backend marks one.
- Under the frame, replace the caption with a line like "Your answer updates your confidence in gradient from 62% to 70%." ONLY if the backend returns before/after confidence. Otherwise omit it.
- Accessibility: role="dialog", focus moves to the card, arrow keys move between options, Enter selects, and focus returns to the player afterwards.
- If quick checks or branches do not exist in the frontend yet, check the API for them. If there is no endpoint, build the UI behind a feature flag with typed props and tell me exactly what data it needs.
```

---

## Prompt 8: Progress screen

```
Rebuild the progress screen to match fourierlearn-redesign/design-reference/07-progress.html.

- AppHeader with the "Progress" tab active.
- Heading "Your maths, mapped." ("mapped." in Instrument Serif italic) and a This week / This month / All time segmented control. Only wire the ranges the API supports. Hide the control if none.
- Stat cards: Lessons finished, Minutes watched, Quick checks right, Times you pressed I'm lost. Show only the stats the backend actually provides. Do not invent numbers.
- "Confidence by concept": one row per concept with name, a 10px bar and the percentage. Colours: 70% and up = --primary ("Secure"), 45 to 69% = a lighter blue ("Building"), below 45% = --help amber ("Needs work"), with a legend. Sort from strongest to weakest. Under it, the line explaining how confidence is estimated.
- "Recommended next": a navy --ink-panel card with a faded formula in the corner, showing the weakest concept and a suggested question. "Start lesson" submits that question through the existing generate flow. If there is no recommendation data, build the suggestion from the lowest-confidence concept on the client.
- "Learning days": a 14-column grid of rounded squares shaded by activity level (5 shades from --surface-sunken to --primary), with month labels under it and the streak in amber. Only build this if per-day activity data exists. Otherwise leave it out and tell me.
- Empty state for new students: "Finish your first lesson to start your map" with a button to Home.
```

---

## Prompt 9: Polish and QA

```
Final pass on the whole redesign:

1. Visit every screen in BOTH themes and at 1440x900, 1280x720, 1024x768 and 390x844. Fix overflow, clipped text, and anything that scrolls when it should not (especially the lesson player).
2. Check contrast in both themes, focus rings on every interactive element, aria-labels on icon buttons, alt text / aria-hidden on decorative SVGs, and that every animation stops under prefers-reduced-motion.
3. Make sure the theme choice persists across reloads and pages with no flash of the wrong theme.
4. Check that all original functionality still works end to end: sign up → diagnostic → ask → building → player → I'm lost → quick check → branch → next module → progress, plus switching lessons from the sidebar.
5. Remove the temporary /dev/design route and any unused old components and styles.
6. Give me a short summary of what changed, every TODO you left (things that need backend data), and anything you were unsure about.
```
