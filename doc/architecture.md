# Architecture

Use this document to explain the system structure and how its parts connect.

## Suggested Sections

| Section | What to include |
| --- | --- |
| System overview | A simple map of the major parts of the product. |
| Tech stack | Frameworks, database, authentication, payments, email, analytics, and other tools. |
| Project structure | What each important folder is responsible for. |
| Data flow | How requests move through the system. |
| Database and storage | Where product data and files live. |
| External services | Third-party APIs and integrations. |
| Deployment | Where and how the application is deployed. |
| Scalability notes | Caching, queues, monitoring, background jobs, and future considerations. |

## System overview

A single-page React app that runs in the browser. There is no backend yet.

## Tech stack

| Tool | Purpose |
| --- | --- |
| Vite | Development server and build |
| React and TypeScript | UI |
| Tailwind CSS v4 | Styling, with tokens in `src/index.css` |
| shadcn/ui on Radix | Accessible base components, owned in this repo |
| class-variance-authority | Typed component variants |
| Motion | Animation |
| React Hook Form and Zod | Forms and validation |
| Lucide | Icons |
| Fontsource | Self-hosted fonts |
| Vitest, Testing Library, vitest-axe | Unit, component and accessibility tests |
| ESLint and Prettier | Linting and formatting |

## Project structure

```text
doc/                  # Project documentation
src/
  index.css           # Design tokens: the source of truth for colour and type
  components/ui/      # Shared base components (shadcn/ui)
  features/quote/     # The quote-to-purchase flow
  lib/                # Shared utilities
  test/               # Test setup
```

## Data flow

The quote journey lives in `src/features/quote`, split by responsibility:

| Folder | Responsibility |
| --- | --- |
| `model/` | Answers, validation, steps, pricing and summary. No React. |
| `services/` | The simulated quote service and draft storage, behind interfaces |
| `state/` | The reducer, provider and browser history |
| `components/`, `screens/` | The interface |

1. A screen edits the answers. They are saved as typed, on every change.
2. Next validates only that step, then opens the next one. Any step already reached can be reopened.
3. Submitting asks the quote service for a price. Repeat requests share one quote.
4. Each quote is tied to the answers that can affect its price. Changing one makes the quote out of date, and the quote page asks for a new one automatically. Names and email don't affect the price.
5. Sections edited on the quote page keep their changes to themselves until Save.
6. The draft is saved in the browser. A returning customer sees the welcome-back card.

State uses React's reducer and context, so there is no extra state library.

## Database and storage

No database. The draft, progress, quote, acceptance and policy are saved in the browser with localStorage. Card details stay in the payment form and are never saved, apart from the last four digits of the test card on the receipt.

Payment is simulated behind the `PurchaseService` interface. Each acceptance has its own id, and one id can only pay once. Any edit to the answers cancels the acceptance. The behaviour is in [Product requirements](prd.md).

## External services

None yet.

## Deployment

The GitHub repository is `MpmookR/corgi`. Vercel deploys every push to `main` to <https://cover-sigma-snowy.vercel.app>, which is public. Links to a single deployment ask for a Vercel sign-in, so never share those. Build command: `npm run build`. Output folder: `dist`.

## Scalability notes

TODO
