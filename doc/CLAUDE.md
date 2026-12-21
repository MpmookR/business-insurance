# Agent Instructions

## Project context

Take-home task for a Design Engineer role at Corgi, an insurance company that designs, prices and issues its own cover. The project is a redesigned quote-to-purchase flow, from the first question about the business to buying the policy.

The product is called **Cover** and has its own branding. Do not use Corgi's name, logo or orange theme in the interface.

The sample customer is **Willow Bakery**, a small business owner getting covered. Use it for example content and test data.

Mook is the designer and decision maker. For big creative or architectural choices, offer 2 or 3 options with a recommendation, and explain the reasoning.

## Before you start

1. Read the [assignment and checklist](https://docs.google.com/document/d/1j04BR6pRQypPkfaAMPwdfNuifeqGZCDn2SB3nbbfxhs/edit). It has two tabs: the original assignment (page images) and Mook's working checklist, including comments. The checklist changes as Mook works, so check it at the start of each section. If you can't open it, use [Product requirements](prd.md) and say so.
2. Read [Product requirements](prd.md).
3. Read [Design system](design_system.md).
4. Read [Architecture](architecture.md).
5. Look at the existing components before creating new ones.

Sections marked TODO are undecided. Ask; don't invent an answer.

## Stack

- Vite, React, TypeScript
- Tailwind CSS v4, configured in CSS (there is no `tailwind.config` file)
- shadcn/ui on Radix, in `src/components/ui`
- Motion for animation
- React Hook Form and Zod for forms and validation
- Vitest, Testing Library and vitest-axe for tests

## Commands

| Task | Command |
| --- | --- |
| Install dependencies | `npm install` |
| Start development server | `npm run dev` |
| Build | `npm run build` |
| Preview the build | `npm run preview` |
| Lint | `npm run lint` |
| Format | `npm run format` |
| Check types | `npm run typecheck` |
| Run tests | `npm test` |

Build, lint, typecheck and tests must pass before a change is finished.

## Rules

### Design tokens

- `src/index.css` is the only place colours, fonts, radii and shadows are defined.
- Use the token utilities (`bg-primary`, `text-muted-foreground`, `font-serif`, `shadow-hard`). No hardcoded colours or fonts, and no arbitrary values such as `bg-[#187C26]`.
- Green is for main actions. Red is for highlights and stamps only, never a main action.
- Pink and lime are fills only, with black text on top.
- Errors always show an icon and a message, never colour alone.

### Accessibility

- Meet WCAG 2.2 AA at minimum.
- Text contrast is at least 4.5:1. Large text and UI elements are at least 3:1.
- Everything works by keyboard, with a visible focus state.
- Touch targets are at least 24x24px, and 44x44px where possible.
- Semantic HTML first. Add ARIA only when a native element can't do the job.
- Respect reduced motion, in CSS and in Motion components.
- Layouts hold up with text resized to 200%.
- Flag accessibility trade-offs to Mook; don't decide them silently.

### Code

- Small, composable, typed components. Use `cva` for variants.
- Follow SOLID. Keep UI, state and business logic separate.
- Prefer composition over inheritance, and clear names over comments.
- Test logic and components, including an axe check for each screen.
- If you break from a principle, say why.

### Security

- Never commit secrets or API keys. Keep them in `.env` files, which git ignores.
- Validate user input with Zod.

## Boundaries

Ask before:

- adding a dependency
- changing the architecture or folder structure
- adding or changing a design token
