# Design System

Use this document to define the visual style and shared UI rules.

## Suggested Sections

| Section | What to include |
| --- | --- |
| Brand direction | The visual personality and overall feel. |
| Color tokens | Primary, secondary, background, surface, text, and state colors. |
| Typography | Fonts, sizes, weights, and line heights. |
| Spacing | A consistent spacing scale. |
| Radius and shadows | Rules for corners, borders, and elevation. |
| Components | Buttons, inputs, cards, navigation, modals, and other UI elements. |
| States | Hover, focus, active, disabled, loading, empty, and error states. |
| Responsive rules | Breakpoints and mobile, tablet, and desktop behavior. |
| Accessibility | Contrast, focus states, semantic elements, and keyboard behavior. |

## Direction

TODO

## Colors

The values live in [`src/index.css`](../src/index.css), the source of truth. This table explains how to use them. If the two disagree, the CSS is right.

| Token | Value | Use |
| --- | --- | --- |
| `cream` | `#FFFEEE` | Page background |
| `white` | `#FFFFFF` | Cards, inputs, text on green or red |
| `black` | `#000000` | Main text, borders, hard shadow |
| `muted-ink` | `#5C5A4F` | Secondary text |
| `green` | `#187C26` | Main actions, with white text |
| `green-dark` | `#0E4F17` | Bottom edge of buttons |
| `green-light` | `#EEF6E1` | Soft green fill |
| `red` | `#C4381D` | Highlight pills and stamps only, never main actions |
| `red-tint` | `#FFF1EE` | Soft red fill |
| `pink` | `#FBA49A` | Fill only, with black text |
| `lime` | `#D5DF7E` | Fill only, with black text |
| `disabled-bg` | `#E9E7D6` | Disabled controls |

## Typography

| Role | Font | Class |
| --- | --- | --- |
| Page headings | Fraunces | `font-serif` |
| Body and UI (default) | Hanken Grotesk | `font-sans` |
| Handwritten notes | Caveat | `font-hand` |
| Condensed headlines and stamps | Anton | `font-display` |

Sizes, line heights and weights: TODO

## Spacing

TODO

## Radius and shadows

- Corners are 24px with 60% smoothing by default. Every size (`rounded`, `rounded-sm` to `rounded-4xl`) gives the same corner, so there is nothing to choose.
- Buttons, inputs and badges are shorter than 48px, so a 24px corner makes them pills.
- `rounded-full` is for true pills and circles, and is never smoothed.
- Smoothing uses CSS `corner-shape`, which not every browser supports. The others show plain 24px corners.
- Hard shadow: `shadow-hard` (6px right, 6px down, no blur, black)

## Components

TODO

## States

- Errors use an icon and a message, never colour alone.
- Other states: TODO

## Responsive rules

TODO

## Accessibility

WCAG 2.2 AA at minimum. The rules are in [CLAUDE.md](CLAUDE.md), and the contrast ratios are noted beside the colours in `src/index.css`.
