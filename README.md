# Cover

Business insurance for Rise & Crumb, a small bakery, from the first question to a bought policy.

**Try it:** <https://cover-sigma-snowy.vercel.app>

A take-home design engineering assignment: design and build a quote-to-purchase journey for a small bakery buying business insurance. I designed and built it in about 24 hours. The bakery's name and details have been changed.

Nothing here is real: no money is taken and no policy is issued. Today is fixed at 7 December 2026.

## Try the demo

The link opens on the first question. "Demo guide", in the header, has the full guide. In short:

1. **Answer as Rise & Crumb:** a bakery or cake shop, a shop you lease, trading since 2023, both covers, £15,000 of equipment cover, 2 employees, £180,000 turnover, no previous claims.
2. **Get a price:** £65 a month.
3. **Correct the employees:** change 2 to 4 on the quote page and save. The price updates to £82 a month, and the cover stays the same.
4. **Accept and pay** with a test card:

   | Card             | Number              | Result                            |
   | ---------------- | ------------------- | --------------------------------- |
   | Payment works    | 4242 4242 4242 4242 | The policy is bought              |
   | Card is declined | 4000 0000 0000 0002 | Payment fails, nothing is charged |

   On the Pay page, choose a test card under "Pay with", then pay. You can also choose Card and type a test number, with any future expiry date and any 3 digits.

**See what happens when things go wrong:** open **Demo controls** at the bottom of any page for step-by-step guides to a failed price update and a failed payment. Refreshing while paying shows that the payment didn't go through and the quote is kept.

**Start over:** in Demo controls, open "Start over" and press "Clear everything". Answers save as you go, so closing the tab and coming back shows a welcome-back card.

Other answers work too. Only the ones above get a price online, and the page explains why when they don't.

## What's in it

- **Questions in small groups:** five short steps, with progress you can open and jump back through.
- **Cover explained in everyday words:** each cover leads with what it protects ("Your customers"), then the insurance term, a real situation, the limit and the excess.
- **A quote you can edit in place:** change any answer on the quote page and the price recalculates there. An out-of-date price can never be accepted or paid.
- **Clear checkout:** a summary of the cover and payments beside the card form, and a policy page after paying.
- **Recovery:** a price update or payment that fails says what happened, keeps the answers and offers a retry.
- **Accessible by default:** built to WCAG 2.2 AA, with keyboard support, visible focus, screen reader labels, reduced motion and layouts that hold at 400% zoom.

## Run it locally

Needs Node 20.19 or later, or 22.12 or later.

```bash
npm install
npm run dev
```

| Task                     | Command             |
| ------------------------ | ------------------- |
| Start development server | `npm run dev`       |
| Build                    | `npm run build`     |
| Preview the build        | `npm run preview`   |
| Run tests                | `npm test`          |
| Lint                     | `npm run lint`      |
| Check types              | `npm run typecheck` |
| Format                   | `npm run format`    |

## How it's built

Vite, React, TypeScript, Tailwind CSS v4, shadcn/ui on Radix, Motion, React Hook Form and Zod. Tests use Vitest, Testing Library and vitest-axe, with an accessibility check on each screen.

The journey lives in `src/features/quote`, split by responsibility:

| Folder                    | Responsibility                                                                 |
| ------------------------- | ------------------------------------------------------------------------------ |
| `model/`                  | Answers, validation, steps, pricing and summaries. No React.                   |
| `services/`               | The simulated quote and payment services, and draft storage, behind interfaces |
| `state/`                  | The reducer, provider, autosave and browser history                            |
| `components/`, `screens/` | The interface                                                                  |

Colours, fonts, radii and shadows are design tokens in `src/index.css`. There is no backend: the quote and payment are simulated, and progress is saved in the browser. Card details are never saved.

## Documents

- [Product requirements](doc/prd.md): the scope, prices, decisions and states
- [Design system](doc/design_system.md): tokens, components and patterns
- [Architecture](doc/architecture.md): structure, data flow and deployment
