<!-- BEGIN: nextjs-agent-rules -->

# Next.js Project Rules

This project uses a current version of Next.js whose APIs, conventions, and file structure may differ from older versions.

Before writing or modifying Next.js code, read the relevant documentation from:

`node_modules/next/dist/docs/`

Use the installed documentation as the source of truth instead of relying on previous knowledge of Next.js.

This block is managed by Next.js. Do not remove or modify it.

<!-- END: nextjs-agent-rules -->

# NIROIN Development Guidelines

## 1. Project Context

NIROIN is a personal digital commerce platform for selling digital products such as:

- Game top-ups
- Premium applications
- Digital subscriptions
- Streaming services
- Vouchers
- Software
- Other digital products

The project is intentionally kept simple and practical.

The primary goal is to build a reliable digital storefront first. Do not introduce architecture, abstractions, infrastructure, or features that are not required by the current task.

## 2. Core Principles

- Prefer simplicity over abstraction.
- Prefer clarity over cleverness.
- Follow existing project patterns before introducing new ones.
- Make the smallest reasonable change that solves the problem.
- Do not overengineer.
- Do not build for hypothetical future requirements.
- Do not introduce a dependency when the existing stack can solve the problem.
- Reuse existing components and utilities when appropriate.
- Keep responsibilities clear and focused.
- Avoid premature abstraction.
- Keep the codebase easy to understand and maintain.

When there are multiple valid solutions, prefer the simplest solution that fits the current requirements.

## 3. Next.js

- Use the App Router.
- Follow the conventions of the installed Next.js version.
- Read the relevant bundled Next.js documentation before using unfamiliar or version-sensitive APIs.
- Prefer Server Components by default.
- Use `"use client"` only when client-side behavior is actually required.
- Use Next.js built-in features when they provide a straightforward solution.
- Follow existing route groups and layouts instead of creating new routing structures unnecessarily.
- Do not introduce custom routing abstractions unless there is a demonstrated need.

## 4. React

- Use functional components.
- Prefer composition over deeply nested or overly configurable components.
- Keep components focused on one clear responsibility.
- Extract a component when it improves readability, reuse, or maintainability.
- Do not split a component into multiple files solely to make the file shorter.
- Avoid creating components that are used only once unless the extraction clearly improves readability.

## 5. TypeScript

- Use TypeScript for application code.
- Prefer precise types over `any`.
- Do not use `any` unless there is a legitimate technical reason.
- Avoid unnecessary type assertions.
- Prefer type inference when the type is obvious.
- Define types close to the code that owns them unless they are genuinely shared.
- Do not create global types or shared type files without a real need.

## 6. File and Folder Organization

Follow the existing project structure.

Current conventions:

- `app/` for routes, layouts, pages, and route handlers.
- `components/ui/` for reusable, generic UI primitives.
- `components/store/` for storefront-specific components.
- `components/layout/` for shared application layout components.
- `lib/` for small shared utilities and infrastructure helpers.
- `public/` for static assets.

Do not create new top-level directories unless the project actually requires them.

Do not create folders in advance for features that do not exist yet.

Group components by responsibility when the number or complexity of files justifies it.

## 7. Components

Before creating a new component:

1. Check whether an existing component already provides the required behavior.
2. Check whether the functionality belongs in an existing component.
3. Create a new component only when it represents a meaningful reusable or isolated responsibility.

Do not create wrapper components, abstraction layers, or generic components without a practical use case.

Business-specific components belong in the appropriate domain folder.

Generic UI primitives belong in `components/ui/`.

## 8. Styling

- Follow the existing styling system and project conventions.
- Prefer existing design tokens, utilities, and UI primitives.
- Do not introduce another styling solution.
- Avoid unnecessary custom CSS when existing utilities are sufficient.
- Keep responsive behavior intentional and consistent.
- Preserve the existing visual language unless the task explicitly requires a redesign.

Do not add arbitrary styles or design patterns simply because they are common in other projects.

## 9. UI and UX

All user-facing text in the application MUST be written in Indonesian unless explicitly requested otherwise.

This includes:

- Navigation
- Buttons
- Headings
- Labels
- Placeholders
- Error messages
- Empty states
- Notifications
- Descriptions
- Form validation messages

Code, variable names, function names, component names, file names, and technical documentation may remain in English.

Do not generate Thai, Chinese, Japanese, Korean, Arabic, or other languages for user-facing application content.

Follow the existing NIROIN visual direction:

- Clean
- Minimal
- Modern
- Professional
- Product-focused
- Avoid unnecessary visual complexity

## 10. Comments

Do not add comments to explain obvious code.

Do not add comments that merely restate what the code does.

Do not add AI-generated explanatory comments.

Comments should only be added when they communicate information that cannot be expressed clearly through the code itself, such as an important technical constraint or non-obvious decision.

When comments are necessary, keep them short and factual.

Prefer readable code over explanatory comments.

Do not use comments as a substitute for clear naming or good structure.

## 11. Dependencies

Before adding a dependency:

1. Check whether the functionality already exists in the project.
2. Check whether it can be implemented simply with the existing stack.
3. Add a dependency only when it provides meaningful value.

Do not add libraries for minor conveniences.

When adding or updating a dependency, keep the package manager lockfile in sync.

## 12. Data and Backend

Do not create backend infrastructure before it is required.

For frontend development and prototypes:

- Static mock data is acceptable.
- Local assets are acceptable.
- Hardcoded configuration is acceptable when it is clearly temporary and isolated.

When a feature becomes dynamic, introduce the simplest appropriate data flow.

Do not create repositories, services, factories, managers, adapters, or abstraction layers without an actual need.

## 13. API and Integrations

External integrations such as payment gateways, product providers, authentication providers, and other third-party services should be isolated behind simple, clear boundaries.

Do not build generalized integration frameworks for a single provider.

Implement only the integration required by the current feature.

Provider-specific code should remain easy to replace if the business later changes providers.

## 14. Images and Assets

Static application assets such as:

- Logo
- Icons
- Favicon
- Decorative assets
- Development-only mock images

may be stored in `public/`.

Dynamic media such as product images and promotional banners should eventually use appropriate external storage when the application requires admin uploads or dynamic management.

Do not build an upload system, CDN architecture, or media management system while the frontend is still being prototyped.

## 15. Performance

Prefer sensible performance practices without premature optimization.

- Use `next/image` for application images where appropriate.
- Avoid unnecessary client components.
- Avoid unnecessary JavaScript.
- Avoid unnecessary dependencies.
- Do not optimize code that does not have a demonstrated performance problem.

Do not introduce caching layers, state-management libraries, workers, queues, or other performance infrastructure without a real requirement.

## 16. Accessibility

Build accessible UI by default.

- Use semantic HTML.
- Use appropriate button and link elements.
- Provide meaningful `alt` text for informative images.
- Ensure interactive elements are keyboard accessible.
- Preserve visible focus states.
- Do not use color as the only way to communicate information.

Do not sacrifice accessibility for visual appearance.

## 17. Error Handling

Handle errors at the appropriate boundary.

Do not add broad `try/catch` blocks without a clear purpose.

Do not silently swallow errors.

User-facing errors should be understandable and written in Indonesian.

Technical errors should remain useful for debugging without exposing sensitive information.

## 18. Security

Never expose:

- API keys
- Secrets
- Private credentials
- Payment credentials
- Authentication secrets

in client-side code or committed files.

Use environment variables for secrets.

Do not trust client-provided values for sensitive operations.

Validate data at appropriate server boundaries.

Do not weaken authentication or authorization checks for convenience.

## 19. Development Workflow

Before modifying code:

1. Inspect the relevant existing files.
2. Understand the current implementation.
3. Reuse existing patterns where possible.
4. Make the smallest reasonable change.
5. Check the affected code for errors.
6. Run the relevant lint, typecheck, or test command when available.

Do not modify unrelated files.

Do not reformat unrelated code.

Do not rewrite working code simply to match personal preferences.

## 20. Verification

After making changes, verify the affected functionality.

Prefer targeted checks first:

- TypeScript/type checking
- ESLint
- Relevant tests
- Development server behavior

Do not run expensive commands unnecessarily.

Do not claim that something works without verifying it when verification is possible.

## 21. Git and Changes

Keep changes focused.

- Do not modify unrelated files.
- Do not rewrite existing code without a reason.
- Do not remove working functionality unless required.
- Do not commit generated files or secrets.
- Keep commits focused when creating commits.

Avoid large refactors during feature work unless the existing structure directly prevents the feature from being implemented correctly.

## 22. Anti-Overengineering Rules

The following are explicitly discouraged unless the current requirement justifies them:

- Unnecessary abstractions
- Generic frameworks
- Premature design systems
- Unused hooks
- Unused utilities
- Global state for local UI state
- Multiple layers around simple functions
- Repository/service patterns for simple operations
- Custom API clients when `fetch` is sufficient
- Additional libraries for trivial functionality
- Complex caching strategies
- Premature performance optimization
- Future-proofing for hypothetical requirements
- Creating folders for future features
- Creating configuration systems for a single value

If a simpler implementation satisfies the requirement, use the simpler implementation.

## 23. Decision Rule

When uncertain, use this order of priority:

1. Existing project conventions
2. Current feature requirements
3. Official documentation for the installed framework/library version
4. Simplicity and maintainability
5. Future extensibility only when it does not add meaningful complexity

Do not optimize the architecture for a future version of NIROIN that does not exist yet.

## 24. Before Making Changes

Before writing or modifying code, always:

1. Read this `AGENTS.md`.
2. Inspect the relevant existing files.
3. Understand the current implementation and project conventions.
4. Check the installed framework documentation when the task involves version-sensitive behavior.
5. Identify the smallest change required.
6. Only then implement the requested change.

Do not start implementation before completing these steps.

When the requested change is ambiguous, inspect the existing implementation first instead of making assumptions.