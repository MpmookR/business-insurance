# Product Requirements Document

Source: [Design engineer assignment](https://docs.google.com/document/d/1j04BR6pRQypPkfaAMPwdfNuifeqGZCDn2SB3nbbfxhs/edit) (Corgi, November 2026). If this file and the assignment disagree, the assignment is right.

## Overview

Design and build the quoting and purchase experience for Willow Bakery, a business that needs insurance. The prototype must be interactive from its first screen to a clear outcome.

The assignment accepts the entire journey or one part of it. **Scope: the full journey, from the first question to purchase confirmation.**

## User

Alex Morgan owns Willow Bakery and is a new customer. There is no account, sign-in or saved quote. Alex enters 2 employees, gets a quote, then realises the correct number is 4.

## Data

Treat 7 December 2026 as today's date. All of this is fictional.

### Application answers

| Detail | Answer |
| --- | --- |
| Business name | Willow Bakery |
| Business activity | Retail bakery selling bread, cakes and pastries |
| Premises | One leased shop with equipment kept on site (answered as a shop you lease) |
| Business address | 24 Willow Lane, Bristol, BS1 4QA |
| Contact | Alex Morgan, alex@willowbakery.example |
| Trading since | 2023 |
| Annual turnover | £180,000 |
| Employees | 2 at first, corrected to 4 after quote review |
| Previous insurance claims | None |
| Cover needed | Public liability and business equipment |
| Equipment cover amount | £15,000 |
| Cover start date | 7 December 2026 |

### Prices

| Employees | Monthly price |
| --- | --- |
| 2 | £65 |
| 4 | £82 |

These are the only two prices. Do not invent others.

### Cover

The same before and after the correction.

| Detail | Value |
| --- | --- |
| Public liability | Up to £1,000,000 |
| Business equipment | £15,000 of cover |
| Equipment claims excess | £250 per equipment claim |
| Exclusion | Stock spoilage |

### Checkout

| Detail | Value |
| --- | --- |
| Cover dates | 7 December 2026 to 6 December 2027 |
| Policy reference | DEMO-WB-001 |
| Payments | 12 equal monthly payments of £82, £984 in total |
| Due at checkout | The first £82 |
| Extra fees | None |

## Decisions

- The customer can never accept or pay an out-of-date price. Saving an employee change recalculates the quote automatically, and acceptance and checkout stay blocked until the new price is ready.
- Answers are edited in place on the quote review page, without going back through the questionnaire. Save recalculates the quote on the same page. Cancel changes nothing.
- A customer who confirms that 2 employees is correct can buy at £65 a month.
- For employee counts other than 2 or 4, say "We can't offer an online quote", why, and how to move forward, with a button to the right section. Cover is a choice, so invite people to change it. Facts, such as employees or claims, are only to be checked, never changed to get a price. For employee counts, also say that this demo works with 2 or 4, so reviewers can carry on. Keep the answers and show no price. The same applies to a business that isn't a bakery or hasn't started trading, premises other than one leased shop, a single cover, an equipment amount other than £15,000, or a previous claim, because the assignment gives no price for them.
- Every insurance and payment term is explained in everyday words where it appears.
- "Today" is fixed as 7 December 2026.
- A payment failure is shown with a test card that always declines. The demo controls panel opens to three topics: starting over, seeing a price update fail and seeing a payment fail, each with short steps. One checkbox, "Make the next price update fail", covers both the first quote and a recalculation. It fails once, then switches itself off, so a retry works.
- The product is called Cover.
- Only the two covers in the assignment can be chosen. Stock spoilage is an exclusion, not an option, so it has no checkbox. It appears in a small note: explained under "Good to know" when choosing cover, one line on the quote ("Not covered: Stock spoilage"), and in full again on review and accept and on the policy, so it doesn't compete with the covers or the price.
- Trading since asks for the year only, with an "I haven't started trading yet" option. Never store a made-up date.
- The three bakery photos in `src/features/quote/assets` were made by Mook with GPT. Mention this in the reflection, and check Corgi's policy on AI-generated images. They are decorative, so every screen must also work without them.

### Question layout

Related questions share a screen, so the customer is not overwhelmed.

1. **Your activity:** what kind of business it is, on its own
2. **Your business:** name, address, premises, trading since. "Where do you operate your business?" offers the usual choices insurers give: a shop, from home, a shared or rented kitchen, a market stall or food van, multiple premises, or something else. Choosing a shop opens "Do you own or lease your shop?" (Own or Lease) right below it. Only a leased shop gets a price online.
3. **Contact:** name, email
4. **Your cover:** public liability, equipment, equipment cover level (a dropdown of £10,000, £15,000, £25,000 or £50,000, set to £15,000)
5. **A few more details:** employees, turnover, previous claims, start date
6. **Your quote:** one page. The answers are checked here, with "Get my price" on top. The price then takes that place.

### Choosing cover: protect first, explain second

The owner first recognises what matters to their bakery, then learns the insurance term for it.

- Lead with the thing being protected ("Your customers"), then the term ("Public liability"), then an everyday situation, a plain explanation and the limit.
- Show the £250 excess on the equipment card with its own label and the same size as the limit, so it never reads as small print, and the stock spoilage exclusion in a short note below. Explain both in everyday words.
- Only describe what the assignment states. Do not promise that a specific event, such as a fire, is covered.
- "What's covered and what's not" on each card opens more detail: an everyday story, the limit, what could be covered and what isn't. These are examples, always shown with a note that cover depends on the policy terms.
- Each card is a labelled checkbox. Selection is shown by a tick and text, not colour alone.

### Coming back

A customer who left part-way sees a welcome-back card before the questions: "Welcome back, Alex", a note that the application is saved, their progress, **Continue application** and **Start a new application**.

- Continue opens the next unfinished step.
- Without a saved name, say "Welcome back". A first-time visitor goes straight to the first question.
- Starting again asks for confirmation, because it clears the saved answers.
- Drafts are saved with localStorage, as described in Mook's checklist. Never save test card details.

## User flow

### Quoting

1. **First question.** Open directly on business activity, with no account or saved quote.
2. **Business details.** Collect the remaining business and contact details. Keep the activity answer.
3. **Cover.** Explain both covers in plain language. Select both, and show the £1 million limit, £15,000 equipment cover and stock spoilage exclusion.
4. **Questionnaire.** Complete the remaining fields, with 2 employees. Show progress and keep answers when moving back.
5. **Check and submit.** Show a readable summary with an edit route to each section.
6. **Quote.** Show progress, then £65 a month. Save the answers and quote, and go straight to review.

### Purchase

7. **Review the quote.** Make the limits, excess and exclusion easy to understand.
8. **Correct the answers.** Open the saved answers in context and change 2 to 4. Keep the other answers. Allow cancelling.
9. **Recalculate.** Show progress, then £82 beside the previous £65. Explain that the £17 increase comes from the corrected employee count. Cover is unchanged.
10. **Accept.** Show the cover, dates and payment schedule. Require two confirmations: that the answers are right, naming the employee count, and that the customer accepts the latest quote, including the cover, exclusions and payment schedule. Any later edit cancels an earlier acceptance.
11. **Demo checkout.** Use clearly labelled test payment details. Show processing, then success. Prevent repeat submissions.
12. **Confirmation.** Show the active demo policy, payment receipt, policy reference, cover dates, four employees and agreed price.

## States

| State | Expected behaviour |
| --- | --- |
| Missing or invalid answer | Identify it inline and keep the other entries. 2 employees is valid. |
| Invalid employee count | Inline error for a blank, negative or fractional count. Keep what was typed. |
| Leave and resume | Resume the draft in the same browser without sign-in. Return to the next unfinished step. |
| Quote generation fails | Keep the answers and offer retry. Show a price only after success. Never create duplicate quotes. |
| Edit cancelled | Return to the saved quote unchanged. For the first edit, that is 2 employees and £65. |
| Recalculation fails | Keep the corrected count for retry. Mark the old price as out of date. Block checkout until a recalculation succeeds. |
| Payment fails | Show a useful error and a way to retry. Keep the accepted £82 quote and the test details. A successful retry creates one purchase, with no duplicate charge or policy. |

## Interface requirements

- Create original branding. Do not use the Corgi theme.
- Plain copy, clear hierarchy, deliberate spacing and consistent controls. The next action is easy to find.
- Desktop and mobile layouts.
- Readable text, sufficient contrast, visible focus and clear labels. Never rely on colour alone for status.
- Enter information once and reuse it everywhere.
- Loading, back navigation and errors keep the customer's context.

## Submission

- [ ] A direct link to the prototype that opens on the first screen, with no access request
- [ ] Replay instructions: what was built, how to reset it, test payment details, how to trigger each failure
- [ ] A brief reflection: what was noticed, thought process, main decisions, trade-offs and next steps

## Success metrics

The assignment will be reviewed on:

| Area | What good looks like |
| --- | --- |
| Completion | The scope works from first screen to a clear outcome, including recovery states. |
| Clarity and accuracy | Answers, prices, cover, excess, exclusions and dates stay correct throughout. |
| Interaction quality | Edits, loading, back navigation and retries keep state and make progress clear. |
| Interface craft | Typography, layout, responsiveness, accessibility and branding are consistent. |
| Design judgement | The work puts the customer's task first, and the reflection explains the reasoning. |

## Out of scope

- Live rating, payment and policy services. All are simulated, but every interaction included must work.
- Accounts and sign-in.
- Prices for any employee count other than 2 and 4.

## Future improvements

- Consider an information card about employers' liability, which most UK businesses with staff legally need. It isn't in the assignment.
- Replace the photos with licensed photos or Mook's own drawings. Check the company's policy on AI-generated images first.
