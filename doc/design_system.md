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

Warm, plain and confident: a neighbourhood bakery's paperwork, not a finance dashboard.

- **Relevance:** start from the owner's bakery, then introduce the insurance term.
- **Clarity:** one topic per screen, everyday words, one obvious next action.
- **Confidence:** the price, limits, excess and exclusions are always visible and correct.

Cream page, black text and outlines, green for the next step. Red, pink, lime, handwriting and the hard shadow are accents, used sparingly.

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

4px base scale. This is Tailwind's default, so `p-1` is 4px, `p-4` is 16px and `p-6` is 24px. Avoid one-off values.

## Radius and shadows

- Corners are 24px with 60% smoothing by default. Every size (`rounded`, `rounded-sm` to `rounded-4xl`) gives the same corner, so there is nothing to choose.
- Buttons, inputs and badges are shorter than 48px, so a 24px corner makes them pills.
- `rounded-full` is for true pills and circles, and is never smoothed.
- Smoothing uses CSS `corner-shape`, which not every browser supports. The others show plain 24px corners.
- Hard shadow: `shadow-hard` (6px right, 6px down, no blur, black)

## Components

A starting list, not a fixed one. Build each component when a screen first needs it, and add it here.

**Ready** (`src/components/ui`): Button, Input, Label, Textarea, Card, Badge, Popover, Command, Dialog, InputGroup

**Planned**

| Component | Used for |
| --- | --- |
| Step list | Progress through the four stages; a compact bar on phones |
| Form field | Label, hint, input and error together |
| Business search | The first question, with its list of activities |
| Cover card | Choosing a cover: what it protects, the term, limit and excess |
| Notice | Exclusions, errors and out-of-date prices, always icon and text |
| Term explainer | An everyday explanation of an insurance or payment term |
| Answer row | One answer with Edit, Save and Cancel in place |
| Price summary | Monthly price, and £65 beside £82 after a change |
| Payment schedule | Dates and amounts |
| Resume card | Welcome back, progress, continue or start again |
| Progress state | Quote, recalculation and payment in progress |
| Demo controls | Triggering failures and resetting the prototype |

## States

- Errors use an icon and a message, never colour alone.
- Other states: TODO

## Responsive rules

Design for desktop first, then check every screen on iPad and phone before it counts as finished.

| Device | Width | Layout |
| --- | --- | --- |
| Desktop | 1024px and up | Step list on the left, content on the right, cover cards side by side |
| iPad | 640px to 1023px | Compact step bar on top, cover cards side by side where they fit |
| Phone | Below 640px | One column, full-width main button |

- Nothing scrolls sideways at 320px wide or with text at 200%.
- Touch targets are 44x44px where possible, and never below 24x24px.

## Accessibility

WCAG 2.2 AA at minimum. The rules are in [CLAUDE.md](CLAUDE.md), and the contrast ratios are noted beside the colours in `src/index.css`.
