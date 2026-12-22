---
trigger: model_decision
description: Web design engineering rules distilled from ConardLi/garden-skills (web-design-engineer) for UI layout, visual hierarchy, tokens, states, and existing-app extension.
---

# Web Design Engineering Rules

Adapted from `ConardLi/garden-skills` (`web-design-engineer`, `failure-patterns.md`, `redesign-protocol.md`). Apply these rules whenever designing, building, or refining web pages, layouts, dashboards, or UI components.

## 1. Mode & Preservation (Existing Apps)
- **Classify the work before editing:** In **Extension / Preserve** mode, strictly match the existing app's color palette, typography, spacing rhythm, border-radius grammar, and component vocabulary.
- **Protect existing contracts:** Never silently break routes, primary navigation labels, component APIs, accessibility attributes, or `localStorage` state keys.
- **Targeted fixes first:** Fix functional, accessibility, hierarchy, and spacing issues before rewriting whole blocks. Never "improve" unrelated surfaces.

## 2. Design System & Token Discipline
- **Declare tokens before building:** Work strictly from the project's declared palette, neutral surface ladder, typography pair (at most 2 font families), spacing scale, radius rules, and shadow hierarchy.
- **No rogue hues:** Derive any needed shades or tints consistently from the existing palette (e.g., via `oklch()` or the declared Tailwind scale) rather than inventing uncoordinated colors.
- **Appropriate scale:** Start web body copy around `16px`, keep mobile touch targets `>= 44px`, and use strong size/weight contrast between page headings (`h1`) and body text.

## 3. Layout, Rhythm & Anti-Cardification
- **Grid & Flexbox first:** Compose responsive layouts with CSS Grid and Flexbox on a consistent spacing grid; handle mobile and desktop viewports cleanly without horizontal overflow or unexpected text truncation.
- **Earn every card:** Use bordered/elevated cards only when grouping, selection, or interaction carries meaning—do not trap every paragraph, heading, or single stat inside its own rounded box ("cardification").
- **Avoid mechanical repetition:**
  - Do not repeat the same tiny uppercase eyebrow + headline + paragraph stack on every section unless intentionally building an indexed reference system.
  - Do not rely on three or more consecutive left/right zigzag splits without a structural change of pace.
  - Ensure every cell in bento or multi-column grids earns its space (no blank filler tiles or decorative split-headers).
- **Consistent shape grammar:** Keep border radii consistent by role (inputs, badges, cards, modals) rather than mixing random pill, sharp, and ultra-rounded corners.

## 4. Typography & Anti-Cliché Guardrails
- **Readable line flow:** Apply `text-wrap: pretty` on body copy/headings where helpful and maintain comfortable reading measure.
- **Avoid AI-default clichés (unless part of the explicit brand):**
  - Skip gratuitous purple-pink-blue gradients, repetitive colored left-border accent strips on cards, and cyber-neon dark styling.
  - **No emoji as UI icons:** Use the project's icon library (e.g. Lucide) or clean labeled badges/placeholders rather than using emojis as icon substitutes.
  - **No decorative fake data:** Never fabricate metrics, testimonials, status dots, version tags, or micro-label noise (`01 //`, fake coordinates) just to fill whitespace. Solve empty space with composition and typography.

## 5. Interaction States, Motion & Browser Safety
- **Complete interactive states:** Style `hover`, `focus-visible`, `active`, `disabled`, and (where relevant) `loading`, `empty`, and `error` states on buttons, links, inputs, and selectable cards.
- **Restrained motion:** Use lightweight CSS transitions/animations for feedback (hover, press, subtle reveals) and honor `@media (prefers-reduced-motion: reduce)`.
- **Safe scrolling:** Avoid `scrollIntoView` inside embedded/iframe-safe UIs; prefer `window.scrollTo(...)` or explicit container `scrollTop`.
- **Clean React structure:** Never rely on a global `const styles = { ... }` object across files; use semantic component names and clean semantic HTML (`header`, `nav`, `main`, `section`, `button`).

## 6. Pre-Delivery Design Self-Check
1. All colors and radii trace cleanly back to the project's design system.
2. Clear visual focal point and hierarchy (`squint test` passes; primary action stands out immediately).
3. No clipped labels, broken wrapping, missing interactive states, or low-contrast text.
4. Accessibility basics checked: semantic landmarks, visible focus rings, form `<label>` associations, and `alt` text on meaningful images.
