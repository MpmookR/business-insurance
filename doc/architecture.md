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

TODO

## Database and storage

TODO

## External services

None yet.

## Deployment

TODO

## Scalability notes

TODO
