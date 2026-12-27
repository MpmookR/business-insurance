# Cover

Business insurance for Rise & Crumb, a small bakery, from the first question to a bought policy.

**Try it:** <https://cover-sigma-snowy.vercel.app>

![The cover step, headed "What would you like to protect?". Two cards, "Your customers" and "Your equipment", each show a photo, an everyday question, what the cover does and its limit.](doc/images/choose-cover.jpg)

A take-home design engineering assignment: design and build a quote-to-purchase journey for a small bakery buying business insurance. I designed and built it in about 24 hours. The bakery's name and details have been changed.

Nothing here is real: no money is taken and no policy is issued. Today is fixed at 7 December 2026.

## Key ideas

### Protect first, explain second

A bakery owner knows what they'd hate to lose before they know the insurance word for it. Each cover starts with what it protects ("Your customers"), then gives the insurance term, an everyday question, the limit and the excess. What isn't covered is said in plain words on the same page.

### Fix an answer without starting again

Every answer can be edited on the quote page. When the employees change from 2 to 4, the price updates in place and says how much it changed, why, and what stayed the same.

![The quote page after a change. The price is £82 a month, £17 more than the old £65, because there are 4 employees instead of 2. The cover limits are the same as before.](doc/images/price-change.png)

### Never pay an old price

If a price update fails, the old price is crossed out and marked "No longer valid", and checkout is blocked until there's a new one. The answers are kept, so the only thing to do is try again. A payment that fails works the same way: nothing is charged and the quote is kept.

![The quote page after a failed update. It says sorry, explains that the new details are saved, crosses out the old £65 price and offers a "Try again" button.](doc/images/price-update-failed.png)

### A clear finish

The last page confirms the policy, what was paid and what's left to pay.

![The confirmation page, headed "Rise & Crumb is covered", with the policy details above a payment receipt stamped "Paid".](doc/images/policy.png)

### The same journey on a phone

The step list becomes a progress bar, and the cards stack.

![Three phone screens side by side: choosing cover, the updated £82 price, and the payment page.](doc/images/phone.png)

### Accessible by default

Built to WCAG 2.2 AA, with keyboard support, visible focus, screen reader labels, reduced motion and layouts that hold at 400% zoom. Status is never shown by colour alone.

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
